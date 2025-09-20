import { getContent } from "@/lib/data";
import { ContentGrid } from "@/components/content/content-grid";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TV Ao Vivo',
  description: 'Assista aos melhores canais de TV ao vivo.',
};

export default function TvPage() {
    const channels = getContent().filter(item => item.type === 'channel');

    return (
        <div className="container py-8">
            <h1 className="text-3xl font-bold mb-6 font-headline tracking-tight">TV Ao Vivo</h1>
            <ContentGrid content={channels} />
        </div>
    );
}
