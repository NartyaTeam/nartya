import { useEffect, useState } from "react";
import { Check, Pencil, Plus, StickyNote, Trash2, X } from "lucide-react";
import { usePersonalNotesStore } from "@/stores/usePersonalNotesStore";
import { toast } from "@/lib/toast";

function formatNoteDate(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function PersonalNotesCard({ slug, title, mediaType = "anime", className = "" }) {
  const note = usePersonalNotesStore((s) => (slug ? s.notesBySlug[slug] : null));
  const saveNote = usePersonalNotesStore((s) => s.saveNote);
  const deleteNote = usePersonalNotesStore((s) => s.deleteNote);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    setEditing(false);
    setDraft(note?.text || "");
  }, [slug, note?.text]);

  if (!slug) return null;

  const startEditing = () => {
    setDraft(note?.text || "");
    setEditing(true);
  };

  const handleSave = () => {
    const trimmed = draft.trim();
    saveNote(slug, trimmed, { title, mediaType });
    setEditing(false);
    toast.success(trimmed ? "Note personnelle enregistrée" : "Note personnelle supprimée");
  };

  const handleDelete = () => {
    deleteNote(slug);
    setEditing(false);
    setDraft("");
    toast.info("Note personnelle supprimée");
  };

  if (!note && !editing) {
    return (
      <div className={className}>
        <button
          type="button"
          onClick={startEditing}
          className="inline-flex items-center gap-2 rounded-md border border-dashed border-border bg-surface/40 px-3 py-2 text-xs font-semibold text-muted transition-colors hover:border-primary/60 hover:bg-surface/70 hover:text-text"
        >
          <Plus size={14} className="text-primary" />
          Ajouter une note personnelle
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-md border border-border/80 bg-surface/65 p-3.5 text-left backdrop-blur-sm ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
          <StickyNote size={14} />
          <span>Note personnelle</span>
          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[0.6rem] font-medium normal-case tracking-normal text-muted">
            Privée
          </span>
        </div>

        {!editing && note && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={startEditing}
              title="Modifier la note"
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-muted transition-colors hover:bg-white/[0.06] hover:text-text"
            >
              <Pencil size={12} />
              Modifier
            </button>
            <button
              type="button"
              onClick={handleDelete}
              title="Supprimer la note"
              className="inline-flex items-center justify-center rounded p-1 text-muted transition-colors hover:bg-red-500/15 hover:text-red-400"
            >
              <Trash2 size={13} />
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <div className="mt-2.5">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                e.preventDefault();
                handleSave();
              }
            }}
            rows={3}
            autoFocus
            placeholder="Écris une note privée sur cet anime, manga ou webtoon (avis, repère, rappel…)…"
            className="w-full resize-y rounded-md border border-border bg-bg/70 px-3 py-2 text-sm leading-relaxed text-text outline-none placeholder:text-muted/60 focus:border-primary/70"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[0.65rem] text-muted">
              Visible uniquement sur cet appareil · Ctrl+Entrée pour enregistrer
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-white/[0.05] hover:text-text"
              >
                <X size={13} />
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-xs font-bold text-primary-fg transition-opacity hover:opacity-90"
              >
                <Check size={13} />
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-text/90">
            {note.text}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.68rem] text-muted/80">
            {note.createdAt && <span>Créée le {formatNoteDate(note.createdAt)}</span>}
            {note.updatedAt && note.updatedAt !== note.createdAt && (
              <span>Modifiée le {formatNoteDate(note.updatedAt)}</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
