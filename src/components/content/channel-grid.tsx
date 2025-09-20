"use client";

import type { M3uParserOutput } from "@/ai/flows/m3u-parser";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlayCircle } from "lucide-react";

interface ChannelGridProps {
    channels: M3uParserOutput["channels"];
}

// Extrai o nome do grupo da primeira entrada para usar como título
const getGroupName = (channels: M3uParserOutput["channels"]) => {
    if (channels && channels.length > 0 && channels[0].group) {
        return channels[0].group;
    }
    return "Canais";
};


export function ChannelGrid({ channels }: ChannelGridProps) {
    if (!channels || channels.length === 0) {
        return (
            <div className="text-center py-16 text-muted-foreground">
                <p className="text-lg">Nenhum canal encontrado.</p>
                <p className="text-sm">A lista pode estar vazia ou em um formato incorreto.</p>
            </div>
        );
    }
    
    // Agrupa os canais por categoria
    const groupedChannels = channels.reduce((acc, channel) => {
        const group = channel.group || "Outros";
        if (!acc[group]) {
            acc[group] = [];
        }
        acc[group].push(channel);
        return acc;
    }, {} as Record<string, M3uParserOutput["channels"]>);


    return (
        <div className="space-y-12">
            {Object.entries(groupedChannels).map(([group, channels]) => (
                 <section key={group}>
                    <h2 className="text-2xl font-bold mb-4 font-headline tracking-tight">{group}</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4 md:gap-6">
                        {channels.map((channel, index) => (
                            <Card key={index} className="group relative overflow-hidden rounded-lg shadow-lg border-none bg-zinc-800 hover:scale-105 transition-transform duration-300">
                                <CardContent className="p-0 aspect-[2/3]">
                                     <Image
                                        src={channel.logo || 'https://picsum.photos/seed/placeholder/400/600'}
                                        alt={channel.name}
                                        fill
                                        className="object-cover"
                                        unoptimized // Essencial para logos externas
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <PlayCircle className="h-16 w-16 text-white/80" />
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                                        <p className="font-bold text-white text-sm truncate">{channel.name}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
