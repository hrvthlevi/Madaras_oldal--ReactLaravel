
import { Link } from "react-router-dom";
import type { Habitat } from "../data/habitats";

type HabitatCardProps = {
  habitat: Habitat;
};

function HabitatCard({ habitat }: HabitatCardProps) {
  return (
    <Link
      to={`/elohelyek/${habitat.slug}`}
      className="group block overflow-hidden rounded-3xl border border-mist transition hover:bg-mist"
    >
      <div className="flex h-64 items-center justify-center bg-mist">
        {habitat.image ? (
          <img
            src={habitat.image}
            alt={habitat.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-sm text-text-secondary">
            Kép hamarosan érkezik
          </span>
        )}
      </div>
      <div className="p-8">
        <h2 className="font-display text-2xl font-semibold text-text-primary">
          {habitat.name}
        </h2>

        <p className="mt-4 leading-relaxed text-text-secondary">
          {habitat.description}
        </p>

        <span className="mt-6 inline-block text-sm text-text-primary transition group-hover:text-sage">
          Felfedezés →
        </span>
      </div>
    </Link>
  );
}

export default HabitatCard;
