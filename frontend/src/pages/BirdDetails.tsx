
import { Link, useParams } from "react-router-dom";
import { useBirds } from "../context/BirdContext";

function BirdDetails() {
  const { slug } = useParams();
  const { birds, isLoading, error } = useBirds();

  if (isLoading) {
    return (
      <section className="py-12 text-center text-text-secondary">
        Madár adatainak betöltése...
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12 text-center text-text-secondary">
        {error}
      </section>
    );
  }

  const bird = birds.find((bird) => bird.slug === slug);

  if (!bird) {
    return (
      <section className="py-12">
        <h1 className="font-display text-4xl font-semibold text-text-primary">
          Madár nem található
        </h1>

        <p className="mt-4 text-text-secondary">
          A keresett madárfaj nem létezik, vagy az oldal nem érhető el.
        </p>

        <Link
          to="/madarak"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-mist px-5 py-2.5 text-sm text-text-secondary transition hover:bg-mist hover:text-text-primary"
        >
          ← Vissza a madarakhoz
        </Link>
      </section>
    );
  }

  return (
    <section className="py-12">
      <Link
        to="/madarak"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-mist px-5 py-2.5 text-sm text-text-secondary transition hover:bg-mist hover:text-text-primary"
      >
        ← Vissza a madarakhoz
      </Link>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
        {/* kép */}
        <div className="overflow-hidden rounded-2xl bg-mist">
          {bird.image ? (
            <img
              src={bird.image}
              alt={bird.name}
              className="h-[420px] w-full object-cover"
            />
          ) : (
            <div className="flex h-[420px] items-center justify-center">
              <span className="text-sm text-text-secondary">
                A madár képe hamarosan érkezik
              </span>
            </div>
          )}
        </div>

        {/* adatok */}
        <div>
          <h1 className="font-display text-4xl font-semibold text-text-primary">
            {bird.name}
          </h1>

          <p className="mt-3 text-sm italic tracking-wide text-text-secondary">
            {bird.latinName}
          </p>

          <p className="mt-6 inline-block rounded-full bg-moss px-4 py-2 text-sm text-text-primary">
            {bird.category}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
            {bird.description}
          </p>
        </div>
      </div>
    </section>
  );
}

export default BirdDetails;
