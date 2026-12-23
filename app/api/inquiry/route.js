import { NextResponse } from "next/server";
import { validateInquiryPayload } from "@/lib/inquiryValidation";
import { checkRateLimit } from "@/lib/rateLimit";
import { sendInquiryToTelegram } from "@/lib/telegram";

const MAX_BODY_BYTES = 16 * 1024;
const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

function jsonResponse(payload, status) {
  return NextResponse.json(payload, { status, headers: NO_STORE_HEADERS });
}

function getClientIp(request) {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "local";
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const rate = await checkRateLimit(ip);
    if (!rate.allowed) {
      return jsonResponse(
        {
          ok: false,
          code: "RATE_LIMITED",
          message:
            "Too many requests sent from this connection. Please wait a few minutes and try again.",
        },
        429
      );
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse(
        {
          ok: false,
          code: "UNSUPPORTED_MEDIA_TYPE",
          message: "Invalid submission request.",
        },
        415
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonResponse(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          message: "Your message is too long. Please shorten it and try again.",
        },
        413
      );
    }

    const rawBody = await request.text().catch(() => null);
    if (rawBody === null) {
      return jsonResponse(
        {
          ok: false,
          code: "INVALID_BODY",
          message: "Invalid submission request.",
        },
        400
      );
    }

    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return jsonResponse(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          message: "Your message is too long. Please shorten it and try again.",
        },
        413
      );
    }

    let body = null;
    try {
      body = JSON.parse(rawBody);
    } catch {
      body = null;
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return jsonResponse(
        {
          ok: false,
          code: "INVALID_BODY",
          message: "Invalid submission request.",
        },
        400
      );
    }

    // Honeypot check: reject silently without contacting Telegram
    if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
      return jsonResponse(
        {
          ok: false,
          code: "INVALID_SUBMISSION",
          message: "Unable to process submission.",
        },
        400
      );
    }

    const validation = validateInquiryPayload(body);
    if (!validation.valid) {
      return jsonResponse(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Please review the highlighted fields and try again.",
          errors: validation.errors,
        },
        400
      );
    }

    const delivery = await sendInquiryToTelegram(validation.data);
    if (!delivery.ok) {
      return jsonResponse(
        {
          ok: false,
          code: delivery.code,
          message: delivery.message,
        },
        delivery.status
      );
    }

    return jsonResponse({ ok: true, delivered: true }, 200);
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: "SERVER_ERROR",
        message:
          "Something went wrong while sending your request. Please try again in a moment.",
      },
      500
    );
  }
}
