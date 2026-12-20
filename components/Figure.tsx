"use client";

import * as H from "@lucasmarkes/hairline/react";
import type { FigureName } from "@/lib/schema";

/** Maps a project's `figure` name to its Hairline component. */
const MAP = {
  basket: H.Basket, branches: H.Branches, cabinet: H.Cabinet, dish: H.Dish, drawer: H.Drawer,
  elevator: H.Elevator, exploded: H.Exploded, format: H.Format, hub: H.Hub, keyboard: H.Keyboard,
  laptop: H.Laptop, lockers: H.Lockers, loupe: H.Loupe, padlock: H.Padlock, patch: H.Patch,
  phone: H.Phone, phosphor: H.Phosphor, plot: H.Plot, plug: H.Plug, query: H.Query, rail: H.Rail,
  rebuild: H.Rebuild, relay: H.Relay, riffle: H.Riffle, router: H.Router, settle: H.Settle,
  sieve: H.Sieve, slow: H.Slow, stack: H.Stack, terminal: H.Terminal, terrain: H.Terrain,
  turntable: H.Turntable, vault: H.Vault,
} satisfies Record<FigureName, unknown>;

export default function Figure({
  name,
  label,
  intensity = 0.55,
  play = false,
}: {
  name: FigureName;
  label: string;
  intensity?: number;
  play?: boolean;
}) {
  const C = MAP[name];
  return <C className="hairline" theme="auto" intensity={intensity} play={play} label={label} />;
}
