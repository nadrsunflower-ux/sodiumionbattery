import { ComponentType } from "react";
import { Slide01Title } from "./Slide01Title";
import { Slide04Sodium } from "./Slide04Sodium";
import { Slide05Intercalation } from "./Slide05Intercalation";
import { Slide07Thermal } from "./Slide07Thermal";
import { Slide09Grid } from "./Slide09Grid";

export type SlideEntry = {
  title: string;
  subtitle?: string;
  Component: ComponentType;
};

export const slides: SlideEntry[] = [
  { title: "Sodium-ion Battery", Component: Slide01Title },
  { title: "Sodium-ion Battery", Component: Slide04Sodium },
  { title: "Intercalation", Component: Slide05Intercalation },
  { title: "Thermal Runaway", Component: Slide07Thermal },
  { title: "Grid-scale ESS", Component: Slide09Grid },
];
