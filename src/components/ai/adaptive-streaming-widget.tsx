'use client';

import { useState, useTransition } from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { getAdaptiveQuality } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Wifi, Signal, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { AdjustVideoQualityOutput } from '@/ai/flows/adaptive-streaming';

export function AdaptiveStreamingWidget() {
  const [networkSpeed, setNetworkSpeed] = useState(50);
  const [bufferLength, setBufferLength] = useState(15);
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<AdjustVideoQualityOutput | null>(null);
  const { toast } = useToast();

  const currentQuality = '1080p';
  const videoCodec = 'H.264';

  const handleSubmit = () => {
    startTransition(async () => {
      const { data, error } = await getAdaptiveQuality({
        networkSpeed,
        bufferLength,
        currentQuality,
        videoCodec,
      });

      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error,
        });
        setResult(null);
      } else {
        setResult(data);
      }
    });
  };

  return (
    <Card className="bg-transparent border-none shadow-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Bot className="w-5 h-5 text-primary" /> AI Adaptive Streaming</CardTitle>
        <CardDescription>Simulate network conditions to see AI-powered video quality adjustments.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Label htmlFor="network-speed" className="flex items-center gap-2"><Wifi className="w-4 h-4" />Network Speed: {networkSpeed} Mbps</Label>
          <Slider
            id="network-speed"
            min={1}
            max={100}
            step={1}
            value={[networkSpeed]}
            onValueChange={(value) => setNetworkSpeed(value[0])}
            disabled={isPending}
          />
        </div>
        <div className="space-y-4">
          <Label htmlFor="buffer-length" className="flex items-center gap-2"><Signal className="w-4 h-4" />Buffer Length: {bufferLength}s</Label>
          <Slider
            id="buffer-length"
            min={1}
            max={30}
            step={1}
            value={[bufferLength]}
            onValueChange={(value) => setBufferLength(value[0])}
            disabled={isPending}
          />
        </div>

        {result && (
          <Alert className="mt-4 bg-accent/20 border-accent/50">
            <Bot className="h-4 w-4" />
            <AlertTitle>AI Suggestion: {result.suggestedQuality}</AlertTitle>
            <AlertDescription>{result.reason}</AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleSubmit} disabled={isPending} className="w-full">
          {isPending ? 'Optimizing...' : 'Optimize Quality'}
        </Button>
      </CardFooter>
    </Card>
  );
}
