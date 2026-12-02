"use client";

import { Pencil, School, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Escola } from "@/lib/api/escolas";

type EscolasTableProps = {
  escolas: Escola[];
  loading: boolean;
  onEdit: (escola: Escola) => void;
  onDelete: (escola: Escola) => void;
};

export function EscolasTable({
  escolas,
  loading,
  onEdit,
  onDelete,
}: EscolasTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-24">ID</TableHead>
          <TableHead>Nome</TableHead>
          <TableHead>Endereço</TableHead>
          <TableHead className="w-28 text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <TableRow key={`skeleton-${index}`}>
              <TableCell>
                <Skeleton className="h-4 w-10" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-40" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-32" />
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Skeleton className="size-8 rounded-md" />
                  <Skeleton className="size-8 rounded-md" />
                </div>
              </TableCell>
            </TableRow>
          ))
        ) : escolas.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="h-32 text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <School className="size-6" />
                <p className="text-sm">
                  Nenhuma escola cadastrada ainda. Clique em “Nova escola” para
                  começar.
                </p>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          escolas.map((escola) => (
            <TableRow key={escola.id}>
              <TableCell className="font-mono text-xs text-muted-foreground">
                {escola.id}
              </TableCell>
              <TableCell className="font-medium">{escola.nome}</TableCell>
              <TableCell>{escola.endereco}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(escola)}
                    aria-label={`Editar ${escola.nome}`}
                    title="Editar"
                  >
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(escola)}
                    aria-label={`Excluir ${escola.nome}`}
                    title="Excluir"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
