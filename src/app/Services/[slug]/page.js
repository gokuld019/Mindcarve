import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { SERVICES_DATA, SERVICE_SLUGS } from "@/data/servicesData";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = SERVICES_DATA[slug];
  return data ? data.meta : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const data = SERVICES_DATA[slug];
  if (!data) notFound();
  return <ServicePage data={data} />;
}