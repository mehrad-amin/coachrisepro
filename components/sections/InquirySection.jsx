"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Search,
  Send,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";
import FogGlassSection from "@/components/glass/FogGlassSection";
import GlassWriteText from "@/components/glass/GlassWriteText";
import { INQUIRY_CONTENT, SITE_BRAND } from "@/data/siteContent";
import {
  buildCountryList,
  validateInquiryPayload,
} from "@/lib/inquiryValidation";

const INITIAL_FORM = {
  fullName: "",
  businessName: "",
  email: "",
  businessType: "",
  countryIso: "",
  nationalNumber: "",
  instagram: "",
  projectDescription: "",
  companyWebsite: "", // Honeypot
};

/**
 * Section 08 — Project Inquiry
 * Atmosphere: Quiet Nocturnal Glass (deep architectural slate + cleared form pane)
 *
 * Implements docs/FORM_SPECIFICATION.md strictly:
 * - 6 required fields + 1 optional field
 * - Unified country selector + tel input (no forced US +1 default)
 * - Searchable, keyboard-accessible country listbox (ISO + Name + +Code)
 * - Instagram handle / URL validation
 * - Honest server-confirmed Telegram delivery states (never fakes success)
 */
export default function InquirySection() {
  const {
    index,
    eyebrow,
    heading,
    lead,
    trustStatementTitle,
    trustStatement,
    reassurance,
    businessTypes,
    submitLabel,
    submittingLabel,
    successTitle,
    successMessage,
  } = INQUIRY_CONTENT;

  const countries = useMemo(() => buildCountryList(), []);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");

  // Country selector popover state
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [activeOptionIdx, setActiveOptionIdx] = useState(0);
  const pickerRef = useRef(null);
  const searchInputRef = useRef(null);
  const isSubmittingRef = useRef(false);

  const selectedCountry = useMemo(
    () => countries.find((c) => c.iso === form.countryIso) || null,
    [countries, form.countryIso]
  );

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return countries;
    const cleanCode = q.replace(/^\+/, "");
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q) ||
        c.callingCode.includes(cleanCode)
    );
  }, [countries, countrySearch]);

  useEffect(() => {
    if (!countryOpen) return;
    requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });

    const handleOutsideClick = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setCountryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [countryOpen]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  };

  const selectCountry = (country) => {
    setForm((prev) => ({ ...prev, countryIso: country.iso }));
    setCountryOpen(false);
    setCountrySearch("");
    setActiveOptionIdx(0);
    setErrors((prev) => {
      if (!prev.phone) return prev;
      const next = { ...prev };
      delete next.phone;
      return next;
    });
  };

  const handleCountryKeyDown = (event) => {
    if (!countryOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setCountryOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveOptionIdx((prev) =>
        Math.min(Math.max(0, filteredCountries.length - 1), prev + 1)
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveOptionIdx((prev) => Math.max(0, prev - 1));
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const target = filteredCountries[activeOptionIdx];
      if (target) selectCountry(target);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmittingRef.current) return;
    setServerError("");

    const validation = validateInquiryPayload({
      fullName: form.fullName,
      businessName: form.businessName,
      email: form.email,
      businessType: form.businessType,
      phone: {
        countryIso: form.countryIso,
        nationalNumber: form.nationalNumber,
      },
      instagram: form.instagram,
      projectDescription: form.projectDescription,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus("idle");
      return;
    }

    isSubmittingRef.current = true;
    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          businessName: form.businessName,
          email: form.email,
          businessType: form.businessType,
          phone: {
            countryIso: form.countryIso,
            nationalNumber: form.nationalNumber,
          },
          instagram: form.instagram,
          projectDescription: form.projectDescription,
          companyWebsite: form.companyWebsite,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.ok === true && data.delivered === true) {
        setStatus("success");
        setForm(INITIAL_FORM);
        return;
      }

      if (data.errors && typeof data.errors === "object") {
        setErrors(data.errors);
      }

      setStatus("error");
      setServerError(
        data.message ||
          "Something went wrong while submitting your inquiry. Please try again in a moment."
      );
    } catch {
      setStatus("error");
      setServerError(
        "Something went wrong while submitting your inquiry. Please try again in a moment."
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const inputBase =
    "cr-glass-dark-input min-h-12 w-full rounded-[4px] border px-3.5 py-2.5 font-sans text-base text-text-light placeholder:text-[#8CA0B5] transition-colors duration-200 focus:border-cobalt-400 focus:bg-[#08121E]/72 focus:outline-none focus:ring-2 focus:ring-cobalt-500/35";

  return (
    <FogGlassSection
      id="project-inquiry"
      ariaLabelledBy="inquiry-heading"
      theme="nocturnal-glass"
      seedOffset={8}
      className="border-b border-white/[0.12] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <div className="cr-hero-glass-copy relative z-30 mb-5">
              <SectionIndex index={index} label={eyebrow} surface="dark" />
            </div>

            <GlassWriteText
              as="h2"
              id="inquiry-heading"
              text={heading}
              className="relative z-10 max-w-[16ch] font-display text-[clamp(1.9rem,7vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.032em] text-text-light"
            />

            <div className="cr-pane-wipe cr-glass-dark relative z-30 mt-6 max-w-[44ch] space-y-5 rounded-[8px] p-5 sm:p-6">
              <p className="font-sans text-[15.5px] leading-[1.64] text-[#E0E8F1] sm:text-[16.5px]">
                {lead}
              </p>

              {/* Integrated Trust Statement */}
              <div className="space-y-1.5 border-l-2 border-cobalt-400 pl-3.5">
                {trustStatementTitle && (
                  <p className="font-sans text-[14.5px] font-semibold leading-[1.45] text-[#F4F8FC]">
                    {trustStatementTitle}
                  </p>
                )}
                <p className="font-sans text-[13.5px] leading-[1.6] text-[#D8E3EE]">
                  {trustStatement}
                </p>
              </div>

              <ul className="space-y-3 border-t border-white/[0.12] pt-5">
                {reassurance.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 font-sans text-sm leading-[1.58] text-[#BAC9DA]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt-400"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-white/[0.12] pt-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#94A8BD]">
                  DIRECT INSTAGRAM
                </p>
                <a
                  href={SITE_BRAND.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-10 items-center font-sans text-sm font-medium text-cobalt-400 transition-colors hover:text-text-light"
                >
                  {SITE_BRAND.contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Right Smoked-Glass Form Surface */}
          <div className="cr-pane-wipe cr-glass-dark-elevated relative z-30 rounded-[8px] p-6 sm:p-8 lg:col-span-7">
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start gap-4 py-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-success/40 bg-success/15 text-success">
                  <CheckCircle2 size={22} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.022em] text-text-light">
                  {successTitle}
                </h3>
                <p className="max-w-[48ch] font-sans text-[15.5px] leading-[1.64] text-[#D0DCE8]">
                  {successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 inline-flex min-h-11 items-center rounded-[4px] border border-white/20 px-4 py-2 font-sans text-sm font-medium text-text-light transition-colors hover:border-cobalt-400 hover:bg-white/[0.06]"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="companyWebsite">Company Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyWebsite}
                    onChange={(e) =>
                      updateField("companyWebsite", e.target.value)
                    }
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* 1. Full Name */}
                  <div>
                    <label
                      htmlFor="inquiry-fullName"
                      className="mb-1.5 block font-sans text-sm font-medium text-[#E4EDF6]"
                    >
                      Full Name <span className="text-cobalt-400">*</span>
                    </label>
                    <input
                      id="inquiry-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      aria-invalid={errors.fullName ? "true" : undefined}
                      aria-describedby={
                        errors.fullName ? "inquiry-fullName-error" : undefined
                      }
                      className={`${inputBase} ${
                        errors.fullName ? "border-error" : "border-white/[0.16]"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="inquiry-fullName-error"
                        className="mt-1.5 font-sans text-xs text-error"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* 2. Business Name */}
                  <div>
                    <label
                      htmlFor="inquiry-businessName"
                      className="mb-1.5 block font-sans text-sm font-medium text-[#E4EDF6]"
                    >
                      Business Name <span className="text-cobalt-400">*</span>
                    </label>
                    <input
                      id="inquiry-businessName"
                      name="businessName"
                      type="text"
                      required
                      autoComplete="organization"
                      placeholder="Your business or brand name"
                      value={form.businessName}
                      onChange={(e) =>
                        updateField("businessName", e.target.value)
                      }
                      aria-invalid={errors.businessName ? "true" : undefined}
                      aria-describedby={
                        errors.businessName
                          ? "inquiry-businessName-error"
                          : undefined
                      }
                      className={`${inputBase} ${
                        errors.businessName
                          ? "border-error"
                          : "border-white/[0.16]"
                      }`}
                    />
                    {errors.businessName && (
                      <p
                        id="inquiry-businessName-error"
                        className="mt-1.5 font-sans text-xs text-error"
                      >
                        {errors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* 3. Email Address */}
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="mb-1.5 block font-sans text-sm font-medium text-[#E4EDF6]"
                    >
                      Email Address <span className="text-cobalt-400">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@yourbusiness.com"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      aria-invalid={errors.email ? "true" : undefined}
                      aria-describedby={
                        errors.email ? "inquiry-email-error" : undefined
                      }
                      className={`${inputBase} ${
                        errors.email ? "border-error" : "border-white/[0.16]"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="inquiry-email-error"
                        className="mt-1.5 font-sans text-xs text-error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* 4. Business Type */}
                  <div>
                    <label
                      htmlFor="inquiry-businessType"
                      className="mb-1.5 block font-sans text-sm font-medium text-[#E4EDF6]"
                    >
                      Business Type <span className="text-cobalt-400">*</span>
                    </label>
                    <select
                      id="inquiry-businessType"
                      name="businessType"
                      required
                      value={form.businessType}
                      onChange={(e) =>
                        updateField("businessType", e.target.value)
                      }
                      aria-invalid={errors.businessType ? "true" : undefined}
                      aria-describedby={
                        errors.businessType
                          ? "inquiry-businessType-error"
                          : undefined
                      }
                      className={`${inputBase} ${
                        errors.businessType
                          ? "border-error"
                          : "border-white/[0.16]"
                      }`}
                    >
                      <option value="" className="bg-[#0B1624] text-[#94A3B8]">
                        Select business type
                      </option>
                      {businessTypes.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className="bg-[#0B1624] text-text-light"
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.businessType && (
                      <p
                        id="inquiry-businessType-error"
                        className="mt-1.5 font-sans text-xs text-error"
                      >
                        {errors.businessType}
                      </p>
                    )}
                  </div>
                </div>

                {/* 5. Unified Mobile / WhatsApp Number with Integrated Country Selector */}
                <div ref={pickerRef} className="relative">
                  <label
                    htmlFor="inquiry-phone"
                    className="mb-1.5 block font-sans text-sm font-medium text-[#E4EDF6]"
                  >
                    Mobile / WhatsApp Number{" "}
                    <span className="text-cobalt-400">*</span>
                  </label>

                  <div
                    className={`cr-glass-dark-input flex min-h-12 w-full items-stretch rounded-[4px] border transition-colors duration-200 focus-within:border-cobalt-400 focus-within:bg-[#08121E]/72 focus-within:ring-2 focus-within:ring-cobalt-500/35 ${
                      errors.phone ? "border-error" : "border-white/[0.18]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setCountryOpen((prev) => !prev);
                        setActiveOptionIdx(0);
                      }}
                      aria-expanded={countryOpen}
                      aria-haspopup="listbox"
                      aria-label={
                        selectedCountry
                          ? `Country code ${selectedCountry.name} +${selectedCountry.callingCode}`
                          : "Select country code"
                      }
                      className="inline-flex shrink-0 items-center gap-1.5 border-r border-white/[0.14] px-3 font-mono text-sm text-text-light transition-colors hover:bg-white/[0.06] focus-visible:outline-none"
                    >
                      <span>
                        {selectedCountry
                          ? `${selectedCountry.iso} +${selectedCountry.callingCode}`
                          : "Code"}
                      </span>
                      <ChevronDown
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="text-[#94A3B8]"
                      />
                    </button>

                    <input
                      id="inquiry-phone"
                      name="nationalNumber"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel-national"
                      placeholder="Your WhatsApp number"
                      value={form.nationalNumber}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          nationalNumber: e.target.value,
                        }));
                        if (errors.phone) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.phone;
                            return next;
                          });
                        }
                      }}
                      aria-invalid={errors.phone ? "true" : undefined}
                      aria-describedby={
                        errors.phone ? "inquiry-phone-error" : undefined
                      }
                      className="w-full min-w-0 bg-transparent px-3.5 py-2.5 font-sans text-base text-text-light placeholder:text-[#7E92A8] focus:outline-none"
                    />
                  </div>

                  {/* Searchable Country Dropdown Listbox */}
                  {countryOpen && (
                    <div
                      onKeyDown={handleCountryKeyDown}
                      className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-[6px] border border-white/[0.18] bg-[#0B1624] shadow-[0_18px_44px_rgba(0,0,0,0.55)]"
                    >
                      <div className="flex items-center gap-2 border-b border-white/[0.12] px-3 py-2">
                        <Search
                          size={15}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="shrink-0 text-[#94A3B8]"
                        />
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={countrySearch}
                          onChange={(e) => {
                            setCountrySearch(e.target.value);
                            setActiveOptionIdx(0);
                          }}
                          placeholder="Search country or +code..."
                          aria-label="Search country code"
                          className="w-full bg-transparent py-1 font-sans text-base text-text-light placeholder:text-[#7E92A8] focus:outline-none sm:text-sm"
                        />
                      </div>

                      <ul
                        role="listbox"
                        aria-label="Country calling codes"
                        className="max-h-64 overflow-y-auto overscroll-contain py-1"
                      >
                        {filteredCountries.length === 0 ? (
                          <li className="px-4 py-3 font-sans text-sm text-[#94A3B8]">
                            No matching country found.
                          </li>
                        ) : (
                          filteredCountries.map((country, idx) => {
                            const isHighlighted = idx === activeOptionIdx;
                            const isSelected = country.iso === form.countryIso;
                            return (
                              <li
                                key={country.iso}
                                role="option"
                                aria-selected={isSelected}
                              >
                                <button
                                  type="button"
                                  onClick={() => selectCountry(country)}
                                  className={`flex min-h-12 w-full items-center justify-between gap-3 px-4 py-2 text-left font-sans text-sm transition-colors ${
                                    isHighlighted || isSelected
                                      ? "bg-cobalt-500/20 text-text-light"
                                      : "text-[#CBD5E1] hover:bg-white/[0.06]"
                                  }`}
                                >
                                  <span className="truncate">
                                    <span className="mr-2 font-mono text-xs text-cobalt-400">
                                      {country.iso}
                                    </span>
                                    <span>{country.name}</span>
                                  </span>
                                  <span className="shrink-0 font-mono text-xs text-[#94A3B8]">
                                    +{country.callingCode}
                                  </span>
                                </button>
                              </li>
                            );
                          })
                        )}
                      </ul>
                    </div>
                  )}

                  {errors.phone && (
                    <p
                      id="inquiry-phone-error"
                      className="mt-1.5 font-sans text-xs text-error"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* 6. Instagram Profile */}
                <div>
                  <label
                    htmlFor="inquiry-instagram"
                    className="mb-1.5 block font-sans text-sm font-medium text-[#E4EDF6]"
                  >
                    Instagram Profile <span className="text-cobalt-400">*</span>
                  </label>
                  <input
                    id="inquiry-instagram"
                    name="instagram"
                    type="text"
                    required
                    autoComplete="off"
                    placeholder="@yourusername"
                    value={form.instagram}
                    onChange={(e) => updateField("instagram", e.target.value)}
                    aria-invalid={errors.instagram ? "true" : undefined}
                    aria-describedby={
                      errors.instagram ? "inquiry-instagram-error" : undefined
                    }
                    className={`${inputBase} ${
                      errors.instagram ? "border-error" : "border-white/[0.16]"
                    }`}
                  />
                  {errors.instagram && (
                    <p
                      id="inquiry-instagram-error"
                      className="mt-1.5 font-sans text-xs text-error"
                    >
                      {errors.instagram}
                    </p>
                  )}
                </div>

                {/* 7. Project Description (Optional) */}
                <div>
                  <label
                    htmlFor="inquiry-projectDescription"
                    className="mb-1.5 block font-sans text-sm font-medium text-[#E4EDF6]"
                  >
                    Project Description{" "}
                    <span className="font-normal text-[#8DA0B5]">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="inquiry-projectDescription"
                    name="projectDescription"
                    rows={4}
                    maxLength={2000}
                    placeholder="Tell us briefly about your business, goals, or what you have in mind..."
                    value={form.projectDescription}
                    onChange={(e) =>
                      updateField("projectDescription", e.target.value)
                    }
                    className={`${inputBase} min-h-[112px] border-white/[0.16] py-3`}
                  />
                </div>

                {/* Honest Server Error Alert */}
                {status === "error" && serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-[4px] border border-error/45 bg-error/10 p-3.5 font-sans text-sm text-[#FCA5A5]"
                  >
                    <AlertCircle
                      size={17}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-error"
                    />
                    <span>{serverError}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-cobalt-400/60 bg-cobalt-500/92 px-6 py-3 font-sans text-[15px] font-medium tracking-[0.01em] text-paper-0 shadow-[0_8px_24px_rgba(6,13,20,0.35),inset_0_1px_0_rgba(255,255,255,0.26)] transition-colors duration-200 hover:border-cobalt-400 hover:bg-cobalt-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400 disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2
                          size={16}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="animate-spin"
                        />
                        <span>{submittingLabel}</span>
                      </>
                    ) : (
                      <>
                        <span>{submitLabel}</span>
                        <Send
                          size={15}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </FogGlassSection>
  );
}
