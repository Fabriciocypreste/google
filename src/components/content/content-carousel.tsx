import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { Content } from '@/lib/types';
import { ContentCard } from './content-card';

interface ContentCarouselProps {
  title: string;
  content: Content[];
}

export function ContentCarousel({ title, content }: ContentCarouselProps) {
    if (!content || content.length === 0) {
        return null;
    }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 font-headline tracking-tight">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {content.map((item) => (
            <CarouselItem key={item.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-4">
              <ContentCard content={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <CarouselNext className="absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </Carousel>
    </section>
  );
}
