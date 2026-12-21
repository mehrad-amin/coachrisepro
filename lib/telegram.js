/**
 * Coach Rise — Server-Side Telegram Delivery
 *
 * Uses TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID exclusively on the server.
 * Never imported into client bundles.
 */

const TELEGRAM_MAX_MESSAGE_LENGTH = 4096;
const TELEGRAM_TIMEOUT_MS = 8000;
const GENERIC_ERROR_MESSAGE =
  "Something went wrong while submitting your inquiry. Please try again in a moment.";

export function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildMessage(inquiry, descriptionText, submittedAt) {
  const safeDescription = descriptionText
    ? escapeHtml(descriptionText)
    : "Not provided";

  return [
    "<b>NEW PROJECT INQUIRY</b>",
    "<b>COACH RISE WEBSITE</b>",
    "",
    "<b>CONTACT DETAILS</b>",
    `- <b>Full Name:</b> ${escapeHtml(inquiry.fullName)}`,
    `- <b>Business Name:</b> ${escapeHtml(inquiry.businessName)}`,
    `- <b>Email Address:</b> ${escapeHtml(inquiry.email)}`,
    `- <b>WhatsApp / Phone Number:</b> ${escapeHtml(inquiry.phone.e164)} (${escapeHtml(
      inquiry.phone.countryIso
    )} +${escapeHtml(inquiry.phone.callingCode)})`,
    "",
    "<b>BUSINESS INFORMATION</b>",
    `- <b>Business Type:</b> ${escapeHtml(inquiry.businessType)}`,
    `- <b>Instagram Profile:</b> ${escapeHtml(inquiry.instagram.handle)} (${escapeHtml(
      inquiry.instagram.url
    )})`,
    "",
    "<b>PROJECT DESCRIPTION</b>",
    safeDescription,
    "",
    "<b>SOURCE</b>",
    "- Coach Rise Website Inquiry",
    `- <b>Submitted:</b> ${escapeHtml(submittedAt)}`,
  ].join("\n");
}

/**
 * Formats an inquiry into a Telegram HTML message guaranteed to fit within
 * Telegram's 4096-character limit without splitting HTML tags or entities.
 */
export function formatTelegramInquiryMessage(
  inquiry,
  submittedAt = new Date().toISOString()
) {
  const rawDescription =
    typeof inquiry.projectDescription === "string"
      ? inquiry.projectDescription.trim()
      : "";

  const fullMessage = buildMessage(inquiry, rawDescription, submittedAt);
  if (fullMessage.length <= TELEGRAM_MAX_MESSAGE_LENGTH) {
    return fullMessage;
  }

  const suffix = "\n\n[Truncated to fit Telegram message limit]";
  const emptyMessage = buildMessage(inquiry, "", submittedAt);
  const availableForEscapedDescription =
    TELEGRAM_MAX_MESSAGE_LENGTH -
    emptyMessage.length +
    "Not provided".length -
    suffix.length;

  if (availableForEscapedDescription <= 0) {
    return emptyMessage.slice(0, TELEGRAM_MAX_MESSAGE_LENGTH);
  }

  // Safely binary-search the largest raw prefix whose escaped form fits.
  let low = 0;
  let high = rawDescription.length;
  let best = "";
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = rawDescription.slice(0, mid);
    if (escapeHtml(candidate).length <= availableForEscapedDescription) {
      best = candidate;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  const truncated = `${best.trimEnd()}${suffix}`;
  return buildMessage(inquiry, truncated, submittedAt);
}

export async function sendInquiryToTelegram(inquiry) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    return {
      ok: false,
      status: 503,
      code: "SERVICE_UNCONFIGURED",
      message: GENERIC_ERROR_MESSAGE,
    };
  }

  const text = formatTelegramInquiryMessage(inquiry);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TELEGRAM_TIMEOUT_MS);

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      return {
        ok: false,
        status: 502,
        code: "DELIVERY_FAILED",
        message: GENERIC_ERROR_MESSAGE,
      };
    }

    const result = await response.json().catch(() => null);
    if (!result || result.ok !== true) {
      return {
        ok: false,
        status: 502,
        code: "DELIVERY_FAILED",
        message: GENERIC_ERROR_MESSAGE,
      };
    }

    return { ok: true, status: 200 };
  } catch {
    return {
      ok: false,
      status: 502,
      code: "DELIVERY_FAILED",
      message: GENERIC_ERROR_MESSAGE,
    };
  } finally {
    clearTimeout(timeout);
  }
}
