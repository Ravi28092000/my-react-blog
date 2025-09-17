import React from 'react'

const ArticleCard = ({ article }) => {
    // Format date
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };
    
    return (
        <div className="article-card">
            <img 
                src={article.cover_image || `https://picsum.photos/400/200?random=${article.id}`} 
                alt={article.title}
                className="article-image"
            />
            <div className="article-content">
                <h2 className="article-title">{article.title}</h2>
                <p className="article-description">{article.description || "No description available."}</p>
                
                <div className="tags">
                    {article.tag_list.slice(0, 3).map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                    ))}
                </div>
                
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="read-more">
                    Read more <i className="fas fa-arrow-right"></i>
                </a>
                
                <div className="article-meta">
                    <span>
                        <i className="fas fa-user"></i> {article.user.name}
                    </span>
                    <span>
                        <i className="far fa-calendar"></i> {formatDate(article.published_at)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ArticleCard;