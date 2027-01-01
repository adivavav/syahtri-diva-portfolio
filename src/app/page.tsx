import PortfolioApp from "@/components/PortfolioApp";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  return <PortfolioApp data={portfolioData} />;
}
