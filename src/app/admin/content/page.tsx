import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ListPlus } from "lucide-react";

export default function ContentAdminPage() {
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
              Insira a URL de uma lista de reprodução M3U para importar o conteúdo para a plataforma.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Input 
              placeholder="https://exemplo.com/sua_lista.m3u" 
              className="max-w-lg"
            />
            <Button>
                <ListPlus className="mr-2" />
                Importar
            </Button>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Conteúdo Atual</CardTitle>
                <CardDescription>
                    Lista de canais, filmes e séries atualmente na plataforma.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    A funcionalidade de gerenciamento de conteúdo será implementada aqui.
                </p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
