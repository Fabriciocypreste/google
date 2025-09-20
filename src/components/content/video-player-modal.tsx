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
import { VideoPlayer } from './video-player';
import type { Content } from '@/lib/types';
import { useState } from 'react';

interface VideoPlayerModalProps {
  content: Content;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  children?: React.ReactNode;
}

export function VideoPlayerModal({ content, isOpen: controlledIsOpen, onOpenChange: setControlledIsOpen, children }: VideoPlayerModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isOpen = controlledIsOpen ?? internalIsOpen;
  const setIsOpen = setControlledIsOpen ?? setInternalIsOpen;

  const trigger = children || (
    <Button size="lg">
      <PlayCircle className="mr-2 h-5 w-5" />
      Play
    </Button>
  );

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {!children && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle>{content.title}</DialogTitle>
        </DialogHeader>
        <div className="flex-1 grid md:grid-cols-3 overflow-hidden">
          <div className="md:col-span-2 bg-black flex items-center justify-center h-full">
            <div className="w-full aspect-video bg-black">
              {isOpen && content.streamUrl && (
                <VideoPlayer src={content.streamUrl} />
              )}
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
