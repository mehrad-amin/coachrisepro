import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
} from "libphonenumber-js/min";
import { INQUIRY_CONTENT } from "@/data/siteContent";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INSTAGRAM_URL_REGEX =
  /^(?:https?:\/\/)?(?:www\.)?(?:instagram\.com|instagr\.am)\/([A-Za-z0-9._]+)\/?(?:\?.*)?$/i;
const INSTAGRAM_HANDLE_REGEX = /^(?!.*\.\.)(?!\.)[A-Za-z0-9._]{1,30}(?<!\.)$/;
const RESERVED_INSTAGRAM_PATHS = new Set([
  "p",
  "reel",
  "reels",
  "stories",
  "explore",
  "direct",
  "accounts",
  "tv",
]);

/** Strips ASCII control characters while preserving normal newlines for descriptions */
export function sanitizeText(value, { allowNewlines = false, maxLength = 200 } = {}) {
  if (typeof value !== "string") return "";
  let cleaned = "";
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    const isNewline = code === 10 || code === 13;
    const isTab = code === 9;
    const isControl = code < 32 || code === 127;
    if (!isControl) {
      cleaned += value[i];
    } else if (allowNewlines && (isNewline || isTab)) {
      cleaned += value[i];
    } else if (!allowNewlines) {
      cleaned += " ";
    }
  }
  return cleaned.trim().slice(0, maxLength);
}

/** Validates and normalizes an Instagram username, @handle, or profile URL */
export function parseInstagramProfile(rawInput) {
  const trimmed = sanitizeText(rawInput, { maxLength: 160 });
  if (!trimmed) {
    return { valid: false, error: "Please enter your Instagram profile." };
  }

  let candidate = trimmed;
  const urlMatch = trimmed.match(INSTAGRAM_URL_REGEX);
  if (urlMatch && urlMatch[1]) {
    candidate = urlMatch[1];
  } else if (candidate.startsWith("@")) {
    candidate = candidate.slice(1);
  }

  candidate = candidate.trim();
  const lower = candidate.toLowerCase();

  if (RESERVED_INSTAGRAM_PATHS.has(lower)) {
    return {
      valid: false,
      error: "Please enter your Instagram username or profile link, not a post or reel.",
    };
  }

  if (!INSTAGRAM_HANDLE_REGEX.test(candidate)) {
    return {
      valid: false,
      error: "Please enter a valid Instagram username (letters, numbers, periods, or underscores).",
    };
  }

  return {
    valid: true,
    handle: `@${lower}`,
    username: lower,
    url: `https://www.instagram.com/${lower}/`,
  };
}

/** Validates and normalizes an international phone number to E.164 */
export function validatePhoneInput({ countryIso, nationalNumber }) {
  const iso = sanitizeText(countryIso, { maxLength: 4 }).toUpperCase();
  const rawNumber = sanitizeText(nationalNumber, { maxLength: 32 });

  if (!iso) {
    return { valid: false, error: "Please select your country code." };
  }

  let callingCode = "";
  try {
    callingCode = getCountryCallingCode(iso);
  } catch {
    return { valid: false, error: "Please select a valid country code." };
  }

  if (!rawNumber) {
    return {
      valid: false,
      error: "Please enter your mobile or WhatsApp number.",
    };
  }

  // Strip spaces, hyphens, parentheses
  let cleaned = rawNumber.replace(/[\s\-().]/g, "");
  // Avoid double-prepending if user pasted full +<callingCode> number
  if (cleaned.startsWith(`+${callingCode}`)) {
    cleaned = cleaned.slice(callingCode.length + 1);
  } else if (cleaned.startsWith(`00${callingCode}`)) {
    cleaned = cleaned.slice(callingCode.length + 2);
  }

  const parsed = parsePhoneNumberFromString(cleaned, iso);
  if (
    !parsed ||
    !parsed.isValid() ||
    parsed.countryCallingCode !== callingCode
  ) {
    return {
      valid: false,
      error: "Please enter a valid mobile number for the selected country.",
    };
  }

  return {
    valid: true,
    phone: {
      countryIso: iso,
      callingCode,
      nationalNumber: parsed.nationalNumber,
      e164: parsed.number,
    },
  };
}

/** Builds deterministic searchable country dataset from libphonenumber-js */
export function buildCountryList() {
  let displayNames = null;
  try {
    if (typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function") {
      displayNames = new Intl.DisplayNames(["en"], { type: "region" });
    }
  } catch {
    displayNames = null;
  }

  return getCountries()
    .map((iso) => {
      const callingCode = getCountryCallingCode(iso);
      let name = iso;
      if (displayNames) {
        try {
          name = displayNames.of(iso) || iso;
        } catch {
          name = iso;
        }
      }
      return {
        iso,
        name,
        callingCode,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Full client & server payload validation */
export function validateInquiryPayload(payload = {}) {
  const errors = {};

  const fullName = sanitizeText(payload.fullName, { maxLength: 120 });
  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const businessName = sanitizeText(payload.businessName, { maxLength: 140 });
  if (!businessName || businessName.length < 2) {
    errors.businessName = "Please enter your business name.";
  }

  const email = sanitizeText(payload.email, { maxLength: 160 }).toLowerCase();
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const businessType = sanitizeText(payload.businessType, { maxLength: 80 });
  if (
    !businessType ||
    !INQUIRY_CONTENT.businessTypes.includes(businessType)
  ) {
    errors.businessType = "Please select your business type.";
  }

  const phoneResult = validatePhoneInput({
    countryIso: payload.phone?.countryIso ?? payload.countryIso ?? "",
    nationalNumber:
      payload.phone?.nationalNumber ?? payload.nationalNumber ?? "",
  });
  if (!phoneResult.valid) {
    errors.phone = phoneResult.error;
  }

  const instagramResult = parseInstagramProfile(payload.instagram ?? "");
  if (!instagramResult.valid) {
    errors.instagram = instagramResult.error;
  }

  const projectDescription = sanitizeText(payload.projectDescription ?? "", {
    allowNewlines: true,
    maxLength: 2000,
  });

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      fullName,
      businessName,
      email,
      businessType,
      phone: phoneResult.phone,
      instagram: {
        handle: instagramResult.handle,
        username: instagramResult.username,
        url: instagramResult.url,
      },
      projectDescription,
    },
  };
}
