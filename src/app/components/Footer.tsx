import { ExternalLink, Github } from "lucide-react";

export function Footer() {
  const links = [
    { name: "Official Website", url: "https://injective.com" },
    { name: "Documentation", url: "https://docs.injective.network" },
    { name: "GitHub", url: "https://github.com/InjectiveLabs" }
  ];

  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="text-[#1E3A8A]">
              Injective Ecosystem Explorer
            </div>
            <p className="text-gray-600">
              Discover and explore the innovative projects built on the Injective blockchain ecosystem.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-[#0F172A]">Quick Links</h4>
            <div className="space-y-2">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-600 hover:text-[#3B82F6] transition-colors"
                >
                  <span>{link.name}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="text-[#0F172A]">About This Project</h4>
            <p className="text-gray-600">
              Built for Ninja Break Hackathon to showcase the vibrant Injective ecosystem.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-[#3B82F6] transition-colors"
            >
              <Github className="w-5 h-5" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-gray-500">
          <p>© 2025 Injective Ecosystem Explorer. Built with ❤️ for the community.</p>
        </div>
      </div>
    </footer>
  );
}
