import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import type { Content } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ContentCardProps {
  content: Content;
  className?: string;
}

export function ContentCard({ content, className }: ContentCardProps) {
  return (
    <Link href={`/watch/${content.id}`} className={cn('block group relative', className)}>
      <div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden bg-muted">
        <Image
          src={content.posterUrl}
          alt={content.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          data-ai-hint="movie poster"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Play className="h-12 w-12 text-white/80 fill-white/80 transform scale-75 group-hover:scale-100 transition-transform duration-300" />
        </div>
        <div className="absolute top-2 right-2">
            <Badge className="bg-primary/90 backdrop-blur-sm">{content.rating.toFixed(1)}</Badge>
        </div>
      </div>
      <div className="mt-2">
        <h3 className="font-semibold text-sm truncate text-foreground">{content.title}</h3>
        <p className="text-xs text-muted-foreground">{content.releaseYear}</p>
      </div>
    </Link>
  );
}
