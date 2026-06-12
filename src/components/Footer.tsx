import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-base px-margin-mobile md:px-section-padding flex flex-col md:flex-row justify-between items-center bg-secondary text-on-secondary border-t-2 border-tertiary-container pb-24 md:pb-base">
      <div className="font-headline-md text-headline-md text-on-secondary mb-4 md:mb-0 font-bold">
        Pt. T.D. Kandpal
      </div>
      <div className="flex flex-col items-center md:items-end">
        <p className="font-body-md text-body-md opacity-70 mb-2">
          © 2026 Pt. T.D. Kandpal - Vedic Astrology Services
        </p>
        <div className="flex gap-4">
          <Link
            className="text-on-secondary opacity-70 hover:opacity-100 hover:text-tertiary-fixed font-label-md text-label-md transition-all"
            href="#"
          >
            Privacy Policy
          </Link>
          <Link
            className="text-on-secondary opacity-70 hover:opacity-100 hover:text-tertiary-fixed font-label-md text-label-md transition-all"
            href="#"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
