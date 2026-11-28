import { ArrowUpRight, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SplitReveal } from "@/components/site/SplitReveal";
import { profile } from "@/data/portfolio";

export function Resume() {
  return (
    <section id="resume" className="relative border-t border-border py-24 sm:py-32" aria-labelledby="resume-title">
      <div className="container-cinema grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-8">(06) — Resume</p>
          <SplitReveal
            id="resume-title"
            as="h2"
            text="My professional resume."
            accent={["resume"]}
            className="display-lg uppercase"
          />
        </div>

        <div className="flex flex-col items-start lg:col-span-5 lg:col-start-8">
          <p className="eyebrow mb-6">PDF · Dil Shad</p>
          <Button asChild variant="cinema" size="xl">
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
              <FileText aria-hidden /> View Resume <ArrowUpRight aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}