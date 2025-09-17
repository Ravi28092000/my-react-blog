const SearchControls = ({ searchTerm, onSearchChange, filter, onFilterChange, uniqueTags }) => {
    return (
        <div className="controls">
            <div className="search-box">
                <input 
                    type="text" 
                    placeholder="Search articles..." 
                    value={searchTerm}
                    onChange={onSearchChange}
                />
                <button>
                    <i className="fas fa-search"></i>
                </button>
            </div>
            
            <div className="filters">
                <button 
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => onFilterChange('all')}
                >
                    All
                </button>
                
                {uniqueTags.map(tag => (
                    <button 
                        key={tag}
                        className={`filter-btn ${filter === tag ? 'active' : ''}`}
                        onClick={() => onFilterChange(tag)}
                    >
                        #{tag}
                    </button>
                ))}
            </div>
        </div>
    );
};
export default SearchControls;
