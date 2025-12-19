import { ExternalLink, Info } from "lucide-react";
import { Badge } from "./ui/badge";

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  website: string;
  isFeatured?: boolean;
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">{project.logo}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[#0F172A] mb-2">{project.name}</h3>
          <Badge variant="secondary" className="bg-blue-50 text-[#3B82F6] hover:bg-blue-50">
            {project.category}
          </Badge>
        </div>
      </div>
      <p className="text-gray-600 mb-6 line-clamp-2">
        {project.description}
      </p>
      <div className="flex items-center gap-3">
        <a
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors"
        >
          <span>Visit Website</span>
          <ExternalLink className="w-4 h-4" />
        </a>
        <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
          <Info className="w-4 h-4 text-gray-600" />
        </button>
      </div>
    </div>
  );
}
