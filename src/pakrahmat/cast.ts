// Cast for 'Pak Rahmat Menanam Sendok' — all four characters belong to the same inkbeat family (family.ts).
import type { CharacterSpec } from "../inkbeat/char/Character3D";
import { CLOTH, ELDER_BUILD, HAIR, KID_BUILD, SKIN } from "../inkbeat/char/family";

export const KAMPUNG_CAST = {
  /** Pak Rahmat: warm, clever elder in a sage shirt/vest, flat cap (peci-like), silver hair & gentle mustache */
  pakRahmat: {
    height: 1.66,
    build: { ...ELDER_BUILD, stoop: 6 },
    look: {
      skin: SKIN.tan,
      outfit: "vest",
      colors: {
        top: CLOTH.sage,
        inner: CLOTH.cream,
        bottom: CLOTH.cocoa,
        shoes: CLOTH.chestnut,
        accent: CLOTH.brass,
      },
      hair: "sides",
      hairColor: HAIR.silver,
      hat: "flat",
      hatColor: "#2c2a32",
      hatBand: CLOTH.brass,
      mustache: HAIR.silver,
      glasses: "#4a3e35",
      face: { nose: "hook", blush: 0.28, lines: true, brow: 1.2, eyeColor: "#2d211c" },
      seed: 12,
    },
  },
  /** Anak: curious neighborhood kid in mustard tee + denim overalls and red cap */
  anak: {
    height: 1.15,
    build: KID_BUILD,
    look: {
      skin: SKIN.medium,
      outfit: "overalls",
      colors: {
        top: CLOTH.denim,
        inner: CLOTH.mustard,
        bottom: CLOTH.denim,
        shoes: CLOTH.brick,
        accent: CLOTH.brass,
      },
      hair: "curly",
      hairColor: HAIR.black,
      hat: "cap",
      hatColor: CLOTH.brick,
      face: { nose: "button", blush: 0.48, lash: true, eyeColor: "#241916" },
      seed: 21,
    },
  },
  /** Bu Sari (Tetangga 1): expressive neighbor in rose apron/dress, bun hair */
  buSari: {
    height: 1.63,
    build: { torso: "pear", torsoWidth: 1.0 },
    look: {
      skin: SKIN.medium,
      outfit: "apron",
      colors: {
        top: CLOTH.rose,
        inner: CLOTH.cream,
        bottom: CLOTH.charcoal,
        shoes: CLOTH.oxblood,
        accent: CLOTH.mustard,
      },
      hair: "bun",
      hairColor: HAIR.espresso,
      face: { nose: "button", blush: 0.35, lash: true, brow: 1.05, eyeColor: "#2b1f1b" },
      seed: 33,
    },
  },
  /** Pak Budi (Tetangga 2 — si pembawa sekop & garpu): stocky adult in teal jacket & mustache */
  pakBudi: {
    height: 1.74,
    build: { torso: "block", torsoWidth: 1.06 },
    look: {
      skin: SKIN.tan,
      outfit: "jacket",
      colors: {
        top: CLOTH.teal,
        inner: CLOTH.khaki,
        bottom: CLOTH.graphite,
        shoes: CLOTH.chestnut,
        accent: CLOTH.horn,
      },
      hair: "swoop",
      hairColor: HAIR.black,
      mustache: HAIR.black,
      face: { nose: "hook", blush: 0.22, brow: 1.25, eyeColor: "#231a17" },
      seed: 44,
    },
  },
} satisfies Record<string, CharacterSpec>;
