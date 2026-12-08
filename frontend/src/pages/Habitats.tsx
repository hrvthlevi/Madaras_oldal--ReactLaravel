
import HabitatCard from "../components/HabitatCard";
import { useHabitats } from "../context/HabitatContext";

function Habitats() {
  const { habitats, isLoading, error } = useHabitats();

  if (isLoading) {
    return (
      <section className="py-12 text-center text-text-secondary">
        Élőhelyek betöltése...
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

  return (
    <section className="py-12">
      <div className="mb-12">
        <p className="mb-4 text-sm tracking-widest text-text-secondary uppercase">
          Fedezd fel a természetet
        </p>

        <h1 className="font-display text-4xl font-semibold text-text-primary md:text-5xl">
          Élőhelyek
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum ad dolorem sed alias est mollitia necessitatibus, omnis itaque cum illo obcaecati facilis vel harum dicta aut magni dolorum aliquam ab!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {habitats.length > 0 ? (
          habitats.map((habitat) => (
            <HabitatCard key={habitat.slug} habitat={habitat} />
          ))
        ) : (
          <p className="col-span-full py-12 text-center text-text-secondary">
            Jelenleg nem található élőhely.
          </p>
        )}
      </div>
    </section>
  );
}

export default Habitats;
