import { getContent } from "@/lib/data";
import { ContentGrid } from "@/components/content/content-grid";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Filmes',
  description: 'Navegue por todos os filmes disponíveis no StreamView.',
};

export default function MoviesPage() {
    const movies = getContent().filter(item => item.type === 'movie');

    return (
        <div className="container py-8">
            <h1 className="text-3xl font-bold mb-6 font-headline tracking-tight">Filmes</h1>
            <ContentGrid content={movies} />
        </div>
    );
}
