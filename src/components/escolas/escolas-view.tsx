"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Plus, RefreshCw, School } from "lucide-react";
import { toast } from "sonner";

import { EscolaDeleteDialog } from "@/components/escolas/escola-delete-dialog";
import { EscolaFormDialog } from "@/components/escolas/escola-form-dialog";
import { EscolasTable } from "@/components/escolas/escolas-table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  createEscola,
  deleteEscola,
  getErrorMessage,
  listEscolas,
  updateEscola,
  type Escola,
  type EscolaInput,
} from "@/lib/api/escolas";

export function EscolasView() {
  const [escolas, setEscolas] = useState<Escola[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [formSession, setFormSession] = useState(0);
  const [editing, setEditing] = useState<Escola | null>(null);

  const [deleting, setDeleting] = useState<Escola | null>(null);
  const [deletePending, setDeletePending] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      setEscolas(await listEscolas());
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    listEscolas()
      .then((data) => {
        if (!cancelled) {
          setEscolas(data);
        }
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(getErrorMessage(loadError));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function openCreate() {
    setEditing(null);
    setFormSession((session) => session + 1);
    setFormOpen(true);
  }

  function openEdit(escola: Escola) {
    setEditing(escola);
    setFormSession((session) => session + 1);
    setFormOpen(true);
  }

  function handleOpenChange(open: boolean) {
    setFormOpen(open);

    if (!open) {
      setEditing(null);
    }
  }

  async function handleSave(data: EscolaInput) {
    try {
      if (editing) {
        await updateEscola(editing.id, data);
        toast.success("Escola atualizada com sucesso.");
      } else {
        await createEscola(data);
        toast.success("Escola cadastrada com sucesso.");
      }

      setFormOpen(false);
      setEditing(null);
      await load();
    } catch (saveError) {
      toast.error(getErrorMessage(saveError));
    }
  }

  function openDelete(escola: Escola) {
    setDeleting(escola);
  }

  function handleDeleteOpenChange(open: boolean) {
    if (!open && !deletePending) {
      setDeleting(null);
    }
  }

  async function handleDelete() {
    if (!deleting) {
      return;
    }

    setDeletePending(true);

    try {
      await deleteEscola(deleting.id);
      toast.success("Escola excluída com sucesso.");
      setDeleting(null);
      await load();
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError));
    } finally {
      setDeletePending(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-16">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <School className="size-4" />
            API Client · mockapi.io
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Escolas
          </h1>
          <p className="mt-1 text-muted-foreground">
            Liste, cadastre, edite e exclua escolas consumindo a API do
            mockapi.io.
          </p>
        </div>

        <Button onClick={openCreate} className="sm:self-end">
          <Plus className="size-4" />
          Nova escola
        </Button>
      </header>

      <Card>
        <CardHeader className="border-b">
          <CardTitle>Lista de escolas</CardTitle>
          <CardDescription>
            {loading
              ? "Carregando registros..."
              : escolas.length === 1
                ? "1 escola cadastrada"
                : `${escolas.length} escolas cadastradas`}
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="sm"
              onClick={() => void load()}
              disabled={loading}
            >
              <RefreshCw
                className={`size-4 ${loading ? "animate-spin" : ""}`}
              />
              Recarregar
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent className="pt-6">
          {error ? (
            <div
              role="alert"
              className="mb-4 flex flex-col gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex gap-3">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                <div>
                  <p className="font-medium text-destructive">
                    Não foi possível carregar as escolas
                  </p>
                  <p className="mt-1 text-muted-foreground">{error}</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void load()}
                className="shrink-0"
              >
                Tentar novamente
              </Button>
            </div>
          ) : null}

          <EscolasTable
            escolas={escolas}
            loading={loading}
            onEdit={openEdit}
            onDelete={openDelete}
          />
        </CardContent>
      </Card>

      <footer className="mt-6 text-center text-xs text-muted-foreground">
        Consumindo o recurso{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono">
          /escolas
        </code>{" "}
        da API mockapi.io.
      </footer>

      <EscolaFormDialog
        key={formSession}
        open={formOpen}
        onOpenChange={handleOpenChange}
        escola={editing}
        onSubmit={handleSave}
      />

      <EscolaDeleteDialog
        escola={deleting}
        onOpenChange={handleDeleteOpenChange}
        onConfirm={() => void handleDelete()}
        pending={deletePending}
      />
    </main>
  );
}
