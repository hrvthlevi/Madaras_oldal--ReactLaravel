
import { Link, useParams } from "react-router-dom";
import { useHabitats } from "../context/HabitatContext";

function HabitatDetails() {
  const { slug } = useParams();
  const { habitats, isLoading, error } = useHabitats();

  if (isLoading) {
    return (
      <section className="py-12 text-center text-text-secondary">
        Élőhely adatainak betöltése...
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

  const habitat = habitats.find((habitat) => habitat.slug === slug);

  if (!habitat) {
    return (
      <section className="py-12">
        <h1 className="font-display text-4xl font-semibold text-text-primary">
          Élőhely nem található
        </h1>

        <p className="mt-4 text-text-secondary">
          A keresett élőhely nem létezik, vagy az oldal nem érhető el.
        </p>

        <Link
          to="/elohelyek"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-mist px-5 py-2.5 text-sm text-text-secondary transition hover:bg-mist hover:text-text-primary"
        >
          ← Vissza az élőhelyekhez
        </Link>
      </section>
    );
  }

  return (
    <section className="py-12">
      <Link
        to="/elohelyek"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-mist px-5 py-2.5 text-sm text-text-secondary transition hover:bg-mist hover:text-text-primary"
      >
        ← Vissza az élőhelyekhez
      </Link>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
        <div className="overflow-hidden rounded-2xl bg-mist">
          {habitat.image ? (
            <img
              src={habitat.image}
              alt={habitat.name}
              className="h-96 w-full object-cover"
            />
          ) : (
            <div className="flex h-96 items-center justify-center">
              <span className="text-sm text-text-secondary">
                Az élőhely képe hamarosan érkezik
              </span>
            </div>
          )}
        </div>

        <div>
          <h1 className="font-display text-4xl font-semibold text-text-primary">
            {habitat.name}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
            {habitat.description}
          </p>
        </div>
      </div>
    </section>
  );
}

export default HabitatDetails;
