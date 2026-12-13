import type { StaticImageData } from "next/image";

import painOfInaction from "@/assets/works/pain-of-inaction.jpg";
import painDetail from "@/assets/works/pain-of-inaction-detail.jpg";
import elixir from "@/assets/works/elixir-of-life.jpg";
import echoes from "@/assets/works/echoes-from-the-past.jpg";
import couple from "@/assets/works/the-couple.jpg";
import brothers from "@/assets/works/three-brothers.jpg";
import changes from "@/assets/works/changes.jpg";

import brothers1 from "@/assets/process/brothers-1.jpg";
import brothers2 from "@/assets/process/brothers-2.jpg";
import brothers4 from "@/assets/process/brothers-4.jpg";
import couple1 from "@/assets/process/couple-1.jpg";
import couple2 from "@/assets/process/couple-2.jpg";
import couple3 from "@/assets/process/couple-3.jpg";

export const site = {
  name: "Tochukwu Kevin",
  fullName: "Tochukwu Kevin Jacobs",
  role: "Hyperrealist visual artist",
  location: "Nigeria",
  url: "https://tochukwukevin.vercel.app",
  instagram: "https://www.instagram.com/tochukwu_kevin/",
  handle: "@tochukwu_kevin",
  /** Add an address here to show an email button next to the Instagram one. */
  email: "",
};

export type Work = {
  slug: string;
  title: string;
  year?: string;
  medium: string;
  size?: string;
  kind: "Personal" | "Commission" | "Tribute";
  image: StaticImageData;
  alt: string;
  story: string;
  note?: string;
};

export const works: Work[] = [
  {
    slug: "pain-of-inaction",
    title: "Pain of Inaction",
    year: "2026",
    medium: "Charcoal & graphite on canvas",
    kind: "Personal",
    image: painOfInaction,
    alt: "Two young men on cracked earth: one, crowned with thorns, reaches toward a light while the other holds him back.",
    story:
      "All the doors I saw and didn’t walk through. Love, chances, dreams, and me too scared to move. I drew the moment between wanting the light and being afraid of it. This is me reaching for the light while my own hands hold me back.",
    note: "1,000+ hours",
  },
  {
    slug: "elixir-of-life",
    title: "Elixir of Life",
    year: "2026",
    medium: "Charcoal & graphite on paper",
    kind: "Personal",
    image: elixir,
    alt: "A woman with eyes closed under falling water, droplets across her face, shoulders and hands.",
    story:
      "A figure under falling water, every droplet built up by hand from charcoal and graphite. Awarded 2nd Place in the Charcoal/Graphite Figure category at the 2026 American Art Awards, juried by twenty of America’s leading galleries.",
    note: "2nd Place, American Art Awards 2026",
  },
  {
    slug: "echoes-from-the-past",
    title: "Echoes from the Past",
    year: "2025",
    medium: "Charcoal pencil on paper",
    size: "16 × 20 in",
    kind: "Personal",
    image: echoes,
    alt: "Close portrait of an old man with a long grey beard, deep wrinkles and a steady gaze.",
    story:
      "The decision of an old man after many years of living, where the loudest truths about his life were whispered in silence. That silence is not coldness. It is a shield, the moment a man reclaims his peace after too many disappointments. Silence is his final answer.",
  },
  {
    slug: "three-brothers",
    title: "Three Brothers",
    year: "2026",
    medium: "Charcoal & graphite on paper",
    kind: "Commission",
    image: brothers,
    alt: "Three brothers stacked one above the other, all grinning at the camera.",
    story:
      "A custom drawing of three brothers, commissioned by a collector in Italy. The first half of a two-part family commission made to hang together in one home.",
    note: "Collector, Italy",
  },
  {
    slug: "the-couple",
    title: "The Couple",
    year: "2026",
    medium: "Charcoal & graphite on paper",
    kind: "Commission",
    image: couple,
    alt: "A smiling couple leaning their heads together.",
    story:
      "The second half of the family commission: the parents themselves, made to sit right alongside the drawing of their three sons. Genuine connection, shared smiles and a lifetime of memories, travelling across the world to live together.",
    note: "Collector, Italy",
  },
  {
    slug: "changes",
    title: "Changes",
    medium: "Charcoal & graphite on paper",
    kind: "Tribute",
    image: changes,
    alt: "Full-length drawing of Tupac Shakur in a bandana and leather harness, counting money.",
    story:
      "A full drawing of Tupac Shakur: rapper, poet and activist whose lyrics confronted inequality and personal struggle. Named for my favourite of his songs, “Changes”. It makes me feel we are all one in this world.",
  },
];

export const detail = { image: painDetail, alt: "Detail: the thorn-crowned figure from Pain of Inaction, sweat on his brow." };

export const processSets = [
  {
    id: "brothers",
    label: "Three Brothers",
    stages: [
      { image: brothers1, label: "First face", note: "The grid goes down and the youngest brother is built up first, darks before lights." },
      { image: brothers2, label: "Second face", note: "Each face is finished before the next begins, so the paper stays clean." },
      { image: brothers4, label: "All three", note: "Shirts, hands and folds pull the three portraits into one image." },
      { image: brothers, label: "Finished", note: "Background toned in, signed and ready to ship to Italy." },
    ],
  },
  {
    id: "couple",
    label: "The Couple",
    stages: [
      { image: couple1, label: "Background", note: "Soft bokeh first, worked around a masked silhouette." },
      { image: couple2, label: "First portrait", note: "His face is rendered to completion against the grid." },
      { image: couple3, label: "Second portrait", note: "Her smile, then the jacket’s deep blacks." },
      { image: couple, label: "Finished", note: "Delivered alongside the brothers to the same home." },
    ],
  },
];

export const commissionSteps = [
  { n: "01", title: "Send your photo", body: "DM a clear, well-lit reference, the size you want and who it’s for. I’ll confirm price and timeline." },
  { n: "02", title: "Grid & first marks", body: "The reference is gridded onto paper or canvas so the proportions are exact before any shading starts." },
  { n: "03", title: "Layer by layer", body: "Charcoal and graphite are built up over weeks. You get progress updates as each face comes to life." },
  { n: "04", title: "Shipped worldwide", body: "Signed, protected and sent from Nigeria to your door, wherever you are." },
];

export const stats = [
  { value: "1,000+", label: "hours on a single drawing" },
  { value: "2nd", label: "Place, American Art Awards 2026" },
  { value: "10K+", label: "people following the work" },
  { value: "Worldwide", label: "collectors, shipped from Nigeria" },
];
