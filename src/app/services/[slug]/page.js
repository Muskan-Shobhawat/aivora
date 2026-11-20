import { notFound } from 'next/navigation';
import ServiceDetailView from '@/views/ServiceDetailView';
import { services, getService } from '@/data/services';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: `${s.tagline} ${s.short}`,
    openGraph: { title: `${s.title} | AIVORA Technologies`, description: s.short, images: [s.image] },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  if (!getService(slug)) notFound();
  return <ServiceDetailView slug={slug} />;
}
