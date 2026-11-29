
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* hero szekcio */}
      <section className="py-12 md:py-16">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* bal oldali tartalom */}
          <div>
            <p className="mb-4 text-sm tracking-widest text-text-secondary uppercase">
              Lorem ipsum dolor sit amet
            </p>

            <h1 className="font-display text-5xl leading-tight font-semibold text-text-primary md:text-6xl">
              Ismerd meg a
              <br />
              madarak világát.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo dolore,
              rerum cumque s dignissimos, ratione
            </p>

            <Link
              to="/madarak"
              className="mt-8 inline-flex items-center rounded-full bg-sage px-6 py-3 text-sm font-medium text-white transition hover:bg-moss"
            >
              Madarak felfedezése
            </Link>
          </div>

          {/* jobb oldali vizualis elem */}
          <div className="relative overflow-hidden rounded-3xl bg-mist">
            <div className="flex h-96 items-center justify-center md:h-128">
              <div className="text-center">
                <p className="font-display text-5xl text-sage">01</p>

                <p className="mt-3 text-sm tracking-widest text-text-secondary uppercase">
                  A természet közelében
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* bemutatkozó szekcio */}
      <section className="py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
          {/* bal oldali tartalom */}
          <div>
            <p className="mb-4 text-sm tracking-widest text-text-secondary uppercase">
              Lorem ipsum
            </p>
          </div>

          {/* jobb oldali tartalom */}
          <div>
            <h2 className="font-display text-3xl font-semibold leading-relaxed text-text-primary md:text-4xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
              voluptatibus, nemo, doloremque, molestias atque neque praesentium
              voluptatem.
            </p>
          </div>
        </div>
      </section>

      {/* felfedezes szekcio */}
      <section className="py-12 md:py-16">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-sm tracking-widest text-text-secondary uppercase">
              Lorem ipsum
            </p>

            <h2 className="font-display text-4xl font-semibold text-text-primary">
              Fedezd fel a világot
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-text-secondary">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            voluptatibus, nemo doloremque.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* madarfajok */}
          <Link
            to="/madarak"
            className="group rounded-3xl bg-mist p-8 transition hover:bg-moss"
          >
            <p className="text-sm tracking-widest text-text-secondary uppercase transition group-hover:text-white/70">
              01
            </p>

            <h3 className="mt-12 font-display text-2xl font-semibold text-text-primary transition group-hover:text-white">
              Madárfajok
            </h3>

            <p className="mt-4 leading-relaxed text-text-secondary transition group-hover:text-white/80">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>

            <span className="mt-8 inline-block text-sm text-text-primary transition group-hover:text-white">
              Felfedezés →
            </span>
          </Link>

          {/* elohelyek*/}
          <div className="rounded-3xl border border-mist p-8">
            <p className="text-sm tracking-widest text-text-secondary uppercase">
              02
            </p>

            <h3 className="mt-12 font-display text-2xl font-semibold text-text-primary">
              Élőhelyek
            </h3>

            <p className="mt-4 leading-relaxed text-text-secondary">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>

            <span className="mt-8 inline-block text-sm text-text-secondary">
              Hamarosan
            </span>
          </div>

          {/* tudastar */}
          <div className="rounded-3xl border border-mist p-8">
            <p className="text-sm tracking-widest text-text-secondary uppercase">
              03
            </p>

            <h3 className="mt-12 font-display text-2xl font-semibold text-text-primary">
              Tudástár
            </h3>

            <p className="mt-4 leading-relaxed text-text-secondary">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>

            <span className="mt-8 inline-block text-sm text-text-secondary">
              Hamarosan
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
