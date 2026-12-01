
import { Link, useParams } from "react-router-dom";
import { articles } from "../data/articles";

function ArticleDetails() {
  const { slug } = useParams();
  const article = articles.find((article) => article.slug === slug);

  if (!article) {
    return (
      <section className="py-12">
        <h1 className="font-display text-4xl font-semibold text-text-primary">
          Cikk nem található
        </h1>

        <p className="mt-4 text-text-secondary">
          A keresett cikk nem létezik, vagy az oldal nem érhető el.
        </p>

        <Link
          to="/tudastar"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-mist px-5 py-2.5 text-sm text-text-secondary transition hover:bg-mist hover:text-text-primary"
        >
          ← Vissza a Tudástárhoz
        </Link>
      </section>
    );
  }

  return (
    <section className="py-12">
      <Link
        to="/tudastar"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-mist px-5 py-2.5 text-sm text-text-secondary transition hover:bg-mist hover:text-text-primary"
      >
        ← Vissza a Tudástárhoz
      </Link>
      <article className="mx-auto max-w-4xl">
        <div className="mb-10 overflow-hidden rounded-3xl bg-mist">
          {article.image ? (
            <img
              src={article.image}
              alt={article.title}
              className="h-96 w-full object-cover"
            />
          ) : (
            <div className="flex h-96 items-center justify-center">
              <span className="text-sm text-text-secondary">
                A cikk képe hamarosan érkezik
              </span>
            </div>
          )}
        </div>

        <div>
          <p className="inline-block rounded-full bg-moss px-4 py-2 text-sm text-text-primary">
            {article.category}
          </p>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-text-primary md:text-5xl">
            {article.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-text-secondary">
            {article.description}
          </p>

          <div className="mt-10 border-t border-mist pt-8">
            <p className="text-base leading-relaxed text-text-secondary">
              {article.content}
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}

export default ArticleDetails;
