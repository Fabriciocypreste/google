"use client";

import { useState, useTransition, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ListPlus, Loader2, Upload } from "lucide-react";
import { processM3u } from "@/app/actions";
import type { M3uParserOutput } from "@/ai/flows/m3u-parser";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "../ui/input";

interface M3uUploaderProps {
    onProcess: (channels: M3uParserOutput | null) => void;
    title: string;
    description: string;
}

export function M3uUploader({ onProcess, title, description }: M3uUploaderProps) {
    const [m3uContent, setM3uContent] = useState("");
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleProcessContent = () => {
        if (!m3uContent.trim()) {
            toast({
                variant: "destructive",
                title: "Conteúdo Vazio",
                description: "Por favor, cole o conteúdo da lista ou carregue um arquivo.",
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
                onProcess(null);
            } else {
                toast({
                    title: "Conteúdo Processado!",
                    description: `Foram encontrados ${data?.channels.length || 0} canais.`,
                });
                onProcess(data || null);
            }
        });
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result as string;
            setM3uContent(text);
        };
        reader.readAsText(file);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <Card>
            <CardHeader>
                <div>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                         <Button onClick={handleUploadClick} variant="outline">
                            <Upload className="mr-2" />
                            Carregar Arquivo (.m3u)
                        </Button>
                        <Input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".m3u,.m3u8"
                        />
                         <p className="text-xs text-center text-muted-foreground">OU</p>
                         <Textarea
                            placeholder="Cole o conteúdo da lista aqui..."
                            className="flex-grow font-mono text-xs"
                            value={m3uContent}
                            onChange={(e) => setM3uContent(e.target.value)}
                            disabled={isPending}
                        />
                    </div>
                   <div className="p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground min-h-[150px]">
                        <h4 className="font-semibold text-foreground mb-2">Como funciona?</h4>
                        <ol className="list-decimal list-inside space-y-2">
                            <li>Clique em <strong>Carregar Arquivo</strong> para selecionar sua lista <code>.m3u</code> ou <code>.m3u8</code>.</li>
                            <li>Ou cole o conteúdo da sua lista diretamente na área de texto.</li>
                            <li>Clique em <strong>Processar Lista</strong> para a IA analisar e extrair seus canais.</li>
                        </ol>
                    </div>
                </div>

                <Button onClick={handleProcessContent} disabled={isPending} className="self-start">
                    {isPending ? (
                        <>
                            <Loader2 className="mr-2 animate-spin" />
                            Processando...
                        </>
                    ) : (
                        <>
                            <ListPlus className="mr-2" />
                            Processar Lista
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
    );
}
