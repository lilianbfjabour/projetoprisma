import { gallery } from "@/data/gallery";
import { PhotoPlaceholder } from "./Primitives";

const Gallery = () => (
  <section aria-labelledby="galeria" className="grid-paper-dark bg-ink py-20 text-ink-foreground md:py-28">
    <div className="container">
      <p className="label-caps text-ink-muted">Galeria</p>
      <h2 id="galeria" className="mt-4 text-3xl font-extrabold md:text-5xl">O Prisma nas escolas</h2>
      <div className="mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {gallery.map((g, i) => (
          <figure key={i} className="gallery-polaroid min-w-0 border border-border bg-card p-2 pb-7 sm:p-3 sm:pb-10">
            <div className="aspect-square overflow-hidden bg-muted">
              {g.src ? <img src={g.src} alt={`${g.alt} — registro ${i + 1}`} loading="lazy" className={`h-full w-full object-cover ${g.crop}`} />
                : <PhotoPlaceholder label={g.alt} className="h-full w-full text-foreground" />}
            </div>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
export default Gallery;
