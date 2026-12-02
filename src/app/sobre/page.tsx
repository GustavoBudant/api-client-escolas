import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Code2, ExternalLink, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sobre | API Client de Escolas",
  description:
    "Informações sobre o API Client de escolas, a stack utilizada e os endpoints do mockapi.io.",
};

const endpoints = [
  { metodo: "GET", rota: "/escolas", acao: "Listar escolas" },
  { metodo: "POST", rota: "/escolas", acao: "Cadastrar escola" },
  { metodo: "PUT", rota: "/escolas/:id", acao: "Alterar escola" },
  { metodo: "DELETE", rota: "/escolas/:id", acao: "Excluir escola" },
];

export default function SobrePage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-16">
      <Button asChild variant="ghost" size="sm" className="-ml-2 mb-6">
        <Link href="/">
          <ArrowLeft className="size-4" />
          Voltar para escolas
        </Link>
      </Button>

      <h1 className="text-3xl font-semibold tracking-tight">
        Sobre o projeto
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Este é um API Client para o recurso <code>escola</code>, com os campos{" "}
        <code>id</code>, <code>nome</code> e <code>endereco</code>. A aplicação
        permite listar, cadastrar, alterar e excluir escolas consumindo a API do
        mockapi.io.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Stack</CardTitle>
            <CardDescription>Tecnologias utilizadas no projeto</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>React 19 + Next.js 16 (App Router)</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>shadcn/ui</li>
              <li>mockapi.io como servidor de API</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Endpoints</CardTitle>
            <CardDescription>Operações disponíveis na API</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {endpoints.map((endpoint) => (
                <li
                  key={`${endpoint.metodo}-${endpoint.rota}`}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {endpoint.metodo} {endpoint.rota}
                  </span>
                  <span className="text-right">{endpoint.acao}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Links</CardTitle>
          <CardDescription>
            Repositório, aplicação em produção e API utilizada
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button asChild variant="outline">
            <a
              href="https://github.com/GustavoBudant/api-client-escolas"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 className="size-4" />
              Repositório
              <ExternalLink className="size-3.5" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a
              href="https://api-client-escolas.vercel.app"
              target="_blank"
              rel="noreferrer"
            >
              <Globe className="size-4" />
              Produção
              <ExternalLink className="size-3.5" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a
              href="https://6b0f00d59c7de9cee4072361.mockapi.io/escolas"
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink className="size-4" />
              API mockapi.io
            </a>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
