import path from "node:path";
import { NextResponse } from "next/server";
import {
  getUploadBucket,
  parseByteRange,
  resolveSafeUploadKey,
  resolveSafeUploadPath,
} from "@/lib/uploads";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
};

export async function GET(
  request: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  const key = resolveSafeUploadKey(segments);
  if (!key) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const bucket = await getUploadBucket();
  if (bucket) {
    const metadata = await bucket.head(key);
    if (!metadata) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const ext = path.extname(key).toLowerCase();
    const contentType = MIME_BY_EXT[ext] ?? "application/octet-stream";
    const range = parseByteRange(
      request.headers.get("range"),
      metadata.size
    );
    const object = await bucket.get(
      key,
      range
        ? {
            range: {
              offset: range.start,
              length: range.end - range.start + 1,
            },
          }
        : undefined
    );
    if (!object) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const headers: Record<string, string> = {
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Length": String(range ? range.end - range.start + 1 : metadata.size),
    };
    if (ext === ".pdf") {
      headers["Content-Disposition"] = `attachment; filename="${path.basename(key)}"`;
    }
    if (range) {
      headers["Content-Range"] =
        `bytes ${range.start}-${range.end}/${metadata.size}`;
    }

    return new NextResponse(object.body, {
      status: range ? 206 : 200,
      headers,
    });
  }

  const resolved = resolveSafeUploadPath(segments);
  if (!resolved) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const fs = await import("node:fs/promises");
  let stat;
  try {
    stat = await fs.stat(resolved);
    if (!stat.isFile()) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const ext = path.extname(resolved).toLowerCase();
  const contentType = MIME_BY_EXT[ext] ?? "application/octet-stream";
  const fileBuffer = await fs.readFile(resolved);
  const totalSize = fileBuffer.length;

  const baseHeaders: Record<string, string> = {
    "Content-Type": contentType,
    "X-Content-Type-Options": "nosniff",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
  };

  if (ext === ".pdf") {
    baseHeaders["Content-Disposition"] = `attachment; filename="${path.basename(resolved)}"`;
  }

  const rangeHeader = request.headers.get("range");
  if (rangeHeader && rangeHeader.startsWith("bytes=")) {
    const [rawStart, rawEnd] = rangeHeader.replace("bytes=", "").split("-");
    const start = rawStart ? Number.parseInt(rawStart, 10) : 0;
    const end = rawEnd ? Number.parseInt(rawEnd, 10) : totalSize - 1;

    if (
      Number.isFinite(start) &&
      Number.isFinite(end) &&
      start >= 0 &&
      end < totalSize &&
      start <= end
    ) {
      const chunk = fileBuffer.subarray(start, end + 1);
      return new NextResponse(chunk, {
        status: 206,
        headers: {
          ...baseHeaders,
          "Content-Range": `bytes ${start}-${end}/${totalSize}`,
          "Content-Length": String(chunk.length),
        },
      });
    }
  }

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      ...baseHeaders,
      "Content-Length": String(totalSize),
    },
  });
}
