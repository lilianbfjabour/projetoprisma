import { gallery } from "@/data/gallery";
import { PhotoPlaceholder } from "./Primitives";

const Gallery = () => (
  <section aria-labelledby="galeria" className="bg-lilac py-20 md:py-28">
    <div className="container">
      <p className="label-caps text-plum">Galeria</p>
      <h2 id="galeria" className="mt-4 text-3xl font-extrabold md:text-5xl">O Prisma nas escolas</h2>
      <div className="mt-12 columns-2 gap-3 md:columns-3">
        {gallery.map((g, i) => (
          <figure key={i} className="mb-3 break-inside-avoid overflow-hidden rounded-lg">
            {g.src ? <img src={g.src} alt={g.alt} loading="lazy" className="block w-full h-auto" />
              : <PhotoPlaceholder label={g.alt} className="h-full w-full text-foreground" />}
          </figure>
        ))}
      </div>
    </div>
  </section>
);
export default Gallery;
