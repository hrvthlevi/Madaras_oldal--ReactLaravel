
import { Link } from "react-router-dom";
import type { Article } from "../data/articles";

type ArticleCardProps = {
  article: Article;
};

function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      to={`/tudastar/${article.slug}`}
      className="group block overflow-hidden rounded-3xl border border-mist transition hover:bg-mist"
    >
      <div className="flex h-64 items-center justify-center bg-mist">
        {article.image ? (
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-sm text-text-secondary">
            Kép hamarosan érkezik
          </span>
        )}
      </div>
      <div className="p-8">
        <p className="inline-block rounded-full bg-moss px-4 py-2 text-sm text-text-primary">
          {article.category}
        </p>

        <h2 className="mt-5 font-display text-2xl font-semibold text-text-primary">
          {article.title}
        </h2>

        <p className="mt-4 leading-relaxed text-text-secondary">
          {article.description}
        </p>

        <span className="mt-6 inline-block text-sm text-text-primary transition group-hover:text-sage">
          Cikk elolvasása →
        </span>
      </div>
    </Link>
  );
}

export default ArticleCard;
