import ArticleCard from "./ArticleCard"; // don’t forget this import!

const ArticleGrid = ({ articles }) => {
  if (articles.length === 0) {
    return (
      <div className="loading">
        No articles found. Try a different search term or filter.
      </div>
    );
  }

  return (
    <div className="articles-grid">
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
};

export default ArticleGrid;
