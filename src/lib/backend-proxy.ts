import type { IncomingHttpHeaders } from "node:http";
import type { Duplex } from "node:stream";
import https from "node:https";
import tls from "node:tls";
import { NextResponse } from "next/server";

const BACKEND_IP = process.env.BACKEND_IP ?? "84.247.174.208";
const BACKEND_HOST = process.env.BACKEND_HOST ?? "igqs.orbeetal.com";

const DROPPED_HEADERS = new Set([
  "host",
  "connection",
  "content-length",
  "transfer-encoding",
  "accept-encoding",
]);

type BackendResult = {
  status: number;
  headers: IncomingHttpHeaders;
  body: Buffer;
};

// igqs.orbeetal.com has no public DNS record, so Let's Encrypt cannot renew it.
// The certificate expired on 9 Dec 2026. Accept that expired certificate only
// when the hostname still matches and the chain is otherwise trusted.
function certificateReason(value: unknown) {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "code" in value) return String(value.code ?? "");
  return "";
}

export function connectBackend(callback: (error: Error | null, socket: Duplex) => void) {
  let settled = false;
  const done = (error: Error | null, socket: Duplex) => {
    if (settled) return;
    settled = true;
    callback(error, socket);
  };
  const socket = tls.connect({
    host: BACKEND_IP,
    port: 443,
    servername: BACKEND_HOST,
    rejectUnauthorized: false,
  });
  socket.once("error", (error) => done(error, socket));
  socket.once("secureConnect", () => {
    const identityError = tls.checkServerIdentity(BACKEND_HOST, socket.getPeerCertificate());
    const reason = certificateReason(socket.authorizationError);
    const trusted = socket.authorized || reason === "CERT_HAS_EXPIRED";
    if (identityError || !trusted) {
      socket.destroy();
      done(identityError ?? new Error(reason || "Backend certificate was rejected"), socket);
      return;
    }
    done(null, socket);
  });
}

function requestBackend(
  method: string,
  path: string,
  headers: Record<string, string>,
  body?: Buffer,
): Promise<BackendResult> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        host: BACKEND_IP,
        servername: BACKEND_HOST,
        method,
        path,
        headers: { ...headers, host: BACKEND_HOST },
        rejectUnauthorized: false,
        timeout: 15000,
        createConnection: (_options, callback): Duplex | undefined => {
          connectBackend(callback);
          return undefined;
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () =>
          resolve({
            status: res.statusCode ?? 502,
            headers: res.headers,
            body: Buffer.concat(chunks),
          }),
        );
      },
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("Backend timeout")));
    if (body && body.length > 0) {
      req.setHeader("Content-Length", body.length);
      req.write(body);
    }
    req.end();
  });
}

function headerValue(value: string | string[] | undefined) {
  if (!value) return "";
  return Array.isArray(value) ? value.join(", ") : value;
}

function rewriteBackendUrl(value: string, origin: string) {
  return value
    .replaceAll(`https://${BACKEND_HOST}`, origin)
    .replaceAll(`http://${BACKEND_HOST}`, origin);
}

function headerEntries(headers: IncomingHttpHeaders) {
  return Object.entries(headers).filter(
    (entry): entry is [string, string | string[]] => entry[1] != null,
  );
}

export async function proxyBackend(request: Request) {
  const incoming = new URL(request.url);
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    if (!DROPPED_HEADERS.has(key.toLowerCase())) headers[key] = value;
  });

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const body = hasBody ? Buffer.from(await request.arrayBuffer()) : undefined;

  let path = `${incoming.pathname}${incoming.search}`;
  if (incoming.pathname.startsWith("/api/") && !incoming.pathname.endsWith("/")) {
    path = `${incoming.pathname}/${incoming.search}`;
  }
  let result = await requestBackend(request.method, path, headers, body);
  const location = headerValue(result.headers.location);
  if (result.status >= 300 && result.status < 400 && location.startsWith("/")) {
    path = location;
    result = await requestBackend(request.method, path, headers, body);
  }

  const origin = incoming.origin;
  const outHeaders = new Headers();
  for (const [key, value] of headerEntries(result.headers)) {
    if (DROPPED_HEADERS.has(key.toLowerCase())) continue;
    outHeaders.set(key, rewriteBackendUrl(headerValue(value), origin));
  }

  const type = outHeaders.get("content-type") ?? "";
  const payload =
    type.includes("json") || type.startsWith("text/")
      ? rewriteBackendUrl(result.body.toString("utf8"), origin)
      : new Uint8Array(result.body);

  return new NextResponse(payload, { status: result.status, headers: outHeaders });
}
