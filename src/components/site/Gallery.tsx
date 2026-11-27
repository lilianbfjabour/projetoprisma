import { gallery } from "@/data/gallery";
import { PhotoPlaceholder } from "./Primitives";

const Gallery = () => (
  <section aria-labelledby="galeria" className="bg-lilac py-20 md:py-28">
    <div className="container">
      <p className="label-caps text-plum">Galeria</p>
      <h2 id="galeria" className="mt-4 text-3xl font-extrabold md:text-5xl">O Prisma nas escolas</h2>
      <div className="mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {gallery.map((g, i) => (
          <figure key={i} className="gallery-polaroid min-w-0 border border-border bg-card p-2 sm:p-3">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              {g.src ? <img src={g.src} alt={`${g.alt} — registro ${i + 1}`} loading="lazy" className="h-full w-full object-contain" />
                : <PhotoPlaceholder label={g.alt} className="h-full w-full text-foreground" />}
            </div>
            <figcaption className="flex min-h-12 items-center justify-between gap-2 pt-2 text-xs text-muted-foreground sm:text-sm">
              <span className="font-hand text-lg text-foreground sm:text-xl">Prisma nas escolas</span>
              <span className="font-narrow tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
export default Gallery;
