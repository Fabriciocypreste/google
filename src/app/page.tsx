"use client";

import { useEffect, useState } from "react";
import { fetchM3uFromUrl } from "@/app/actions";
import { HeroSection } from '@/components/content/hero-section';
import { getContent } from '@/lib/data';
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import type { M3uParserOutput } from "@/ai/flows/m3u-parser";
import { ChannelGrid } from "@/components/content/channel-grid";

export default function Home() {
  const allContent = getContent();
  const featuredContent = allContent.find(c => c.id === '104') || allContent[0];
  const { toast } = useToast();
  
  const [parsedChannels, setParsedChannels] = useState<M3uParserOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInitialPlaylist = async () => {
      setLoading(true);
      const result = await fetchM3uFromUrl({ url: "https://rmjconcept.com/lista2.m3u" });
      
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Falha ao carregar lista",
          description: result.error,
        });
        setParsedChannels(null);
      } else if (result.data) {
        setParsedChannels(result.data);
      }
      setLoading(false);
    };

    loadInitialPlaylist();
  }, [toast]);

  return (
    <div className="flex flex-col">
      <HeroSection content={featuredContent} />
      <div className="container py-8 md:py-12 space-y-8 md:space-y-12">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : (
          parsedChannels && <ChannelGrid channels={parsedChannels.channels} />
        )}
      </div>
    </div>
  );
}
