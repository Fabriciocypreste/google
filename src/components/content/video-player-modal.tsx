'use client';

import { PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AdaptiveStreamingWidget } from '@/components/ai/adaptive-streaming-widget';

export function VideoPlayerModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg">
          <PlayCircle className="mr-2 h-5 w-5" />
          Play
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle>Video Player</DialogTitle>
        </DialogHeader>
        <div className="flex-1 grid md:grid-cols-3 overflow-hidden">
          <div className="md:col-span-2 bg-black flex items-center justify-center h-full">
            <div className="w-full aspect-video bg-black flex items-center justify-center text-muted-foreground">
              <p>Video playback simulation</p>
            </div>
          </div>
          <div className="md:col-span-1 h-full overflow-y-auto p-4 md:border-l">
            <AdaptiveStreamingWidget />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
