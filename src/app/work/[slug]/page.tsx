import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { projects } from "@/data/site";
import CaseStudy from "@/components/CaseStudy";
import Footer from "@/components/sections/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} — ${p.kicker}`,
    description: p.summary,
    openGraph: { title: `${p.title} — ${p.kicker}`, description: p.summary },
  };
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const next = projects[(index + 1) % projects.length];
  return <CaseStudy project={projects[index]} index={index} next={next} />;
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <Suspense fallback={<div className="min-h-[100svh]" />}>
        <ProjectContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}
