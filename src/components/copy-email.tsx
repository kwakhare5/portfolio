"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailProps {
  readonly email: string;
  readonly className?: string;
}

export function CopyEmail({ email, className = "" }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={email}
      data-copied={copied ? "true" : undefined}
      className={`group relative inline-flex cursor-pointer items-baseline ${className}`.trim()}
    >
      <span
        className={`inline-block transition-[opacity,filter] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          copied ? "opacity-0 blur-[4px]" : "opacity-100 blur-0"
        }`}
      >
        email
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 whitespace-nowrap text-foreground transition-[opacity,filter] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          copied ? "opacity-100 blur-0" : "opacity-0 blur-[4px]"
        }`}
      >
        copied
      </span>
      <span aria-live="polite" className="sr-only">
        {copied ? `Copied ${email}` : ""}
      </span>
    </button>
  );
}
