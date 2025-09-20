"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { M3uParserOutput } from "@/ai/flows/m3u-parser";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Image from "next/image";
import { M3uUploader } from "@/components/content/m3u-uploader";

export default function ContentAdminPage() {
  const [parsedChannels, setParsedChannels] = useState<M3uParserOutput | null>(null);

  return (
    <div className="container py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight mb-8">
        Gerenciamento de Conteúdo
      </h1>
      <div className="grid gap-8">
        <M3uUploader 
            onProcess={setParsedChannels}
            title="Importar Lista IPTV"
            description="Carregue ou cole o conteúdo de uma lista M3U para importar os canais para a plataforma."
        />

        {parsedChannels && parsedChannels.channels.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Conteúdo Encontrado</CardTitle>
              <CardDescription>
                Revise os canais encontrados antes de salvá-los na plataforma.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="max-h-[500px] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Logo</TableHead>
                      <TableHead>Nome</TableHead>
                      <TableHead>Grupo</TableHead>
                      <TableHead className="w-[100px] text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {parsedChannels.channels.map((channel, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          {channel.logo && (
                            <Image
                              src={channel.logo}
                              alt={channel.name}
                              width={40}
                              height={40}
                              className="rounded-sm object-contain bg-muted"
                              unoptimized // Logos de IPTV podem não seguir padrão de otimização
                            />
                          )}
                        </TableCell>
                        <TableCell className="font-medium">{channel.name}</TableCell>
                        <TableCell className="text-muted-foreground">{channel.group}</TableCell>
                        <TableCell className="text-right">
                            <Button variant="ghost" size="sm">Editar</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
                 <div className="flex justify-end mt-4">
                    <Button>Salvar {parsedChannels.channels.length} Itens</Button>
                </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
