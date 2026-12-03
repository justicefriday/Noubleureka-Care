import { Link } from "react-router-dom";
import { site } from "../data/siteConfig";

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <svg width="36" height="36" viewBox="0 0 34 34" aria-hidden="true">
        <path d="M17 3 30 14v15H4V14z" className="fill-accent" />
        <path
          d="M13 28c-5-3.6-7.6-6-7.6-9a4.4 4.4 0 0 1 7.6-3 4.4 4.4 0 0 1 7.6 3c0 3-2.6 5.4-7.6 9z"
          className="fill-primary"
        />
      </svg>
      <span className={`font-heading font-bold leading-tight ${light ? "text-white" : "text-navy"}`}>
        {site.shortName}
        <small className={`block text-[11px] font-medium uppercase tracking-wider font-body ${light ? "text-white/70" : "text-slate"}`}>
          Care Matters Corp.
        </small>
      </span>
    </Link>
  );
}