"use client";

import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white px-7 py-9 text-center shadow-2xl">
        <button
          type="button"
          onClick={onContinue}
          aria-label="Close success message"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle className="h-10 w-10 text-emerald-600" />
        </div>
        <h2 id="success-title" className="text-2xl font-bold text-[#00418d]">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-slate-600">
          {message}
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="mt-7 rounded-lg bg-[#335f92] px-8 py-3 font-semibold text-white transition hover:bg-[#254c7b]"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
