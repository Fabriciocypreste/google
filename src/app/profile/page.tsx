"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/auth-context";
import { User, Clock, CreditCard, LogOut, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { M3uParserOutput } from "@/ai/flows/m3u-parser";
import Image from "next/image";
import { M3uUploader } from "@/components/content/m3u-uploader";


export default function ProfilePage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);


  // Mock data, in a real app this would be fetched from a database
  const viewingHistory = [
    { id: '1', title: 'Cosmic Odyssey', watchedAt: '2 days ago' },
    { id: '2', title: 'The Silent Thief', watchedAt: '3 days ago' },
    { id: '5', title: 'The Glitch', watchedAt: '1 week ago' },
  ];

  const [parsedChannels, setParsedChannels] = useState<M3uParserOutput | null>(null);

  if (loading || !user) {
    return (
        <div className="container flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary"/>
        </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="flex items-center gap-6 mb-8 md:mb-12">
        <Avatar className="w-20 h-20 md:w-28 md:h-28 border-2 border-primary">
          <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
          <AvatarFallback>
            <User className="w-10 h-10" />
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">{user.displayName || "Usuário"}</h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
        <Button variant="outline" onClick={signOut} className="ml-auto">
            <LogOut className="mr-2"/>
            Sair
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /> Histórico</CardTitle>
              <CardDescription>Conteúdo que você assistiu recentemente.</CardDescription>
            </CardHeader>
            <CardContent>
                {viewingHistory.length > 0 ? (
                    <ul className="space-y-4">
                        {viewingHistory.map(item => (
                            <li key={item.id} className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-muted-foreground">{item.watchedAt}</p>
                                </div>
                                <Button variant="outline" size="sm">Assistir Novamente</Button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-muted-foreground">Nenhum histórico de visualização ainda.</p>
                )}
            </CardContent>
          </Card>
          
           <M3uUploader 
            onProcess={setParsedChannels}
            title="Carregar Minha Lista IPTV"
            description="Carregue ou cole o conteúdo da sua lista de reprodução M3U para importar seus canais."
           />

          {parsedChannels && parsedChannels.channels.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Canais Encontrados</CardTitle>
                <CardDescription>
                  Revise os canais encontrados na sua lista.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="max-h-[400px] overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Logo</TableHead>
                        <TableHead>Nome</TableHead>
                        <TableHead>Grupo</TableHead>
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
                                width={30}
                                height={30}
                                className="rounded-sm object-contain bg-muted"
                                unoptimized
                              />
                            )}
                          </TableCell>
                          <TableCell className="font-medium">{channel.name}</TableCell>
                          <TableCell className="text-muted-foreground">{channel.group}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                  <div className="flex justify-end mt-4">
                      <Button>Salvar Meus {parsedChannels.channels.length} Canais</Button>
                  </div>
              </CardContent>
            </Card>
          )}

        </div>

        <div>
          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><CreditCard className="w-5 h-5 text-primary" /> Assinatura</CardTitle>
                <CardDescription>Gerencie os detalhes da sua assinatura.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                    <span className="font-semibold">Plano:</span>
                    <span>Nenhum</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="font-semibold">Status:</span>
                    <span className="text-destructive">Inativo</span>
                </div>
                <Separator className="my-2"/>
                <Button className="w-full">Assinar Agora</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
