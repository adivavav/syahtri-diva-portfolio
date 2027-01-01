import PortfolioApp from "@/components/PortfolioApp";
import { readPortfolioBundle } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { portfolio, caseStudies } = await readPortfolioBundle();
  return <PortfolioApp data={portfolio} caseStudies={caseStudies} />;
}
