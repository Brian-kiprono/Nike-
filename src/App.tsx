import React, { Component, type ReactNode, useState } from 'react';
import type {
  Department,
  ProductItem,
  SneakerSilhouette,
} from './data/catalog';
import { AthletesSection } from './components/AthletesSection';
import { BrandTimeline } from './components/BrandTimeline';
import { CampaignSection } from './components/CampaignSection';
import { CollectionsSection } from './components/CollectionsSection';
import { ConfiguratorStudio } from './components/ConfiguratorStudio';
import { Footer } from './components/Footer';
import { HeroStage } from './components/HeroStage';
import { IconicStories } from './components/IconicStories';
import { InnovationLab } from './components/InnovationLab';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { SearchModal } from './components/SearchModal';
import { Showroom } from './components/Showroom';

interface ErrorBoundaryState {
  hasError: boolean;
}

class SectionErrorBoundary extends Component<
  { children: ReactNode; fallbackLabel?: string },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="py-16 px-6 text-center bg-zinc-950 border-t border-white/10 text-zinc-400">
          <p className="font-display text-2xl text-white">
            {this.props.fallbackLabel ?? 'Section Unavailable'}
          </p>
          <p className="text-xs mt-2">
            Reload the page to reinitialize this 3D studio module.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeDepartment, setActiveDepartment] = useState<Department | 'All'>(
    'All'
  );
  const [activeSportFilter, setActiveSportFilter] = useState<string | 'All'>(
    'All'
  );
  const [configSilhouette, setConfigSilhouette] =
    useState<SneakerSilhouette>('jordan1');
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(
    null
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);

  const navigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenConfigurator = (silhouette: SneakerSilhouette) => {
    setConfigSilhouette(silhouette);
    navigateSection('configurator');
  };

  const handleSelectSportCollection = (sport: string) => {
    setActiveDepartment('All');
    setActiveSportFilter(sport);
    navigateSection('showroom');
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 flex flex-col">
      <Navbar
        onNavigateSection={navigateSection}
        onSelectDepartment={(dept) => setActiveDepartment(dept)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenLegal={() => setLegalOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <SectionErrorBoundary fallbackLabel="3D Hero Studio">
          <HeroStage
            onExploreShowroom={() => navigateSection('showroom')}
            onOpenConfigurator={handleOpenConfigurator}
          />
        </SectionErrorBoundary>

        <SectionErrorBoundary fallbackLabel="Product Showroom">
          <Showroom
            activeDepartment={activeDepartment}
            onDepartmentChange={setActiveDepartment}
            activeSportFilter={activeSportFilter}
            onSportFilterChange={setActiveSportFilter}
            onInspectProduct={(p) => setInspectedProduct(p)}
            onOpenConfigurator={handleOpenConfigurator}
          />
        </SectionErrorBoundary>

        <SectionErrorBoundary fallbackLabel="3D Sneaker Configurator">
          <ConfiguratorStudio initialSilhouette={configSilhouette} />
        </SectionErrorBoundary>

        <CollectionsSection
          onSelectSport={handleSelectSportCollection}
          onInspectSilhouette={handleOpenConfigurator}
        />

        <IconicStories onInspectSilhouette={handleOpenConfigurator} />

        <SectionErrorBoundary fallbackLabel="3D Innovation Laboratory">
          <InnovationLab />
        </SectionErrorBoundary>

        <BrandTimeline />

        <AthletesSection onInspectSilhouette={handleOpenConfigurator} />

        <CampaignSection />
      </main>

      <Footer
        onNavigateSection={navigateSection}
        onSelectDepartment={(dept) => setActiveDepartment(dept)}
        onOpenLegal={() => setLegalOpen(true)}
      />

      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onSelectProduct={(p) => setInspectedProduct(p)}
        onOpenConfigurator={handleOpenConfigurator}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onInspectProduct={(p) => setInspectedProduct(p)}
        onInspectSilhouette={handleOpenConfigurator}
        onJumpSection={navigateSection}
      />

      <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} />
    </div>
  );
}
