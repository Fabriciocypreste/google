import { getContent } from "@/lib/data";
import { ContentGrid } from "@/components/content/content-grid";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Series',
  description: 'Browse all available series on StreamView.',
};

export default function SeriesPage() {
    const series = getContent().filter(item => item.type === 'series');

    return (
        <div className="container py-8">
            <h1 className="text-3xl font-bold mb-6 font-headline tracking-tight">TV Series</h1>
            <ContentGrid content={series} />
        </div>
    );
}
