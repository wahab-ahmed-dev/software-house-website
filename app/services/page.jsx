"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { services } from "@/assets/services.js";
import * as LucideIcons from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesPage() {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-neutral-900 dark:to-neutral-800 py-16 px-4 md:px-12 min-h-screen">
      <h1 className="text-4xl font-extrabold text-center text-blue-800 dark:text-white mb-14 tracking-tight">
        Our Services
      </h1>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = LucideIcons[service.icon] || LucideIcons["Box"];

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white dark:bg-neutral-900 border border-muted shadow-sm hover:shadow-lg transition duration-300 rounded-2xl">
                <CardHeader className="flex items-center gap-3 pb-2">
                  <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-blue-900 dark:text-white">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
