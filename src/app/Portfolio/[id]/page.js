import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/data/portfolioData";
import PortfolioDetail from "./PortfolioDetail";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getProject(id);
  return project
    ? { title: `${project.title} | Mind Carve`, description: project.description }
    : {};
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!getProject(id)) notFound();
  return <PortfolioDetail id={id} />;
}