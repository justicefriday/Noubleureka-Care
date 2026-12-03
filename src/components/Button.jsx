import { Link } from "react-router-dom";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 px-6 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants = {
  primary: "border-primary bg-primary text-white hover:border-navy hover:bg-navy",
  outline: "border-primary bg-transparent text-primary hover:bg-primary hover:text-white",
  light: "border-white bg-white text-navy hover:bg-mist",
  ghost: "border-white/70 bg-transparent text-white hover:bg-white/10",
};

export default function Button({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}