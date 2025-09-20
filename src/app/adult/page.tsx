import { getContent } from "@/lib/data";
import { ContentGrid } from "@/components/content/content-grid";
import type { Metadata } from 'next';
import { AdultPinModal } from "@/components/content/adult-pin-modal";

export const metadata: Metadata = {
  title: 'Adult Content',
  description: 'Browse adult content on StreamView. Access restricted.',
};

export default function AdultPage() {
    const movies = getContent().filter(item => item.genres.includes('Adult'));

    return (
        <AdultPinModal>
            <div className="container py-8">
                <h1 className="text-3xl font-bold mb-6 font-headline tracking-tight">Adult Content</h1>
                <ContentGrid content={movies} />
            </div>
        </AdultPinModal>
    );
}