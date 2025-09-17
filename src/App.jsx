import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import SearchControls from './components/SearchControls'
import ArticleGrid from './components/ArticleGrid'

const App = () => {
    const [articles, setArticles] = useState([]);
    const [filteredArticles, setFilteredArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all');
    
    // Fetch articles from Dev.to API
    useEffect(() => {
        const fetchArticles = async () => {
            try {
                setLoading(true);
                const response = await fetch('https://dev.to/api/articles?per_page=20');
                
                if (!response.ok) {
                    throw new Error('Failed to fetch articles');
                }
                
                const data = await response.json();
                setArticles(data);
                setFilteredArticles(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        
        fetchArticles();
    }, []);
    
    // Filter articles based on search term and filter
    useEffect(() => {
        let result = articles;
        
        // Apply search filter
        if (searchTerm) {
            result = result.filter(article => 
                article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                article.description?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        // Apply tag filter
        if (filter !== 'all') {
            result = result.filter(article => 
                article.tag_list.includes(filter)
            );
        }
        
        setFilteredArticles(result);
    }, [searchTerm, filter, articles]);
    
    // Handle search input change
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };
    
    // Handle filter change
    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
    };
    
    // Get unique tags for filtering
    const getUniqueTags = () => {
        const allTags = articles.flatMap(article => article.tag_list);
        const uniqueTags = [...new Set(allTags)].slice(0, 5);
        return uniqueTags;
    };
    
    if (loading) {
        return (
            <div className="container">
                <div className="loading">
                    <i className="fas fa-spinner fa-spin"></i> Loading articles...
                </div>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="container">
                <div className="error">
                    <i className="fas fa-exclamation-circle"></i> Error: {error}
                </div>
            </div>
        );
    }
    
    return (
        <div>
            <Header />
            
            <div className="container">
                <SearchControls 
                    searchTerm={searchTerm}
                    onSearchChange={handleSearchChange}
                    filter={filter}
                    onFilterChange={handleFilterChange}
                    uniqueTags={getUniqueTags()}
                />
                
                <ArticleGrid articles={filteredArticles} />
            </div>
        </div>
    );
};

export default App;