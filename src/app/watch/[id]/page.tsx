import { getContentById, getContent } from '@/lib/data';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { Recommendations } from '@/components/ai/recommendations';
import { VideoPlayerModal } from '@/components/content/video-player-modal';
import type { Content } from '@/lib/types';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = getContentById(params.id);

  if (!content) {
    return {
      title: 'Content Not Found',
    };
  }

  return {
    title: content.title,
    description: content.description,
  };
}

export default function WatchPage({ params }: Props) {
  let content = getContentById(params.id);

  if (!content) {
    notFound();
  }

  // Create a mutable copy to modify
  const mutableContent: Content = { ...content };

  // If the stream URL is not already a proxy URL, convert it.
  if (mutableContent.streamUrl && !mutableContent.streamUrl.startsWith('/api/stream')) {
    mutableContent.streamUrl = `/api/stream?url=${encodeURIComponent(mutableContent.streamUrl)}`;
  }


  const allContent = getContent();

  return (
    <>
      <div className="relative h-[40vh] md:h-[60vh] w-full">
        <Image
          src={mutableContent.backdropUrl}
          alt={mutableContent.title}
          fill
          className="object-cover"
          data-ai-hint="movie background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="container -mt-24 md:-mt-32 relative z-10 pb-12">
        <div className="flex flex-col md:flex-row md:items-end md:gap-8">
          <div className="w-1/2 md:w-1/4 lg:w-1/5 -mb-8 md:mb-0">
             <div className="aspect-[2/3] rounded-lg overflow-hidden shadow-2xl relative">
                <Image
                  src={mutableContent.posterUrl}
                  alt={mutableContent.title}
                  fill
                  className="object-cover"
                  data-ai-hint="movie poster"
                />
            </div>
          </div>
          <div className="py-4 space-y-2">
            <h1 className="text-3xl md:text-5xl font-black font-headline tracking-tighter">{mutableContent.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{mutableContent.releaseYear}</span>
              {mutableContent.duration && <span>{mutableContent.duration}</span>}
              {mutableContent.seasons && <span>{mutableContent.seasons} Seasons</span>}
              <div className="flex items-center gap-1 text-foreground">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span>{mutableContent.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 md:ml-[calc(25%+2rem)] lg:ml-[calc(20%+2rem)] space-y-6">
          <div className="flex flex-wrap gap-2">
            {mutableContent.genres.map(genre => (
              <Badge key={genre} variant="secondary">{genre}</Badge>
            ))}
          </div>
          <p className="max-w-3xl text-muted-foreground">{mutableContent.description}</p>
          
          <VideoPlayerModal content={mutableContent} />

          <div className="pt-8">
            <Recommendations currentContent={mutableContent} allContent={allContent} />
          </div>
        </div>
      </div>
    </>
  );
}
