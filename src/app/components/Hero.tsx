import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl text-[#0F172A] leading-tight">
                Explore the Injective Ecosystem
              </h1>
              <p className="text-xl text-gray-600">
                Discover DeFi, NFT, Tools, and innovative projects built on Injective
              </p>
            </div>
            <div className="flex items-center gap-6">
              <Button 
                size="lg"
                className="bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Exploring
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <a 
                href="https://injective.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-2"
              >
                Learn about Injective
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-square">
              {/* Abstract blockchain illustration */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  {/* Central node */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#3B82F6] rounded-full shadow-lg" />
                  
                  {/* Surrounding nodes */}
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 w-10 h-10 bg-blue-400 rounded-full shadow-md" />
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 bg-blue-400 rounded-full shadow-md" />
                  <div className="absolute top-1/2 left-8 -translate-y-1/2 w-10 h-10 bg-purple-400 rounded-full shadow-md" />
                  <div className="absolute top-1/2 right-8 -translate-y-1/2 w-10 h-10 bg-purple-400 rounded-full shadow-md" />
                  
                  {/* Corner nodes */}
                  <div className="absolute top-12 left-12 w-8 h-8 bg-blue-300 rounded-full shadow" />
                  <div className="absolute top-12 right-12 w-8 h-8 bg-blue-300 rounded-full shadow" />
                  <div className="absolute bottom-12 left-12 w-8 h-8 bg-purple-300 rounded-full shadow" />
                  <div className="absolute bottom-12 right-12 w-8 h-8 bg-purple-300 rounded-full shadow" />
                  
                  {/* Connection lines */}
                  <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="#93C5FD" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="#93C5FD" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="50%" y1="50%" x2="15%" y2="50%" stroke="#C4B5FD" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="50%" y1="50%" x2="85%" y2="50%" stroke="#C4B5FD" strokeWidth="2" strokeDasharray="5,5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
