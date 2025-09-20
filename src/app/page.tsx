import { HeroSection } from '@/components/content/hero-section';
import { ContentCarousel } from '@/components/content/content-carousel';
import { getContent, getTrending, getGenres } from '@/lib/data';

export default function Home() {
  const allContent = getContent();
  const featuredContent = allContent.find(c => c.id === '15') || allContent[0];
  const trendingContent = getTrending(10);
  const genres = getGenres();

  return (
    <div className="flex flex-col">
      <HeroSection content={featuredContent} />
      <div className="container py-8 md:py-12 space-y-8 md:space-y-12">
        <ContentCarousel title="Trending Now" content={trendingContent} />
        {genres.slice(0, 4).map((genre) => (
          <ContentCarousel
            key={genre}
            title={genre}
            content={allContent.filter((c) => c.genres.includes(genre))}
          />
        ))}
      </div>
    </div>
  );
}
