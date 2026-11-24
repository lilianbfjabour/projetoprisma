import { gallery } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { PhotoPlaceholder } from "./Primitives";

const Gallery = () => (
  <section aria-labelledby="galeria" className="bg-lilac py-20 md:py-28">
    <div className="container">
      <p className="label-caps text-plum">Galeria</p>
      <h2 id="galeria" className="mt-4 text-3xl font-extrabold md:text-5xl">O Prisma nas escolas</h2>
      <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4">
        {gallery.map((g, i) => (
          <figure key={i} className={cn("overflow-hidden rounded-lg", g.span)}>
            {g.src ? <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover" />
              : <PhotoPlaceholder label={g.alt} className="h-full w-full text-foreground" />}
          </figure>
        ))}
      </div>
    </div>
  </section>
);
export default Gallery;
