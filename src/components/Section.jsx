export default function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "canvas", // "canvas" | "white" | "mist"
  children,
}) {
  const tones = {
    canvas: "bg-canvas",
    white: "bg-white border-y border-line",
    mist: "bg-mist",
  };

  return (
    <section id={id} className={`py-16 md:py-24 ${tones[tone]}`}>
      <div className="mx-auto max-w-6xl px-5">
        {(eyebrow || title || intro) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-heading text-3xl font-bold text-navy md:text-4xl">
                {title}
              </h2>
            )}
            {intro && <p className="mt-3 text-lg text-slate">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}