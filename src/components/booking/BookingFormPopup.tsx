"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { X, ChevronRight, ChevronLeft, Loader2 } from "lucide-react";
import { getCalApi } from "@calcom/embed-react";
import { useStrategyCall } from "./StrategyCallContext";
import { submitLeadToHubSpot, savePartialLeadToHubSpot } from "@/app/actions/hubspot";
import posthog from "posthog-js";
import { CTA_LINKS } from "@/config/site";
import { captureFirstTouchAttribution, getAttribution } from "@/lib/attribution";

const CAL_LINK = "elitale/coldbirds";

// Common country codes
const COUNTRY_CODES = [
  { code: "+1", country: "US", flag: "🇺🇸" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+91", country: "IN", flag: "🇮🇳" },
  { code: "+61", country: "AU", flag: "🇦🇺" },
  { code: "+1", country: "CA", flag: "🇨🇦" },
  { code: "+49", country: "DE", flag: "🇩🇪" },
  { code: "+33", country: "FR", flag: "🇫🇷" },
  { code: "+971", country: "AE", flag: "🇦🇪" },
  { code: "+65", country: "SG", flag: "🇸🇬" },
  { code: "+81", country: "JP", flag: "🇯🇵" },
] as const;

// ICP Questions
const ICP_QUESTIONS = [
  {
    id: "segment",
    question: "Which best describes your business?",
    options: [
      "Cold Email Agency",
      "In-House SDR/BDR Team",
      "SaaS Founder / Startup",
      "Consultant / Freelancer",
      "Other",
    ],
  },
  {
    id: "mailbox_count",
    question: "How many mailboxes do you currently manage?",
    options: [
      "1-20 mailboxes",
      "21-50 mailboxes",
      "51-100 mailboxes",
      "101-500 mailboxes",
      "500+ mailboxes",
    ],
  },
  {
    id: "monthly_email_volume",
    question: "What's your approximate monthly email volume?",
    options: [
      "Under 10,000 emails",
      "10,000-50,000 emails",
      "50,000-200,000 emails",
      "200,000-500,000 emails",
      "500,000+ emails",
    ],
  },
  {
    id: "primary_pain",
    question: "What's your biggest pain point right now?",
    options: [
      "Emails landing in spam",
      "Domain reputation damage",
      "DNS configuration complexity",
      "Scaling infrastructure",
      "Managing multiple clients",
      "Warmup management",
    ],
  },
  {
    id: "current_tool",
    question: "Which cold email tool do you currently use?",
    options: [
      "Instantly",
      "Smartlead",
      "Lemlist",
      "Apollo",
      "Reply.io",
      "Other / None",
    ],
  },
] as const;

interface FormData {
  fullName: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  segment: string;
  mailbox_count: string;
  monthly_email_volume: string;
  primary_pain: string;
  current_tool: string;
  timezone: string;
  country: string;
}

const INITIAL_FORM_DATA: FormData = {
  fullName: "",
  countryCode: "+91",
  phoneNumber: "",
  email: "",
  segment: "",
  mailbox_count: "",
  monthly_email_volume: "",
  primary_pain: "",
  current_tool: "",
  timezone: "",
  country: "",
};

const FORM_DATA_KEY = "coldbirds_booking_form_data";
const CONTACT_ID_KEY = "coldbirds_hubspot_contact_id";

function getSavedFormData(): FormData | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem(FORM_DATA_KEY);
    if (!saved) return null;
    return JSON.parse(saved) as FormData;
  } catch {
    return null;
  }
}

function saveFormData(data: FormData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(FORM_DATA_KEY, JSON.stringify(data));
}

function clearSavedFormData(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(FORM_DATA_KEY);
  localStorage.removeItem(CONTACT_ID_KEY);
}

function getSavedContactId(): string | undefined {
  if (typeof window === "undefined") return undefined;
  return localStorage.getItem(CONTACT_ID_KEY) ?? undefined;
}

function saveContactId(id: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONTACT_ID_KEY, id);
}

// Determine initial step based on saved data
function getInitialStep(data: FormData): 1 | 2 {
  // If name and phone are filled, go to step 2
  if (data.fullName.trim() && data.phoneNumber.trim()) {
    return 2;
  }
  return 1;
}

// Determine which ICP question to start from based on saved data
function getInitialQuestionIndex(data: FormData): number {
  const fields: (keyof FormData)[] = ["segment", "mailbox_count", "monthly_email_volume", "primary_pain", "current_tool"];
  for (let i = 0; i < fields.length; i++) {
    if (!data[fields[i]]) {
      return i;
    }
  }
  return fields.length - 1; // All answered, show last one
}

// ── Calendar Component ──
interface CalendarProps {
  readonly selectedDate: Date | null;
  readonly onDateSelect: (date: Date) => void;
  readonly isFormComplete: boolean;
}

function Calendar({ selectedDate, onDateSelect, isFormComplete }: CalendarProps): React.JSX.Element {
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState(() => selectedDate ?? today);

  const monthName = viewDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  // Get calendar grid data
  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();

    const days: Array<{ date: Date | null; isSelectable: boolean }> = [];

    // Empty cells for days before the first of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({ date: null, isSelectable: false });
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      // Only allow selecting today or future dates
      const isSelectable = date >= new Date(today.getFullYear(), today.getMonth(), today.getDate());
      days.push({ date, isSelectable });
    }

    return days;
  }, [viewDate, today]);

  const goToPrevMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const canGoPrev = viewDate.getMonth() > today.getMonth() || viewDate.getFullYear() > today.getFullYear();

  const isSameDay = (d1: Date | null, d2: Date | null): boolean => {
    if (!d1 || !d2) return false;
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  };

  const handleDateClick = (date: Date | null, isSelectable: boolean) => {
    if (!date || !isSelectable) return;
    if (!isFormComplete) return;
    onDateSelect(date);
  };

  return (
    <div className="w-full relative">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-700">{monthName}</h3>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={goToPrevMonth}
            disabled={!canGoPrev}
            className="p-1.5 rounded-full border border-gray-200 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft size={16} className="text-gray-500" />
          </button>
          <button
            type="button"
            onClick={goToNextMonth}
            className="p-1.5 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
            aria-label="Next month"
          >
            <ChevronRight size={16} className="text-gray-500" />
          </button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
          <div key={day} className="text-center text-xs font-medium text-gray-400 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid with overlay message */}
      <div className="relative">
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((item, i) => {
            const isSelected = isSameDay(item.date, selectedDate);
            const isToday = isSameDay(item.date, today);

            return (
              <button
                key={i}
                type="button"
                onClick={() => handleDateClick(item.date, item.isSelectable)}
                disabled={!item.date || !item.isSelectable || !isFormComplete}
                className={[
                  "aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-colors relative",
                  !item.date && "invisible",
                  item.date && !item.isSelectable && "text-gray-300 cursor-not-allowed",
                  item.date && item.isSelectable && !isSelected && isFormComplete && "text-gray-700 hover:bg-violet-50 cursor-pointer",
                  item.date && item.isSelectable && !isSelected && !isFormComplete && "text-gray-400",
                  isSelected && "bg-violet-600 text-white",
                  isToday && !isSelected && isFormComplete && "bg-violet-100 text-violet-700 font-bold",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {item.date?.getDate()}
              </button>
            );
          })}
        </div>

        {/* Centered overlay message when form not complete */}
        {!isFormComplete && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-4 py-3 max-w-[200px]">
              <p className="text-sm text-gray-600 text-center">
                Please fill out the form before choosing your time slot.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Get initial timezone (synchronous)
function getInitialFormData(): FormData {
  const timezone = typeof window !== "undefined" 
    ? Intl.DateTimeFormat().resolvedOptions().timeZone 
    : "";
  
  // Try to load saved form data
  const saved = getSavedFormData();
  if (saved) {
    // Preserve saved data but ensure timezone is current
    return { ...saved, timezone: saved.timezone || timezone };
  }
  
  return { ...INITIAL_FORM_DATA, timezone };
}

// ── Main Component ──
export function BookingFormPopup(): React.JSX.Element | null {
  const { isFormPopupOpen, closeFormPopup, selectedDate, closeAllPopups, setSelectedDate, markCallAsBooked } = useStrategyCall();
  const [formData, setFormData] = useState<FormData>(getInitialFormData);
  const [step, setStep] = useState<1 | 2>(() => getInitialStep(getInitialFormData()));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(() => getInitialQuestionIndex(getInitialFormData()));
  const [emailSubmitted, setEmailSubmitted] = useState(() => {
    const saved = getSavedFormData();
    return saved?.email ? saved.email.trim() !== "" : false;
  });
  const [hubspotContactId, setHubspotContactId] = useState<string | undefined>(getSavedContactId);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const calOpenedRef = useRef(false);

  // Remember where the visitor came from (first touch, once per browser)
  useEffect(() => {
    captureFirstTouchAttribution();
  }, []);

  // Initialize Cal.com
  useEffect(() => {
    void (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        styles: { branding: { brandColor: "#307cae" } },
      });

      // Redirect to signup after a successful booking
      cal("on", {
        action: "bookingSuccessful",
        callback: () => {
          posthog.capture("cal_booking_completed", {
            url: window.location.href,
          });
          // Mark call as booked and clear saved form data
          markCallAsBooked();
          clearSavedFormData();
          window.location.href = CTA_LINKS.startNow;
        },
      });

    })();
  }, [markCallAsBooked]);

  // Fetch country from ipinfo.io on mount
  useEffect(() => {
    const controller = new AbortController();
    
    void (async () => {
      try {
        const response = await fetch("https://ipinfo.io/json", { signal: controller.signal });
        if (response.ok) {
          const data = await response.json();
          if (data.country) {
            // Convert country code to full name
            const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
            const countryName = regionNames.of(data.country) ?? data.country;
            setFormData((prev) => ({ ...prev, country: countryName }));
          }
        }
      } catch {
        // Fallback: try to infer country from timezone
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        setFormData((prev) => ({ ...prev, country: `Inferred from ${tz}` }));
      }
    })();

    return () => controller.abort();
  }, []);

  // If all form data is already complete when popup opens, skip form and open Cal.com directly
  const isAllDataComplete = Boolean(
    formData.fullName.trim() &&
    formData.phoneNumber.trim() &&
    formData.email.trim() &&
    formData.segment &&
    formData.mailbox_count &&
    formData.monthly_email_volume &&
    formData.primary_pain &&
    formData.current_tool
  );

  useEffect(() => {
    if (!isFormPopupOpen || !isAllDataComplete) return;
    if (calOpenedRef.current) return;

    calOpenedRef.current = true;

    // All steps already done — open Cal.com directly
    closeAllPopups();
    setTimeout(() => {
      void openCalPopup(formData.fullName, formData.email);
    }, 100);
  }, [isFormPopupOpen, isAllDataComplete, closeAllPopups, formData.fullName, formData.email]);

  const handleClose = () => {
    closeFormPopup();
    // Don't reset - keep saved progress
  };

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeFormPopup();
      }
    };
    if (isFormPopupOpen) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isFormPopupOpen, closeFormPopup]);

  // Reset the cal-opened guard when popup closes so it works on next open
  useEffect(() => {
    if (!isFormPopupOpen) {
      calOpenedRef.current = false;
    }
  }, [isFormPopupOpen]);

  if (!isFormPopupOpen) return null;

  const handleInputChange = (field: keyof FormData, value: string) => {
    setSaveError(null);
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      saveFormData(updated);
      return updated;
    });
  };

  const handleContinue = async () => {
    if (!formData.fullName.trim() || !formData.phoneNumber.trim()) return;

    setSaveError(null);
    setIsSaving(true);
    try {
      // Save name + phone to HubSpot and wait for it
      const res = await savePartialLeadToHubSpot(
        { fullName: formData.fullName, countryCode: formData.countryCode, phoneNumber: formData.phoneNumber, timezone: formData.timezone, country: formData.country },
        hubspotContactId,
        getAttribution(),
      );
      if (!res.success) {
        setSaveError(res.error ?? "Something went wrong. Please try again.");
        return;
      }
      if (res.contactId) {
        setHubspotContactId(res.contactId);
        saveContactId(res.contactId);
      }
    } finally {
      setIsSaving(false);
    }

    posthog.capture("form_step_completed", { step: 1, step_name: "contact" });

    // Check if all remaining steps are already answered
    const allAnswered = formData.segment && formData.mailbox_count && 
                       formData.monthly_email_volume && formData.primary_pain && 
                       formData.current_tool && formData.email;

    if (allAnswered) {
      handleSubmit(formData);
    } else {
      setStep(2);
    }
  };

  const handleQuestionAnswer = async (answer: string) => {
    const questionId = ICP_QUESTIONS[currentQuestionIndex].id as keyof FormData;
    const updatedData = { ...formData, [questionId]: answer };
    handleInputChange(questionId, answer);

    setSaveError(null);
    setIsSaving(true);
    try {
      // Save each ICP answer to HubSpot before moving on
      const res = await savePartialLeadToHubSpot(
        updatedData,
        hubspotContactId,
        getAttribution(),
      );
      if (!res.success) {
        setSaveError(res.error ?? "Something went wrong. Please try again.");
        return;
      }
      if (res.contactId) {
        setHubspotContactId(res.contactId);
        saveContactId(res.contactId);
      }
    } finally {
      setIsSaving(false);
    }

    posthog.capture("form_step_completed", {
      step: 2,
      step_name: questionId,
      question_number: currentQuestionIndex + 1,
      question_total: ICP_QUESTIONS.length,
    });

    if (currentQuestionIndex < ICP_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // All questions answered, do final submit
      handleSubmit(updatedData);
    }
  };

  const openCalPopup = async (name: string, email: string) => {
    if (calOpenedRef.current) return;
    calOpenedRef.current = true;

    posthog.capture("cal_booking_popup_opened", {
      source: "demo_form",
      device: window.innerWidth >= 1024 ? "desktop" : "mobile",
      url: window.location.href,
    });

    const cal = await getCalApi();
    cal("modal", {
      calLink: CAL_LINK,
      config: {
        layout: "month_view",
        name: name,
        email: email,
      },
    });
  };

  const handleSubmit = async (finalData: FormData) => {
    setIsSubmitting(true);

    // Track in PostHog
    posthog.capture("strategy_call_booking_submitted", {
      segment: finalData.segment,
      mailbox_count: finalData.mailbox_count,
      monthly_volume: finalData.monthly_email_volume,
      primary_pain: finalData.primary_pain,
      current_tool: finalData.current_tool,
    });

    // Submit to HubSpot via server action (pass existing contactId so it updates rather than creating a duplicate)
    const result = await submitLeadToHubSpot(
      finalData, 
      selectedDate?.toISOString() ?? null,
      hubspotContactId,
      getAttribution(),
    );

    setIsSubmitting(false);

    if (result.success) {
      posthog.capture("hubspot_lead_saved", {
        contact_id: result.contactId,
      });
      
      // Close our popup and open Cal.com with prefilled data
      closeAllPopups();
      
      // Small delay to ensure our popup closes before Cal opens
      setTimeout(() => {
        openCalPopup(finalData.fullName, finalData.email);
      }, 100);
    } else {
      posthog.capture("hubspot_save_failed", {
        error: result.error,
      });
      alert("Something went wrong. Please try again or contact us directly at contact@coldbirds.com");
    }
  };

  const isStep1Valid = formData.fullName.trim() !== "" && formData.phoneNumber.trim() !== "";
  const isFormComplete = step === 2 || isStep1Valid;

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 animate-popup-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      <div
        className="relative w-full sm:max-w-4xl rounded-t-2xl sm:rounded-2xl bg-white shadow-2xl overflow-hidden max-h-[95dvh] sm:max-h-[90vh] flex flex-col animate-popup-scale-in sm:mx-4"
        role="dialog"
        aria-modal="true"
      >
        {/* Progress indicator */}
        <header className="flex items-center justify-center gap-4 sm:gap-8 border-b border-gray-100 px-4 py-3 sm:py-4 bg-white z-10 flex-shrink-0">
          <div className={`flex items-center gap-1.5 sm:gap-2 ${step === 1 ? "text-violet-600" : "text-gray-400"}`}>
            <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${step === 1 ? "bg-violet-600" : "bg-gray-300"}`} />
            <span className="text-xs sm:text-sm font-medium">Fill out the form</span>
          </div>
          <div className={`flex items-center gap-1.5 sm:gap-2 ${step === 2 ? "text-violet-600" : "text-gray-400"}`}>
            <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${step === 2 ? "bg-violet-600" : "bg-gray-300"}`} />
            <span className="text-xs sm:text-sm font-medium">Book your event</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="absolute right-3 top-3 sm:right-4 sm:top-4 p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close popup"
          >
            <X size={18} />
          </button>
        </header>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {/* Main content - flex row on desktop, column on mobile */}
          <div className="flex flex-col lg:flex-row min-h-0">
            {/* Left side - Form */}
            <div className="flex-1 p-4 sm:p-6 md:p-8 lg:border-r border-gray-100">
              {step === 1 ? (
                /* Step 1: Contact Information */
                <div key={`step1-${step}`} className="max-w-md mx-auto lg:mx-0 animate-popup-slide-up">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">
                    GTM/RevOps Chat with coldBirds
                  </h2>

                  {/* Phone Number */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={formData.countryCode}
                        onChange={(e) => handleInputChange("countryCode", e.target.value)}
                        className="w-24 sm:w-28 px-2 sm:px-3 py-2.5 sm:py-3 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-shadow"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={`${c.country}-${c.code}`} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                        placeholder="Phone number"
                        className="flex-1 min-w-0 px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-shadow"
                      />
                    </div>
                  </div>

                  {/* Full Name */}
                  <div className="mb-5 sm:mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      placeholder="Name *"
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-shadow"
                    />
                  </div>

                  {/* Privacy notice */}
                  <p className="text-xs text-gray-500 mb-5 sm:mb-6">
                    By entering your information, you consent to your data being saved in accordance with our{" "}
                    <a href="/terms" className="text-violet-600 hover:underline">Terms</a> &{" "}
                    <a href="/privacy" className="text-violet-600 hover:underline">Privacy Policy</a>.
                  </p>

                  {/* Continue button */}
                  <button
                    type="button"
                    onClick={handleContinue}
                    disabled={!isStep1Valid || isSaving}
                    className="w-full flex items-center justify-center gap-2 bg-violet-600 text-white font-semibold py-2.5 sm:py-3 px-6 rounded-lg hover:bg-violet-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? (
                      <><Loader2 size={18} className="animate-spin" /> Saving...</>
                    ) : (
                      <>Continue <ChevronRight size={18} /></>
                    )}
                  </button>
                  {saveError && (
                    <p className="mt-2 text-sm text-red-600" role="alert">{saveError}</p>
                  )}
                </div>
              ) : (
                /* Step 2: Email + ICP Questions */
                <div className="max-w-lg mx-auto lg:mx-0">
                  {isSubmitting ? (
                    <div className="text-center py-8 sm:py-12 animate-popup-fade-in">
                      <Loader2 className="w-10 h-10 sm:w-12 sm:h-12 animate-spin text-violet-600 mx-auto mb-4" />
                      <p className="text-gray-600">Saving your details...</p>
                      <p className="text-sm text-gray-400 mt-2">
                        Opening calendar in a moment...
                      </p>
                    </div>
                  ) : !emailSubmitted ? (
                    /* Email input first */
                    <div key={`email-${step}`} className="animate-popup-slide-up">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex items-center gap-1 text-sm text-gray-500 hover:text-violet-600 transition-colors mb-4"
                      >
                        <ChevronLeft size={16} />
                        Back
                      </button>
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">
                        What&apos;s your email address?
                      </h3>
                      <div className="mb-5 sm:mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="email@company.com"
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-shadow"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          setSaveError(null);
                          setIsSaving(true);
                          try {
                            // Save email to HubSpot and wait for confirmation
                            const res = await savePartialLeadToHubSpot(
                              { fullName: formData.fullName, countryCode: formData.countryCode, phoneNumber: formData.phoneNumber, email: formData.email, timezone: formData.timezone, country: formData.country },
                              hubspotContactId,
                              getAttribution(),
                            );
                            if (!res.success) {
                              setSaveError(res.error ?? "Something went wrong. Please try again.");
                              return;
                            }
                            if (res.contactId) {
                              setHubspotContactId(res.contactId);
                              saveContactId(res.contactId);
                            }
                          } finally {
                            setIsSaving(false);
                          }

                          setEmailSubmitted(true);

                          // Check if all ICP questions are already answered
                          const allIcpAnswered = formData.segment && formData.mailbox_count && 
                                                formData.monthly_email_volume && formData.primary_pain && 
                                                formData.current_tool;
                          if (allIcpAnswered) {
                            handleSubmit({ ...formData });
                          }
                        }}
                        disabled={!formData.email.trim() || !formData.email.includes("@") || isSaving}
                        className="w-full flex items-center justify-center gap-2 bg-violet-600 text-white font-semibold py-2.5 sm:py-3 px-6 rounded-lg hover:bg-violet-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSaving ? (
                          <><Loader2 size={18} className="animate-spin" /> Saving...</>
                        ) : (
                          <>Continue <ChevronRight size={18} /></>
                        )}
                      </button>
                      {saveError && (
                        <p className="mt-2 text-sm text-red-600" role="alert">{saveError}</p>
                      )}
                    </div>
                  ) : (
                    /* ICP Questions */
                    <div key={`icp-${currentQuestionIndex}`} className="animate-popup-slide-up">
                      <button
                        type="button"
                        onClick={() => {
                          if (currentQuestionIndex === 0) {
                            // Go back to email input
                            setEmailSubmitted(false);
                          } else {
                            // Go to previous question
                            setCurrentQuestionIndex(currentQuestionIndex - 1);
                          }
                        }}
                        className="flex items-center gap-1 text-sm text-gray-500 hover:text-violet-600 transition-colors mb-4"
                      >
                        <ChevronLeft size={16} />
                        Back
                      </button>
                      <div className="mb-3 sm:mb-4 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-gray-500 whitespace-nowrap">
                          Question {currentQuestionIndex + 1} of {ICP_QUESTIONS.length}
                        </span>
                        <div className="flex-1 max-w-[8rem] h-1 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-violet-600 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${((currentQuestionIndex + 1) / ICP_QUESTIONS.length) * 100}%` }}
                          />
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">
                        {ICP_QUESTIONS[currentQuestionIndex].question}
                      </h3>

                      <div className="space-y-2 sm:space-y-3">
                        {ICP_QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                          <button
                            key={option}
                            type="button"
                            disabled={isSaving}
                            onClick={() => handleQuestionAnswer(option)}
                            className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg hover:border-violet-500 hover:bg-violet-50 active:scale-[0.98] transition-all text-sm animate-popup-slide-up disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ animationDelay: `${idx * 50}ms`, animationFillMode: "both" }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                      {isSaving && (
                        <div className="flex items-center justify-center gap-2 mt-4 text-violet-600 animate-popup-fade-in">
                          <Loader2 size={16} className="animate-spin" />
                          <span className="text-sm">Saving...</span>
                        </div>
                      )}
                      {saveError && (
                        <p className="mt-3 text-sm text-red-600" role="alert">{saveError}</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right side - Calendar (desktop: side, mobile: bottom) */}
            {/* On mobile, only show calendar when on step 2 */}
            <div className={`w-full lg:w-96 lg:flex-shrink-0 p-4 sm:p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-gray-100 ${step === 1 ? "hidden lg:block" : "animate-popup-fade-in"}`}>
              <Calendar
                selectedDate={selectedDate}
                onDateSelect={handleDateSelect}
                isFormComplete={isFormComplete}
              />

              {/* Urgency message */}
              <div className="mt-4 sm:mt-6 text-center">
                <p className="text-sm text-amber-600 font-medium">
                  Only few slots are left.
                </p>
              </div>

              {/* Selected date display */}
              {selectedDate && (
                <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-violet-50 rounded-lg border border-violet-200 animate-popup-fade-in">
                  <p className="text-xs text-gray-500 mb-1">Selected Date</p>
                  <p className="font-medium text-gray-900 text-sm sm:text-base">
                    {selectedDate.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-100 py-3 sm:py-4 text-center flex-shrink-0">
          <p className="text-xs text-gray-400">
            Powered by <span className="font-semibold text-gray-600">coldBirds</span>
          </p>
        </footer>
      </div>
    </div>
  );
}
