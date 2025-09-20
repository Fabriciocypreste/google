"use client";

import { useState, useTransition, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ListPlus, Loader2, Upload, Link as LinkIcon } from "lucide-react";
import { processM3u, fetchM3uFromUrl } from "@/app/actions";
import type { M3uParserOutput } from "@/ai/flows/m3u-parser";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "../ui/label";

interface M3uUploaderProps {
    onProcess: (channels: M3uParserOutput | null) => void;
    title: string;
    description: string;
}

export function M3uUploader({ onProcess, title, description }: M3uUploaderProps) {
    const [m3uContent, setM3uContent] = useState("");
    const [m3uUrl, setM3uUrl] = useState("");
    const [dns, setDns] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [activeTab, setActiveTab] = useState("file");

    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleProcess = () => {
        startTransition(async () => {
            let result: { data?: M3uParserOutput; error?: string; } | undefined;

            if (activeTab === 'file') {
                if (!m3uContent.trim()) {
                    toast({
                        variant: "destructive",
                        title: "Conteúdo Vazio",
                        description: "Por favor, cole o conteúdo ou carregue um arquivo.",
                    });
                    return;
                }
                result = await processM3u({ m3uContent });
            } else if (activeTab === 'url') {
                if (!m3uUrl.trim()) {
                    toast({ variant: "destructive", title: "URL Vazia", description: "Por favor, insira uma URL válida." });
                    return;
                }
                result = await fetchM3uFromUrl({ url: m3uUrl });
            } else if (activeTab === 'dns') {
                 if (!dns.trim() || !username.trim() || !password.trim()) {
                    toast({ variant: "destructive", title: "Campos Incompletos", description: "Preencha todos os campos do portal." });
                    return;
                }
                const constructedUrl = `${dns.trim()}/get.php?username=${username}&password=${password}&type=m3u_plus&output=ts`;
                result = await fetchM3uFromUrl({ url: constructedUrl });
            }

            if (result?.error) {
                toast({
                    variant: "destructive",
                    title: "Erro ao Processar",
                    description: result.error,
                });
                onProcess(null);
            } else if(result?.data) {
                toast({
                    title: "Conteúdo Processado!",
                    description: `Foram encontrados ${result.data.channels.length || 0} canais.`,
                });
                onProcess(result.data);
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
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="file">Arquivo/Texto</TabsTrigger>
                        <TabsTrigger value="url">URL</TabsTrigger>
                        <TabsTrigger value="dns">Portal</TabsTrigger>
                    </TabsList>
                    <TabsContent value="file" className="mt-4">
                        <div className="flex flex-col gap-4">
                            <Button onClick={handleUploadClick} variant="outline">
                                <Upload className="mr-2" />
                                Carregar Arquivo (.m3u, .m3u8)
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
                                className="flex-grow font-mono text-xs min-h-[150px]"
                                value={m3uContent}
                                onChange={(e) => setM3uContent(e.target.value)}
                                disabled={isPending}
                            />
                        </div>
                    </TabsContent>
                    <TabsContent value="url" className="mt-4">
                         <div className="space-y-4">
                            <Label htmlFor="m3u-url" className="flex items-center gap-2"><LinkIcon/>Link da Lista M3U</Label>
                            <Input
                                id="m3u-url"
                                type="url"
                                placeholder="https://exemplo.com/minha_lista.m3u"
                                value={m3uUrl}
                                onChange={(e) => setM3uUrl(e.target.value)}
                                disabled={isPending}
                            />
                            <p className="text-xs text-muted-foreground">Insira o link completo para sua lista de reprodução M3U ou M3U8.</p>
                        </div>
                    </TabsContent>
                    <TabsContent value="dns" className="mt-4">
                        <div className="space-y-4">
                             <div>
                                <Label htmlFor="dns-url">URL do Portal (DNS)</Label>
                                <Input
                                    id="dns-url"
                                    placeholder="http://exemplo.com:80"
                                    value={dns}
                                    onChange={(e) => setDns(e.target.value)}
                                    disabled={isPending}
                                />
                            </div>
                             <div>
                                <Label htmlFor="dns-user">Usuário</Label>
                                <Input
                                    id="dns-user"
                                    placeholder="Seu usuário"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    disabled={isPending}
                                />
                            </div>
                             <div>
                                <Label htmlFor="dns-pass">Senha</Label>
                                <Input
                                    id="dns-pass"
                                    type="password"
                                    placeholder="Sua senha"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isPending}
                                />
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>

                <Button onClick={handleProcess} disabled={isPending} className="self-start mt-4">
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

    