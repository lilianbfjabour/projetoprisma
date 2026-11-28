// Fotos de palestras. Nunca usar fotos com rosto de alunos.
import p1 from "@/assets/photos/palestra_1.jpg.asset.json";
import p2 from "@/assets/photos/palestra_2.jpg.asset.json";
import p3 from "@/assets/photos/palestra_3.jpg.asset.json";
import p4 from "@/assets/photos/palestra_4.jpg.asset.json";
import p5 from "@/assets/photos/palestra_5.jpg.asset.json";
import p6 from "@/assets/photos/palestra_6.jpg.asset.json";
import p7 from "@/assets/photos/palestra_7.jpg.asset.json";
import p8 from "@/assets/photos/palestra_8.jpg.asset.json";
import p9 from "@/assets/photos/palestra_9.jpg.asset.json";

export type GalleryItem = { src?: string; alt: string; crop: string };

const alt = "Palestra do Projeto Prisma";
export const gallery: GalleryItem[] = [
  { src: p1.url, alt, crop: "object-[50%_60%]" },
  { src: p5.url, alt, crop: "object-[60%_50%]" },
  { src: p2.url, alt, crop: "object-center" },
  { src: p3.url, alt, crop: "object-[50%_55%]" },
  { src: p4.url, alt, crop: "object-[50%_40%]" },
  { src: p6.url, alt, crop: "object-center" },
  { src: p9.url, alt, crop: "object-[55%_50%]" },
  { src: p7.url, alt, crop: "object-[50%_65%]" },
  { src: p8.url, alt, crop: "object-[50%_25%]" },
];
