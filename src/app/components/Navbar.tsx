import { ExternalLink } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <div className="text-[#1E3A8A]">
            Injective Explorer
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#ecosystem" className="text-gray-600 hover:text-[#3B82F6] transition-colors">
              Ecosystem
            </a>
            <a href="#categories" className="text-gray-600 hover:text-[#3B82F6] transition-colors">
              Categories
            </a>
            <a href="#about" className="text-gray-600 hover:text-[#3B82F6] transition-colors">
              About Injective
            </a>
          </div>
        </div>
        <Button 
          className="bg-[#3B82F6] hover:bg-[#2563EB] text-white"
          asChild
        >
          <a href="https://injective.com" target="_blank" rel="noopener noreferrer">
            <span>Explore Injective</span>
            <ExternalLink className="w-4 h-4 ml-2" />
          </a>
        </Button>
      </div>
    </nav>
  );
}
