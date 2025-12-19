import { ExternalLink, Star } from "lucide-react";
import { Badge } from "./ui/badge";
import type { Project } from "./ProjectCard";

interface FeaturedProjectProps {
  project: Project;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100 hover:shadow-2xl transition-all duration-300">
      <div className="flex items-start gap-6">
        <div className="w-20 h-20 rounded-2xl bg-white shadow-md flex items-center justify-center flex-shrink-0">
          <span className="text-4xl">{project.logo}</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <Badge className="bg-[#3B82F6] text-white hover:bg-[#2563EB]">
              <Star className="w-3 h-3 mr-1 fill-current" />
              Featured
            </Badge>
            <Badge variant="secondary" className="bg-white text-[#3B82F6]">
              {project.category}
            </Badge>
          </div>
          <h3 className="text-2xl text-[#0F172A] mb-3">{project.name}</h3>
          <p className="text-gray-700 mb-6 max-w-2xl">
            {project.description}
          </p>
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#3B82F6] text-white rounded-xl hover:bg-[#2563EB] transition-colors shadow-md"
          >
            <span>Visit Website</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
