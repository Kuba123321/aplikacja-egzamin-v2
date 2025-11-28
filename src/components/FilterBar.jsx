function FilterBar({ categories, selectedCategory, onCategoryChange, onViewChange, currentView }) {
  return (
    <div className="filter-bar">
      <div className="category-filters">
        <button
          className={`filter-btn ${selectedCategory === 'Wszystkie' ? 'active' : ''}`}
          onClick={() => onCategoryChange('Wszystkie')}
        >
          Wszystkie
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="view-toggle">
        <button
          className={`view-btn ${currentView === 'all' ? 'active' : ''}`}
          onClick={() => onViewChange('all')}
        >
          Galeria
        </button>
        <button
          className={`view-btn ${currentView === 'favorites' ? 'active' : ''}`}
          onClick={() => onViewChange('favorites')}
        >
          Ulubione
        </button>
      </div>
    </div>
  );
}

export default FilterBar;
