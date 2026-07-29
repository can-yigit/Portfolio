import type { Metadata } from "next";
import { getProjects } from "@/lib/api";
import ProjectsPageClient from "./ProjectsPageClient";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Projects",
  description: "A curated collection of projects by Can Yigit showcasing full-stack development, UI design and Shopware e-commerce work.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Can Yigit",
    description: "A curated collection of projects by Can Yigit showcasing full-stack development, UI design and Shopware e-commerce work.",
    url: "/projects",
    type: "website",
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return <ProjectsPageClient projects={projects} />;
}
