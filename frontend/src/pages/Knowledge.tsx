
import ArticleCard from "../components/ArticleCard";
import { articles } from "../data/articles";

function Knowledge() {
  return (
    <section className="py-12">
      <div className="mb-12">
        <p className="mb-4 text-sm tracking-widest text-text-secondary uppercase">
          Ismeretek és érdekességek
        </p>

        <h1 className="font-display text-4xl font-semibold text-text-primary md:text-5xl">
          Tudástár
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
          Fedezd fel a madarak világát, ismerd meg különleges szokásaikat, és
          tudj meg többet a természet működéséről és védelméről.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}

export default Knowledge;
