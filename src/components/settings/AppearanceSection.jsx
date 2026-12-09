import {
  Check,
  CloudRain,
  Contrast,
  Film,
  Gauge,
  Languages,
  LayoutGrid,
  Moon,
  Palette,
  Shapes,
  Sparkles,
  Sunset,
  Trees,
  Type,
} from "lucide-react";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { isPremiumActive } from "@/lib/premium";
import { THEME_PRESETS, THEME_VARIANTS, tripletToCss } from "@/utils/theme";
import { Select } from "@/components/ui/Select";
import { Section, SettingRow, Toggle } from "./SettingsLayout";

const TITLE_LANGUAGE_OPTIONS = [
  { value: "default", label: "D'origine" },
  { value: "romaji", label: "Romaji" },
  { value: "english", label: "Anglais" },
];

const FONT_SCALE_OPTIONS = [
  { value: "sm", label: "Petite" },
  { value: "md", label: "Normale" },
  { value: "lg", label: "Grande" },
];

const RADIUS_OPTIONS = [
  { value: "sharp", label: "Anguleux" },
  { value: "default", label: "Kitsune (défaut)" },
  { value: "rounded", label: "Arrondi" },
];

const VARIANT_ICONS = {
  standard: Palette,
  nuit: Moon,
  crepuscule: Sunset,
  foret: Trees,
  oled: Contrast,
};

function ThemeChoice({ id, palette, selected, onSelect }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(id)}
      className={`relative min-h-[72px] overflow-hidden rounded-xl border p-2.5 text-left transition-colors md:min-h-[82px] md:rounded-[5px] md:p-3 ${
        selected
          ? "border-primary/65 bg-surface-2/80"
          : "border-border/70 bg-bg/25 hover:border-border hover:bg-surface-2/55"
      }`}
    >
      <span
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ backgroundColor: tripletToCss(palette.primary) }}
      />
      <span
        className="mt-1 block h-6 w-6 rounded-full md:h-7 md:w-7 md:rounded-[4px]"
        style={{ backgroundColor: tripletToCss(palette.primary) }}
      />
      <span className="mt-2 block truncate text-[0.68rem] font-bold text-text/80 md:mt-2.5 md:text-xs">
        {palette.label}
      </span>
      {selected && (
        <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-fg md:right-3 md:top-3 md:rounded-[4px]">
          <Check size={12} strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

function VariantChoice({ id, variant, selected, onSelect }) {
  const Icon = VARIANT_ICONS[id] || Palette;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(id)}
      className={`relative min-h-[88px] overflow-hidden rounded-xl border p-2.5 text-left transition-all md:min-h-[96px] md:rounded-[5px] md:p-3 ${
        selected
          ? "border-primary/70 bg-surface-2/85 shadow-sm"
          : "border-border/70 bg-bg/25 hover:border-border hover:bg-surface-2/55"
      }`}
    >
      <span
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ backgroundColor: tripletToCss(variant.previewPrimary) }}
      />
      <div className="mt-1 flex items-center gap-2">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15"
          style={{
            backgroundColor: tripletToCss(variant.previewBg),
            color: tripletToCss(variant.previewPrimary),
          }}
        >
          <Icon size={14} strokeWidth={2.2} />
        </span>
        <span
          className="h-3.5 w-3.5 rounded-full border border-white/15"
          style={{ backgroundColor: tripletToCss(variant.previewSurface) }}
        />
      </div>
      <span className="mt-2 block truncate text-[0.7rem] font-bold text-text/95 md:mt-2.5 md:text-xs">
        {variant.label}
      </span>
      <span className="mt-0.5 block truncate text-[0.62rem] text-muted">
        {variant.description}
      </span>
      {selected && (
        <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-fg md:right-3 md:top-3 md:rounded-[4px]">
          <Check size={12} strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

export default function AppearanceSection({ number }) {
  const themePreset = useSettingsStore((s) => s.themePreset);
  const customColor = useSettingsStore((s) => s.customColor);
  const themeVariant = useSettingsStore((s) => s.themeVariant);
  const uiDensity = useSettingsStore((s) => s.uiDensity);
  const fontScale = useSettingsStore((s) => s.fontScale);
  const uiRadius = useSettingsStore((s) => s.uiRadius);
  const filmGrain = useSettingsStore((s) => s.filmGrain);
  const reduceMotion = useSettingsStore((s) => s.reduceMotion);
  const titleLanguage = useSettingsStore((s) => s.titleLanguage);
  const timeAmbiance = useSettingsStore((s) => s.timeAmbiance);
  const profileAmbienceEverywhere = useSettingsStore((s) => s.profileAmbienceEverywhere);
  // Le réglage n'a de sens que pour qui a choisi une ambiance de profil.
  const hasProfileAmbience = useAuthStore((s) => !!s.user?.ambient_theme && isPremiumActive(s.user));
  const setSetting = useSettingsStore((s) => s.setSetting);

  return (
    <Section
      id="appearance"
      number={number}
      eyebrow="Interface"
      title="Apparence"
      description="Personnalise le thème, les accents, la densité, les arrondis et la fluidité visuelle."
    >
      <div
        role="radiogroup"
        aria-label="Couleur d'accent"
        className="grid grid-cols-3 gap-2 py-4 md:py-6 xl:grid-cols-6"
      >
        {Object.entries(THEME_PRESETS).map(([key, palette]) => (
          <ThemeChoice
            key={key}
            id={key}
            palette={palette}
            selected={themePreset === key}
            onSelect={(value) => setSetting("themePreset", value)}
          />
        ))}
      </div>

      <SettingRow
        icon={Sparkles}
        label="Couleur personnalisée"
        description="Choisis une teinte d'accent personnalisée."
      >
        <div className="flex items-center gap-3">
          <label
            title="Couleur personnalisée"
            className={`relative flex h-10 w-14 cursor-pointer items-center justify-center rounded-[5px] border ${
              themePreset === "custom" ? "border-primary/60" : "border-border"
            }`}
            style={{ backgroundColor: customColor }}
          >
            <input
              type="color"
              value={customColor}
              onChange={(e) => {
                setSetting("customColor", e.target.value);
                setSetting("themePreset", "custom");
              }}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </label>
          <button
            type="button"
            onClick={() => setSetting("themePreset", "custom")}
            className={`h-10 rounded-[5px] border px-3 font-mono text-xs uppercase ${
              themePreset === "custom"
                ? "border-primary/45 text-primary"
                : "border-border text-muted"
            }`}
          >
            {customColor}
          </button>
        </div>
      </SettingRow>

      <div className="border-t border-border/45 py-4 md:py-6">
        <div className="flex min-w-0 gap-3 md:gap-4">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/[0.08] text-primary md:rounded-[5px] md:bg-white/[0.045]">
            <Palette size={16} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-text">Variante d'apparence</p>
            <p className="mt-1 max-w-2xl text-[0.7rem] leading-[1.15rem] text-muted md:mt-1.5 md:text-xs md:leading-5">
              Recolore l'interface entière au-delà de la teinte d'accent.
            </p>
          </div>
        </div>
        <div
          role="radiogroup"
          aria-label="Variante d'apparence"
          className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 md:mt-4 md:gap-2.5"
        >
          {Object.entries(THEME_VARIANTS).map(([id, variant]) => (
            <VariantChoice
              key={id}
              id={id}
              variant={variant}
              selected={themeVariant === id}
              onSelect={(value) => setSetting("themeVariant", value)}
            />
          ))}
        </div>
      </div>

      <SettingRow
        icon={LayoutGrid}
        label="Densité d'interface"
        description="Compacte les textes et les espacements pour en voir davantage à l'écran."
        inlineControl
      >
        <Toggle
          label="Interface compacte"
          checked={uiDensity === "compact"}
          onChange={(v) => setSetting("uiDensity", v ? "compact" : "comfortable")}
        />
      </SettingRow>

      <SettingRow
        icon={Type}
        label="Taille du texte"
        description="Ajuste l'échelle typographique générale de l'application."
      >
        <Select
          title="Taille du texte"
          value={fontScale}
          onValueChange={(v) => setSetting("fontScale", v)}
          align="end"
          className="min-w-[9.5rem]"
          options={FONT_SCALE_OPTIONS}
        />
      </SettingRow>

      <SettingRow
        icon={Shapes}
        label="Style des bordures"
        description="Choisis des angles plus nets, le style Kitsune ou des cartes plus arrondies."
      >
        <Select
          title="Style des bordures"
          value={uiRadius}
          onValueChange={(v) => setSetting("uiRadius", v)}
          align="end"
          className="min-w-[10.5rem]"
          options={RADIUS_OPTIONS}
        />
      </SettingRow>

      <SettingRow
        icon={Film}
        label="Grain de pellicule"
        description="Texture légère superposée à l'interface."
        inlineControl
      >
        <Toggle
          label="Grain de pellicule"
          checked={filmGrain}
          onChange={(v) => setSetting("filmGrain", v)}
        />
      </SettingRow>

      <SettingRow
        icon={Gauge}
        label="Mode performance"
        description="Allège les effets visuels pour améliorer la fluidité."
        details="Désactive le grain de pellicule et les animations. Recommandé sur les machines modestes."
        inlineControl
      >
        <Toggle
          label="Mode performance"
          checked={reduceMotion}
          onChange={(v) => setSetting("reduceMotion", v)}
        />
      </SettingRow>

      <SettingRow
        icon={Sunset}
        label="Ambiance selon l'heure"
        description="Le fond suit la journée : matin clair, après-midi d'automne, coucher de soleil, puis lanternes la nuit."
        details="Remplace la lueur aux couleurs du thème par une ambiance qui change avec l'heure de ton appareil. Les animations s'arrêtent en mode performance ou si tu réduis les animations."
        inlineControl
      >
        <Toggle
          label="Ambiance selon l'heure"
          checked={timeAmbiance}
          onChange={(v) => setSetting("timeAmbiance", v)}
        />
      </SettingRow>

      {hasProfileAmbience && (
        <SettingRow
          icon={CloudRain}
          label="Ambiance du profil partout"
          description="L'ambiance de ton profil (pluie, neige, pétales…) en fond de toute l'app."
          details="Elle n'apparaît ni pendant un épisode, ni pendant la lecture d'un scan, ni sur les pages de profil, qui ont déjà la leur. Désactivée en mode performance."
          inlineControl
        >
          <Toggle
            label="Ambiance du profil partout"
            checked={profileAmbienceEverywhere}
            onChange={(v) => setSetting("profileAmbienceEverywhere", v)}
          />
        </SettingRow>
      )}

      <SettingRow
        icon={Languages}
        label="Langue des titres"
        description="Titre affiché sur les cartes d'animes et de mangas."
        details="« D'origine » garde le titre du catalogue. Romaji et anglais viennent d'AniList : quand une œuvre n'en a pas, son titre d'origine est conservé."
      >
        <Select
          title="Langue des titres"
          value={titleLanguage}
          onValueChange={(v) => setSetting("titleLanguage", v)}
          align="end"
          className="min-w-[9rem]"
          options={TITLE_LANGUAGE_OPTIONS}
        />
      </SettingRow>
    </Section>
  );
}
