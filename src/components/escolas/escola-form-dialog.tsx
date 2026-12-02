"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Escola, EscolaInput } from "@/lib/api/escolas";

type EscolaFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  escola: Escola | null;
  onSubmit: (data: EscolaInput) => Promise<void>;
};

type FieldErrors = Partial<Record<keyof EscolaInput, string>>;

export function EscolaFormDialog({
  open,
  onOpenChange,
  escola,
  onSubmit,
}: EscolaFormDialogProps) {
  const [nome, setNome] = useState(escola?.nome ?? "");
  const [endereco, setEndereco] = useState(escola?.endereco ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);

  const editing = escola !== null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FieldErrors = {};

    if (!nome.trim()) {
      nextErrors.nome = "Informe o nome da escola.";
    }

    if (!endereco.trim()) {
      nextErrors.endereco = "Informe o endereço da escola.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSaving(true);

    try {
      await onSubmit({ nome: nome.trim(), endereco: endereco.trim() });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{editing ? "Editar escola" : "Nova escola"}</DialogTitle>
          <DialogDescription>
            {editing
              ? "Atualize o nome e o endereço da escola selecionada."
              : "Preencha os dados para cadastrar uma nova escola na API."}
          </DialogDescription>
        </DialogHeader>

        <form id="escola-form" onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome</Label>
            <Input
              id="nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              placeholder="Ex.: Escola Estadual Monteiro Lobato"
              autoComplete="off"
              disabled={saving}
              aria-invalid={Boolean(errors.nome)}
              aria-describedby={errors.nome ? "nome-error" : undefined}
            />
            {errors.nome ? (
              <p id="nome-error" className="text-sm text-destructive">
                {errors.nome}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="endereco">Endereço</Label>
            <Input
              id="endereco"
              value={endereco}
              onChange={(event) => setEndereco(event.target.value)}
              placeholder="Ex.: Rua das Flores, 123 - Centro"
              autoComplete="off"
              disabled={saving}
              aria-invalid={Boolean(errors.endereco)}
              aria-describedby={errors.endereco ? "endereco-error" : undefined}
            />
            {errors.endereco ? (
              <p id="endereco-error" className="text-sm text-destructive">
                {errors.endereco}
              </p>
            ) : null}
          </div>
        </form>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
          >
            Cancelar
          </Button>
          <Button type="submit" form="escola-form" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Salvando...
              </>
            ) : editing ? (
              "Salvar alterações"
            ) : (
              "Cadastrar escola"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
