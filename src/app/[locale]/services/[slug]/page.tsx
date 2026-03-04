import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getServiceBySlug, getRelatedServices, services } from "@/data/services";
import ServiceDetailClient from "./ServiceDetailClient";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(slug);
  const t = await getTranslations("serviceItems");
  const ts = await getTranslations("services");

  const data = {
    title: t(`${slug}.title`),
    description: t(`${slug}.description`),
    benefits: t.raw(`${slug}.benefits`) as string[],
    approach: t(`${slug}.approach`),
  };

  const relatedData = related.map((r) => ({
    slug: r.slug,
    icon: r.icon,
    title: t(`${r.slug}.title`),
    shortDesc: t(`${r.slug}.shortDesc`),
  }));

  const labels = {
    overview: ts("overview"),
    benefits: ts("benefits"),
    approach: ts("approach"),
    related: ts("related"),
    learn_more: ts("learn_more"),
  };

  return (
    <ServiceDetailClient
      service={service}
      data={data}
      related={relatedData}
      labels={labels}
    />
  );
}
