import type { ComponentType } from "react";

export const DesenhoProduto: ComponentType<{
  kind?: string;
  color?: string;
  bg?: string;
  view?: number;
  className?: string;
  title?: string;
  label?: string;
  brand?: string;
}>;
export const PROPORCOES_ARTE: Record<string, unknown>;
