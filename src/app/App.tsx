import { useState, useMemo } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SearchBar } from "./components/SearchBar";
import { CategoryFilter } from "./components/CategoryFilter";
import { ProjectCard, type Project } from "./components/ProjectCard";
import { FeaturedProject } from "./components/FeaturedProject";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";

// Mock project data
const projects: Project[] = [
  {
    id: "1",
    name: "Helix",
    category: "DeFi",
    description: "The premier decentralized derivatives exchange on Injective, offering advanced trading features and deep liquidity.",
    logo: "🔷",
    website: "https://helixapp.com",
    isFeatured: true
  },
  {
    id: "2",
    name: "Hydro Protocol",
    category: "DeFi",
    description: "Liquid staking protocol that enables users to stake INJ while maintaining liquidity through derivative tokens.",
    logo: "💧",
    website: "https://hydro.injective.com",
    isFeatured: true
  },
  {
    id: "3",
    name: "Mito Finance",
    category: "DeFi",
    description: "Automated market maker and liquidity protocol providing seamless token swaps and yield farming opportunities.",
    logo: "🧬",
    website: "https://mito.fi",
    isFeatured: true
  },
  {
    id: "4",
    name: "Talis Protocol",
    category: "NFT",
    description: "The leading NFT marketplace on Injective, supporting trading, auctions, and collection management.",
    logo: "🎨",
    website: "https://talis.art"
  },
  {
    id: "5",
    name: "DojoSwap",
    category: "DeFi",
    description: "Community-driven DEX offering low-fee token swaps with innovative liquidity mining rewards.",
    logo: "🥋",
    website: "https://dojoswap.com"
  },
  {
    id: "6",
    name: "Frontrunner",
    category: "Gaming",
    description: "Decentralized sports prediction market where users can bet on real-world sporting events.",
    logo: "🏃",
    website: "https://frontrunner.com"
  },
  {
    id: "7",
    name: "Astroport",
    category: "DeFi",
    description: "Advanced AMM protocol providing efficient token swaps and concentrated liquidity pools.",
    logo: "🚀",
    website: "https://astroport.fi"
  },
  {
    id: "8",
    name: "INJ Explorers",
    category: "Tools",
    description: "Comprehensive blockchain explorer for tracking transactions, addresses, and smart contracts on Injective.",
    logo: "🔍",
    website: "https://explorer.injective.network"
  },
  {
    id: "9",
    name: "White Whale",
    category: "DeFi",
    description: "Interchain liquidity protocol enabling efficient arbitrage and flash loan mechanisms across chains.",
    logo: "🐋",
    website: "https://whitewhale.money"
  },
  {
    id: "10",
    name: "Burnt Finance",
    category: "NFT",
    description: "NFT infrastructure and launchpad for creators and collectors to mint, trade, and manage digital assets.",
    logo: "🔥",
    website: "https://burnt.com"
  },
  {
    id: "11",
    name: "Neptune Finance",
    category: "DeFi",
    description: "Lending and borrowing protocol with over-collateralized loans and competitive interest rates.",
    logo: "🔱",
    website: "https://neptune.finance"
  },
  {
    id: "12",
    name: "Injective Bridge",
    category: "Infrastructure",
    description: "Official cross-chain bridge enabling seamless asset transfers between Injective and other blockchains.",
    logo: "🌉",
    website: "https://bridge.injective.network"
  },
  {
    id: "13",
    name: "Ninja Wallet",
    category: "Tools",
    description: "Secure, user-friendly wallet for managing INJ and interacting with Injective dApps.",
    logo: "🥷",
    website: "https://ninjawallet.io"
  },
  {
    id: "14",
    name: "Cosmos DEX",
    category: "DeFi",
    description: "Interchain DEX connecting Injective with the broader Cosmos ecosystem for seamless trading.",
    logo: "⚛️",
    website: "https://cosmosdex.com"
  },
  {
    id: "15",
    name: "StarLaunch",
    category: "Infrastructure",
    description: "IDO launchpad helping new projects raise funds and distribute tokens to the Injective community.",
    logo: "⭐",
    website: "https://starlaunch.io"
  }
];

const categories = ["All", "DeFi", "NFT", "Gaming", "Infrastructure", "Tools"];

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const featuredProjects = projects.filter((p) => p.isFeatured);
  const regularProjects = filteredProjects.filter((p) => !p.isFeatured);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Navbar />
      <Hero />
      
      {/* Search and Filter Section */}
      <section id="projects" className="py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>

      {/* Featured Projects */}
      {activeCategory === "All" && searchQuery === "" && (
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl text-[#0F172A]">Featured Projects</h2>
              <p className="text-gray-600">Discover the leading applications on Injective</p>
            </div>
            <div className="space-y-6">
              {featuredProjects.map((project) => (
                <FeaturedProject key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Project Grid */}
      <section id="ecosystem" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {regularProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500">No projects found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      <AboutSection />
      <Footer />
    </div>
  );
}
