import { getRecommendations } from '@/app/actions';
import type { Content } from '@/lib/types';
import { ContentCarousel } from '@/components/content/content-carousel';

interface RecommendationsProps {
  currentContent: Content;
  allContent: Content[];
}

export async function Recommendations({ currentContent, allContent }: RecommendationsProps) {
  // Simulate user's viewing history
  const viewingHistory = ["Cosmic Odyssey", "The Silent Thief"];
  const contentCatalog = allContent.map(c => c.title);

  const { data, error } = await getRecommendations({
    viewingHistory,
    genrePreferences: currentContent.genres,
    contentCatalog,
  });

  if (error || !data || data.recommendations.length === 0) {
    return null;
  }

  const recommendedContent = data.recommendations
    .map(title => allContent.find(c => c.title === title))
    .filter((c): c is Content => c !== undefined && c.id !== currentContent.id);

  if (recommendedContent.length === 0) {
    return null;
  }

  return (
    <ContentCarousel title="Recommended For You" content={recommendedContent} />
  );
}
