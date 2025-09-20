import Image from 'next/image';
import Link from 'next/link';
import { PlayCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Content } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface HeroSectionProps {
  content: Content;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <div className="relative h-[60vh] md:h-[80vh] w-full">
      <Image
        src={content.backdropUrl}
        alt={content.title}
        fill
        className="object-cover"
        priority
        data-ai-hint="movie backdrop"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/10 to-transparent" />
      
      <div className="relative container h-full flex items-end pb-12 md:pb-24">
        <div className="flex flex-col gap-4 max-w-xl text-white">
          <h1 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tighter">
            {content.title}
          </h1>
          
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="font-bold text-foreground">{content.rating}</span>
            </div>
            <span className="text-muted-foreground">{content.releaseYear}</span>
            {content.duration && <span className="text-muted-foreground">{content.duration}</span>}
            {content.seasons && <span className="text-muted-foreground">{content.seasons} Seasons</span>}
            <Badge variant="outline" className="border-accent text-accent">{content.type}</Badge>
          </div>
          
          <p className="text-muted-foreground text-sm md:text-base line-clamp-3">
            {content.description}
          </p>
          
          <div className="flex gap-4 mt-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href={`/watch/${content.id}`}>
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch Now
              </Link>
            </Button>
            <Button size="lg" variant="outline">
              More Info
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
