// كل الصور ملفات في الريبو، فمفيش طلب خارجي بيتعلق في نص الصفحة.
const BASE = import.meta.env.BASE_URL;

export const photo = (name) => `${BASE}img/${name}.jpg`;

// الهيرو: تلات لقطات بتتبدل مع السكرول — حنة، رقصة، إيدين.
export const HERO_SHOTS = ["hero-henna", "hero-dance", "hero-hands"].map(photo);

export const SERIES_PHOTO = {
  henna: photo("series-henna"),
  ketab: photo("series-ketab"),
  zaffa: photo("series-zaffa"),
  portrait: photo("series-portrait"),
  prep: photo("series-prep"),
};

// كادر المعمل: صورة واحدة بيتغيّر كادرها.
export const FRAME_PHOTO = photo("frame-veil");

export const SHEET = [
  photo("sheet-1"),
  photo("sheet-2"),
  photo("sheet-3"),
  photo("sheet-4"),
  photo("sheet-5"),
  photo("sheet-6"),
];

// صور الليالي الداخلية: ستة لكل ليلة.
export const SERIES_GALLERY = {
  henna: ["series-henna", "sheet-6", "hero-henna", "sheet-3", "sheet-5", "story-2"].map(photo),
  ketab: ["series-ketab", "sheet-4", "story-3", "sheet-2", "hero-hands", "story-4"].map(photo),
  zaffa: ["series-zaffa", "hero-dance", "sheet-1", "story-4", "sheet-5", "closing-party"].map(photo),
  portrait: ["series-portrait", "frame-veil", "sheet-1", "sheet-3", "reviews-veil", "story-1"].map(photo),
  prep: ["series-prep", "story-2", "sheet-6", "hero-henna", "sheet-4", "story-3"].map(photo),
};

export const SCENES = {
  studio: photo("studio-light"),
  camera: photo("studio-camera"),
  dark: photo("studio-dark"),
  closing: photo("closing-party"),
  packages: photo("packages"),
  veil: photo("reviews-veil"),
};
