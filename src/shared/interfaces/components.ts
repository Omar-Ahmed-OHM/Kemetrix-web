import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from "react";
import type { AccentColors, FeatureRowModel, SectorId } from "./catalog";
import type { Dictionary } from "./i18n";
import type { BuilderViewModel, WizardStepItem } from "./landing";
import type { StoreSelection } from "./selection";
import type { SubscribeFormModel } from "./subscribe";

export type Tone = "light" | "dark";

export interface LogoProps {
  href?: string;
  label: string;
  variant?: Tone;
  size?: number;
  className?: string;
}

export interface LogoSymbolProps {
  size?: number;
  variant?: Tone;
  className?: string;
}

export interface MatrixPatternProps {
  tone?: Tone;
  className?: string;
}

export type ButtonVariant = "primary" | "indigo" | "primaryLight" | "pill" | "ghost" | "danger";

export interface ButtonBaseProps {
  variant?: ButtonVariant;
  block?: boolean;
  className?: string;
  children: ReactNode;
}

export type ButtonProps = ButtonBaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

export type ButtonLinkProps = ButtonBaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

export interface StorePreviewProps {
  displayName: string;
  sectorCopy: Dictionary["sectors"][SectorId];
  accent: AccentColors;
  productTiles: [string, string];
}

export interface PhoneStorePreviewProps {
  selection: StoreSelection;
  className?: string;
}

export interface StoreSummaryCardProps {
  selection: StoreSelection;
  action: ReactNode;
  editHref?: string;
}

export interface SideSheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export type BadgeTone = "amber" | "indigo" | "mint" | "grey" | "danger";

export interface StatusBadgeProps {
  tone: BadgeTone;
  children: string;
  className?: string;
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  children: ReactNode;
}

export interface ColorSwatchProps {
  color: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export interface FeatureRowProps {
  title: string;
  description: string;
  selected: boolean;
  onToggle: () => void;
  addedLabel: string;
  addLabel: string;
  badge?: string;
}

export interface OptionCardProps {
  glyph: string;
  title: string;
  description?: string;
  selected: boolean;
  onSelect: () => void;
  role?: "radio";
}

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: ReactNode;
  prefix?: string;
  suffix?: string;
  ltr?: boolean;
}

export interface CheckIconProps {
  size?: number;
  color?: string;
}

export interface BrowserFrameProps {
  url: string;
  children: ReactNode;
  className?: string;
}

export interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
}

export interface SectionHeaderProps {
  eyebrow?: string;
  line1: string;
  line2: string;
  tone?: Tone | "indigo";
  className?: string;
  id?: string;
}

export interface ThemeToggleProps {
  tone?: "default" | "onDark";
  className?: string;
}

export interface ForecastChartProps {
  months: string[];
  values: number[];
  label: string;
  tone?: Tone;
  height?: number;
}

export interface ReportCardProps {
  title: string;
  badge: string;
  findings: string[];
  footer: string;
}

export interface DeliveryIconProps {
  children: ReactNode;
}

export interface BuilderAsideProps {
  selection: StoreSelection;
  onCommit: () => void;
}

export interface MobileBuilderBarProps {
  visible: boolean;
  selection: StoreSelection;
  onCommit: () => void;
}

export type SectorStepProps = Pick<BuilderViewModel, "sectorOptions" | "sectorLabel" | "includedChips" | "selectSector">;

export type FeatureStepProps = Pick<BuilderViewModel, "sectorRows" | "commonRows" | "sectorLabel" | "toggleFeature">;

export type LookStepProps = Pick<
  BuilderViewModel,
  "storeName" | "storeNamePlaceholder" | "setStoreName" | "accentOptions" | "accentLabel" | "selectAccent"
>;

export interface FeatureListProps {
  rows: FeatureRowModel[];
  onToggle: (id: FeatureRowModel["id"]) => void;
}

export interface StepLegendProps {
  title: string;
  hint: string;
}

export interface WizardStepperProps {
  steps: WizardStepItem[];
  current: number;
  onSelect: (index: number) => void;
}

export interface FormSectionProps {
  title: string;
  children: ReactNode;
}

export interface SubscribeStepProps {
  form: SubscribeFormModel;
}

export interface RootLayoutProps {
  children: ReactNode;
}

export interface ProviderProps {
  children: ReactNode;
}

export interface HeroStoreWindowProps {
  selection: StoreSelection;
}
