"use client";

import { useState, useTransition } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ListPlus, Loader2 } from "lucide-react";
import { processM3u } from "@/app/actions";
import type { M3uParserOutput } from "@/ai/flows/m3u-parser";
import { useToast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Image from "next/image";

export default function ContentAdminPage() {
  const [m3uContent, setM3uContent] = useState("");
  const [parsedChannels, setParsedChannels] = useState<M3uParserOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleProcessContent = () => {
    if (!m3uContent.trim()) {
      toast({
        variant: "destructive",
        title: "Conteúdo Vazio",
        description: "Por favor, cole o conteúdo da lista M3U na área de texto.",
      });
      return;
    }

    startTransition(async () => {
      const { data, error } = await processM3u({ m3uContent });
      if (error) {
        toast({
          variant: "destructive",
          title: "Erro ao Processar",
          description: error,
        });
        setParsedChannels(null);
      } else {
        toast({
          title: "Conteúdo Processado!",
          description: `Foram encontrados ${data?.channels.length || 0} canais.`,
        });
        setParsedChannels(data || null);
      }
    });
  };

  return (
    <div className="container py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight mb-8">
        Gerenciamento de Conteúdo
      </h1>
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Importar Lista IPTV</CardTitle>
            <CardDescription>
              Cole o conteúdo de uma lista de reprodução M3U para importar o conteúdo para a plataforma.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Textarea
              placeholder="#EXTM3U..."
              className="min-h-[200px] font-mono text-xs"
              value={m3uContent}
              onChange={(e) => setM3uContent(e.target.value)}
              disabled={isPending}
            />
            <Button onClick={handleProcessContent} disabled={isPending} className="self-start">
              {isPending ? (
                <>
                  <Loader2 className="mr-2 animate-spin" />
                  Processando...
                </>
              ) : (
                <>
                  <ListPlus className="mr-2" />
                  Processar Conteúdo
                </>
              )}
            </Button>
          </CardContent>
        </Card>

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
