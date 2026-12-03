import SEO from "../components/SEO";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <SEO title="Page not found" />
      <p className="font-heading text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 font-heading text-3xl font-bold text-navy">We couldn’t find that page</h1>
      <p className="mt-3 text-lg text-slate">
        The page may have moved, or the link may be incorrect.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button to="/">Back to home</Button>
        <Button to="/services" variant="outline">View services</Button>
      </div>
    </section>
  );
}