import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { OutcomesAndEcosystem } from "./components/OutcomesAndEcosystem";
import { JourneyAndSolutions } from "./components/JourneyAndSolutions";
import { ProductsSection } from "./components/ProductsSection";
import { TestimonialsAndShoutouts } from "./components/TestimonialsAndShoutouts";
import { FooterSection, IndustriesAndFooter } from "./components/IndustriesAndFooter";
import { SectorLandingPage } from "./components/SectorLandingPage";
import { SolutionLandingPage } from "./components/SolutionLandingPage";
import { SolutionsHubPage } from "./components/SolutionsHubPage";
import { NuveproChatbot } from "./components/NuveproChatbot";
import { AppearanceSwitch } from "./components/AppearanceSwitch";
import { ContactPage } from "./components/ContactPage";
import { EDTECH_PAGE_CONFIG, ITS_PAGE_CONFIG } from "./data/sectorPagesData";
import { SOLUTION_PAGES } from "./data/solutionPagesData";
import { useNuveproRoute, type SolutionPageKey } from "./lib/router";

function isSolutionPage(page: string): page is SolutionPageKey {
  return page.startsWith("solution-");
}

export function App() {
  const { page } = useNuveproRoute();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar activePage={page} />
      {page === "solutions" ? (
        <SolutionsHubPage />
      ) : page === "contact" ? (
        <ContactPage />
      ) : page === "edtech" ? (
        <SectorLandingPage config={EDTECH_PAGE_CONFIG} />
      ) : page === "its" ? (
        <SectorLandingPage config={ITS_PAGE_CONFIG} />
      ) : isSolutionPage(page) ? (
        <SolutionLandingPage config={SOLUTION_PAGES[page]} />
      ) : (
        <main id="main-content">
          <HeroSection />
          <OutcomesAndEcosystem />
          <JourneyAndSolutions />
          <ProductsSection />
          <TestimonialsAndShoutouts />
          <IndustriesAndFooter />
        </main>
      )}
      <FooterSection />
      <AppearanceSwitch />
      <NuveproChatbot />
    </div>
  );
}

export default App;
