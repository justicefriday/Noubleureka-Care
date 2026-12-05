import { Link } from "react-router-dom";
import { site } from "../data/siteConfig";

function LogoMark({ light = false, className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill={light ? "#FFFFFF" : "#0F2B4C"} />
      <path
        d="M19 47 V19 L45 47 V34"
        fill="none"
        stroke={light ? "#0F2B4C" : "#FFFFFF"}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 13 V26 M39.5 19.5 H52.5"
        fill="none"
        stroke="#14937F"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 sm:gap-3"
      aria-label={`${site.name} home`}
    >
      <LogoMark light={light} className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
      <span
        className={`font-heading text-xl font-bold leading-tight sm:text-2xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {site.shortName}
        <small
          className={`block font-body text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px] ${
            light ? "text-white/70" : "text-slate"
          }`}
        >
          Care Matters Corp.
        </small>
      </span>
    </Link>
  );
}