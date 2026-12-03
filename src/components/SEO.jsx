import { Helmet } from "react-helmet-async";
import { site } from "../data/siteConfig";

export default function SEO({ title, description }) {
  const fullTitle = title ? `${title} | ${site.shortName}` : `${site.name} | ${site.tagline}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
    </Helmet>
  );
}