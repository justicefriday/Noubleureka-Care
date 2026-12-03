export default function PageHeader({ eyebrow, title, text }) {
  return (
    <section className="bg-linear-to-br from-navy to-primary text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        {eyebrow && (
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-white/70">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-heading text-3xl font-bold md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-white/85">{text}</p>}
      </div>
    </section>
  );
}