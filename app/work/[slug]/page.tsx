import { cache } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { publicProjects } from "../../../lib/public-content";
import { workUrl } from "../../data/projectNotes";

import ProjectStory from "../../components/ProjectStory";
import "../../portfolio.css";

export const dynamic = "force-dynamic";
const getProjects = cache(publicProjects);
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = (await getProjects()).find((project) => project.name === slug);
  if (!p) return { title: "Project not found" };
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: workUrl(p) },
    openGraph: { title: p.title, description: p.description, url: workUrl(p) },
    twitter: { title: p.title, description: p.description },
  };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.name === slug);
  if (index < 0) notFound();
  const p = projects[index],
    next = projects[(index + 1) % projects.length];

  return (
    <main className="portfolio projectPage">
      <div className="wrap">
        <nav>
          <Link href={"/#work-" + p.id}>
            <ArrowLeft size={18} />
            All work
          </Link>
          <Link href="/" className="mark" aria-label="Khilan Patel home">
            KP<span>.</span>
          </Link>
          <Link className="pill" href="/#contact">
            Let’s talk <ArrowUpRight size={17} />
          </Link>
        </nav>
        <ProjectStory
          key={slug}
          project={p}
          next={projects.length > 1 ? next : undefined}
        />
      </div>
    </main>
  );
}
