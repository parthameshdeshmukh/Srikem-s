"use client";

import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Send,
  Upload,
  X,
} from "lucide-react";
import { companyInfo } from "@/data/company";
import { careerDepartments } from "@/data/knowledge";

const experienceOptions = [
  "Fresher (0–1 years)",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "10+ years",
];

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function CareerApplicationForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [experience, setExperience] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);

  const [isDragging, setIsDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const validateAndSetFile = (file: File | undefined) => {
    if (!file) return;
    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError("Please upload your resume as a PDF file (.pdf).");
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError("Resume file size must be 5 MB or smaller.");
      return;
    }

    setError(null);
    setResumeFile(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(e.target.files?.[0]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndSetFile(e.dataTransfer.files?.[0]);
  };

  const clearFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      setError("Please attach your resume in PDF format before submitting.");
      return;
    }
    if (!consent) {
      setError("Please confirm consent to process your application data.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("position", position);
      formData.append("experience", experience);
      formData.append("consent", String(consent));
      formData.append("resume", resumeFile);

      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(data.error || "Failed to submit application. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setPosition("");
    setExperience("");
    clearFile();
    setConsent(false);
    setError(null);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white border border-border-hairline p-8 lg:p-12 space-y-6 shadow-[0_20px_60px_rgba(6,22,38,0.05)]">
        <div className="flex items-start gap-3 text-srikem-blue">
          <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-2xl font-semibold text-srikem-navy">
              Application Submitted
            </h3>
            <p className="mt-1 text-sm text-muted leading-relaxed">
              Thank you, <strong className="text-ink">{fullName}</strong>. Your
              application and PDF resume for{" "}
              <strong className="text-ink">{position}</strong> ({experience})
              have been sent directly to our recruitment team. Shortlisted
              candidates will be contacted via{" "}
              <strong className="text-ink">{email}</strong> or{" "}
              <strong className="text-ink">{phone}</strong>.
            </p>
          </div>
        </div>

        {resumeFile && (
          <div className="flex items-center gap-3 rounded-2xl bg-canvas border border-border-hairline px-4 py-3 text-xs">
            <FileText className="w-4 h-4 text-srikem-blue shrink-0" />
            <span className="font-medium text-ink truncate">
              {resumeFile.name}
            </span>
            <span className="text-muted ml-auto shrink-0 tabular-nums">
              {formatFileSize(resumeFile.size)}
            </span>
          </div>
        )}

        <div className="pt-1">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-srikem-blue hover:text-srikem-navy cursor-pointer"
          >
            Submit another application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-border-hairline p-8 lg:p-12 space-y-7 shadow-[0_20px_60px_rgba(6,22,38,0.05)]"
    >
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-blue">
          Candidate Application
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-srikem-navy">
          Upload Your Resume
        </h2>
        <p className="text-sm text-muted leading-relaxed">
          Share your details and PDF resume directly with our recruitment team
          across manufacturing, R&amp;D, quality, and corporate functions.
        </p>
      </div>

      {/* Quick-pick Department / Role Suggestions */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          Quick Select Department
        </p>
        <div className="flex flex-wrap gap-2">
          {careerDepartments.map((dept) => {
            const active = position === dept.title;
            return (
              <button
                key={dept.title}
                type="button"
                onClick={() => setPosition(dept.title)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  active
                    ? "bg-srikem-navy text-white border-srikem-navy"
                    : "bg-canvas text-ink border-border-hairline hover:border-srikem-blue"
                }`}
              >
                {dept.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="career-full-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Full Name *
          </label>
          <input
            id="career-full-name"
            name="fullName"
            required
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="career-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Email Address *
          </label>
          <input
            id="career-email"
            name="email"
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="career-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Phone Number *
          </label>
          <input
            id="career-phone"
            name="phone"
            required
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="career-experience"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Years of Experience *
          </label>
          <select
            id="career-experience"
            name="experience"
            required
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          >
            <option value="" disabled>
              Select experience level
            </option>
            {experienceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="career-position"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Position Applying For *
          </label>
          <input
            id="career-position"
            name="position"
            required
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="e.g. QC Analytical Chemist, Production Officer, R&D Executive"
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          />
        </div>

        {/* Resume PDF Upload */}
        <div className="sm:col-span-2">
          <label
            htmlFor="career-resume"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Resume Upload (PDF) *
          </label>

          {resumeFile ? (
            <div className="flex items-center justify-between gap-4 rounded-xl bg-srikem-blue-soft/60 border border-srikem-blue/30 px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-srikem-blue shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-srikem-navy truncate">
                    {resumeFile.name}
                  </p>
                  <p className="text-xs text-muted tabular-nums">
                    PDF · {formatFileSize(resumeFile.size)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={clearFile}
                className="p-1.5 rounded-lg text-muted hover:text-srikem-navy hover:bg-white transition-colors cursor-pointer"
                aria-label="Remove uploaded resume"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={`rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors cursor-pointer ${
                isDragging
                  ? "border-srikem-blue bg-srikem-blue-soft/50"
                  : "border-border-hairline bg-canvas hover:border-srikem-blue"
              }`}
            >
              <Upload className="w-6 h-6 text-srikem-blue mx-auto mb-2.5" />
              <p className="text-sm font-semibold text-srikem-navy">
                Click to upload or drag &amp; drop your PDF
              </p>
              <p className="text-xs text-muted mt-1">
                PDF format only · Maximum file size 5 MB
              </p>
            </div>
          )}

          <input
            ref={fileInputRef}
            id="career-resume"
            name="resume"
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="sr-only"
          />
        </div>
      </div>

      {/* Consent Checkbox */}
      <label className="flex items-start gap-3 cursor-pointer select-none">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border-hairline text-srikem-blue focus:ring-srikem-blue cursor-pointer shrink-0"
        />
        <span className="text-xs text-muted leading-relaxed">
          I consent to {companyInfo.name} collecting and processing my personal
          and application data (including my uploaded resume) for recruitment
          and candidate evaluation purposes. *
        </span>
      </label>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center gap-2.5 rounded-full bg-srikem-blue text-white px-8 py-4 text-sm font-semibold hover:bg-srikem-navy transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting Application...</span>
            </>
          ) : (
            <>
              <span>Submit Application</span>
              <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
