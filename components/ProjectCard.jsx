"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, CodeIcon, ExternalLinkIcon } from "lucide-react";
import { getStatusBadgeColor } from "@/assets/constants/projects";
import { cn } from "@/lib/utils"; // Assuming you have cn utility

export default function ProjectCard({ project, className }) {
  if (!project) return null;

  return (
    <Card
      className={cn(
        "hover:shadow-lg transition-all h-full flex flex-col group",
        className
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-xl line-clamp-1">
            {project.name || "Untitled Project"}
          </CardTitle>
          {project.status && (
            <Badge
              variant="outline"
              className={cn("shrink-0", getStatusBadgeColor(project.status))}
            >
              {(project.status || "").replace(/-/g, " ")}
            </Badge>
          )}
        </div>
        {project.client && (
          <p className="text-sm text-muted-foreground line-clamp-1">
            Client: {project.client}
          </p>
        )}
      </CardHeader>

      <CardContent className="flex-grow space-y-4">
        {project.image && (
          <div className="relative aspect-video w-full rounded-md overflow-hidden border">
            <Image
              src={project.image}
              alt={project.name || "Project image"}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority={false}
            />
          </div>
        )}

        {project.description && (
          <p className="text-muted-foreground line-clamp-3 text-sm">
            {project.description}
          </p>
        )}

        {project.delivery?.estimatedTime && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarIcon className="h-4 w-4 flex-shrink-0" />
            <span>Est. delivery: {project.delivery.estimatedTime}</span>
          </div>
        )}

        {project.techStack?.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="flex items-center text-xs"
                >
                  <CodeIcon className="h-3 w-3 mr-1" /> {tech}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between gap-2 pt-4">
        {project.liveLink && (
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLinkIcon className="h-4 w-4 mr-2" /> Demo
            </a>
          </Button>
        )}
        <Button variant="default" size="sm" className="flex-1">
          Details
        </Button>
      </CardFooter>
    </Card>
  );
}
