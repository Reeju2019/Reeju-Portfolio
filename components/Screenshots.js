import Image from "next/image";

export const isWide = ({ src }) => src.width > src.height;

const Screenshot = ({ image }) => (
  <figure>
    <Image src={image.src} alt={image.alt} className="h-auto w-full rounded-2xl" />
    {image.caption && <figcaption className="mt-3 text-sm text-muted">{image.caption}</figcaption>}
  </figure>
);

const Screenshots = ({ images }) => {
  if (isWide(images[0])) {
    return (
      <section className="shell mt-12" aria-label="Screenshots">
        <ul className={images.length > 1 ? "grid gap-8 lg:grid-cols-2" : "max-w-4xl"}>
          {images.map((image) => (
            <li key={image.alt}>
              <Screenshot image={image} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    // Focusable, so that the arrow keys can scroll it.
    <section className="shell mt-12 overflow-x-auto pb-2" aria-label="Screenshots" tabIndex={0}>
      <ul className="flex gap-6">
        {images.map((image) => (
          <li key={image.alt} className="w-56 shrink-0 sm:w-64">
            <Screenshot image={image} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Screenshots;
