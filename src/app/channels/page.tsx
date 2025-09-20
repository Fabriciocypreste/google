import { getContent } from "@/lib/data";
import { ContentGrid } from "@/components/content/content-grid";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Canais',
  description: 'Browse all available channels on StreamView.',
};

export default function ChannelsPage() {
    const channels = getContent().filter(item => item.type === 'channel');

    return (
        <div className="container py-8">
            <h1 className="text-3xl font-bold mb-6 font-headline tracking-tight">Canais</h1>
            <ContentGrid content={channels} />
        </div>
    );
}
