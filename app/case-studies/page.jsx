"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { caseStudies } from "@/assets/caseStudies";

export default function CaseStudiesPage() {
  return (
    <div className="px-6 md:px-12 lg:px-24 py-14 bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-black dark:to-neutral-900 space-y-12">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 dark:text-white tracking-tight">
        Case Studies
      </h1>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        {caseStudies.map((study) => (
          <Card
            key={study.id}
            className="hover:shadow-lg transition-shadow duration-300 border border-muted dark:border-neutral-700 bg-white dark:bg-neutral-900 rounded-xl"
          >
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white">
                {study.title}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Client: <span className="font-medium">{study.client}</span>
              </p>
            </CardHeader>

            <CardContent className="space-y-5">
              <img
                src={study.image}
                alt={study.title}
                className="w-full h-48 object-cover rounded-lg border border-muted"
              />

              <div className="space-y-1">
                <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                  Problem
                </h3>
                <p className="text-sm text-muted-foreground">{study.problem}</p>
              </div>

              <div className="space-y-1">
                <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                  Solution
                </h3>
                <p className="text-sm text-muted-foreground">
                  {study.solution}
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                  Result
                </h3>
                <p className="text-sm text-muted-foreground">{study.result}</p>
              </div>

              <div className="pt-2 space-y-1 text-sm text-muted-foreground">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300">
                  Key Metrics:
                </h4>
                <ul className="list-disc list-inside space-y-1">
                  {Object.entries(study.metrics).map(([key, value]) => (
                    <li key={key}>
                      <span className="capitalize font-medium">{key}:</span>{" "}
                      {value}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2 flex-wrap pt-4">
                {study.techStack.map((tech, idx) => (
                  <Badge key={idx} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
