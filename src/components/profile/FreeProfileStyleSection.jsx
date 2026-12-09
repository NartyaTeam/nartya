import { useState } from "react";
import { Check, ChevronDown, CircleDot, Palette, RotateCcw, Sparkles } from "lucide-react";
import { EMBLEMS } from "@/api/profile";
import {
  FREE_AVATAR_BORDERS,
  FREE_BANNER_AURAS,
  useLocalProfileStyleStore,
} from "@/stores/useLocalProfileStyleStore";

/**
 * Personnalisation visuelle gratuite du profil (stockée localement, distincte des cosmétiques
 * abonnés Nartya+ / Ultimate).
 */
export default function FreeProfileStyleSection() {
  const [open, setOpen] = useState(false);
  const avatarBorder = useLocalProfileStyleStore((s) => s.avatarBorder);
  const bannerAura = useLocalProfileStyleStore((s) => s.bannerAura);
  const freeEmblem = useLocalProfileStyleStore((s) => s.freeEmblem);
  const setStyle = useLocalProfileStyleStore((s) => s.setStyle);
  const resetStyle = useLocalProfileStyleStore((s) => s.resetStyle);

  const hasCustom = avatarBorder !== "none" || bannerAura !== "none" || Boolean(freeEmblem);

  return (
    <section className="mt-6 rounded-md bg-surface ring-2 ring-border">
      <div className="flex items-center justify-between gap-2 border-b border-border/90 px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          <Sparkles size={16} className="shrink-0 text-primary" />
          <h3 className="section-title truncate !text-xl">Style du profil</h3>
          <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-wider text-primary">
            Gratuit
          </span>
          <ChevronDown
            size={15}
            className={`ml-auto shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {!open ? (
        <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-muted">
          <span>Bordures d'avatar, ambiances de bannière et 24 emblèmes Kanji gratuits.</span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="shrink-0 font-semibold text-primary hover:underline"
          >
            Ouvrir
          </button>
        </div>
      ) : (
        <div className="space-y-5 p-4">
          {hasCustom && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={resetStyle}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-primary"
              >
                <RotateCcw size={12} />
                Réinitialiser le style gratuit
              </button>
            </div>
          )}

          <div>
            <p className="mb-2 flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              <CircleDot size={12} className="text-primary" />
              Bordure d'avatar
            </p>
            <div className="grid grid-cols-2 gap-2">
              {FREE_AVATAR_BORDERS.map((item) => {
                const selected = avatarBorder === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStyle({ avatarBorder: item.id })}
                    className={`flex items-center gap-2.5 rounded-md border px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                      selected
                        ? "border-primary/70 bg-primary/12 text-text"
                        : "border-border bg-bg/40 text-muted hover:border-white/25 hover:text-text"
                    }`}
                  >
                    <span
                      className="h-5 w-5 shrink-0 rounded-full border border-white/20"
                      style={{ background: item.preview }}
                    />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {selected && <Check size={13} className="shrink-0 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              <Palette size={12} className="text-primary" />
              Ambiance de bannière
            </p>
            <div className="grid grid-cols-2 gap-2">
              {FREE_BANNER_AURAS.map((item) => {
                const selected = bannerAura === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStyle({ bannerAura: item.id })}
                    className={`relative overflow-hidden rounded-md border p-2.5 text-left transition-colors ${
                      selected
                        ? "border-primary/70 ring-1 ring-primary/30"
                        : "border-border hover:border-white/25"
                    }`}
                    style={{ background: item.preview }}
                  >
                    <p className="text-xs font-bold text-white drop-shadow-sm">{item.label}</p>
                    <p className="mt-0.5 truncate text-[0.62rem] text-white/75">{item.desc}</p>
                    {selected && (
                      <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-fg">
                        <Check size={10} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              Emblème Kanji sur la bannière ({EMBLEMS.length})
            </p>
            <div className="grid grid-cols-6 gap-1.5">
              <button
                type="button"
                onClick={() => setStyle({ freeEmblem: null })}
                className={`flex h-9 items-center justify-center rounded border text-[0.65rem] font-semibold transition-colors ${
                  !freeEmblem
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border bg-bg/40 text-muted hover:text-text"
                }`}
              >
                Aucun
              </button>
              {EMBLEMS.map((glyph) => (
                <button
                  key={glyph}
                  type="button"
                  onClick={() => setStyle({ freeEmblem: glyph })}
                  className={`flex h-9 items-center justify-center rounded border font-display text-base font-bold transition-colors ${
                    freeEmblem === glyph
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border bg-bg/40 text-text/85 hover:border-white/30"
                  }`}
                >
                  {glyph}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
