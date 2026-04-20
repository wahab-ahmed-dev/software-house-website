"use client";

import { jobs } from "@/assets/jobs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export default function CareersPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="px-6 md:px-12 lg:px-24 py-16 space-y-20 bg-background text-foreground">
      {/* Header Section */}
      <section className="space-y-3 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">
          Join Our Team
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          We’re looking for curious, passionate, and creative people to help us
          build innovative solutions that make a difference.
        </p>
      </section>

      {/* Job Openings */}
      <section className="space-y-6">
        <h2 className="text-3xl font-semibold">Current Job Openings</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {jobs.map((job) => (
            <Card
              key={job.id}
              className="transition-shadow hover:shadow-xl border border-muted rounded-2xl"
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  {job.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {job.type} · {job.location}
                </p>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p>{job.description}</p>
                <ul className="list-disc list-inside text-muted-foreground">
                  {job.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
                <Button asChild className="w-full">
                  <a href={`mailto:${job.applyEmail}`}>Apply Now</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Company Culture */}
      <section className="space-y-4 max-w-3xl">
        <h2 className="text-3xl font-semibold">Our Culture</h2>
        <p className="text-muted-foreground leading-relaxed">
          We value remote flexibility, continuous learning, and empowering team
          members to do their best work. From weekly stand-ups to hackathons and
          fun retros, we foster a collaborative and inspiring culture.
        </p>
      </section>

      {/* Resume Form */}
      <section className="space-y-6 max-w-xl">
        <h2 className="text-3xl font-semibold">Send Us Your Resume</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input
            placeholder="Your Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Textarea
            placeholder="Tell us why you'd be a great fit..."
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <Button type="submit" className="w-full">
            Submit Application
          </Button>
        </form>
      </section>
    </div>
  );
}
