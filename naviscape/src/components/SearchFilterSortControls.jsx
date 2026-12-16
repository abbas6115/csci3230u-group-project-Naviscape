import React from 'react';
import { motion } from 'motion/react';

// making default values 
export default function SearchFilterSortControls({
    searchQuery,
    onSearchChange,
    selectedCategory,
    onCategoryChange,
    sortOption,
    onSortChange,
    categories = []
}) {
    `// AI-assisted - see AI-USAGE.md #<n>`
    const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All';

    function handleResetFilters() {
        onSearchChange('');
        onCategoryChange('All');
    }
    return (
        <motion.div 
            className="search-filter-sort-controls"
            intial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
        >
            <form className="search-content" action="/search" method="get">
                {/* Search Bar */}
                <label htmlFor="search-input" className="sr-only">
                    Search locations
                </label>
                <motion.input
                    id="location-search-input"
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="search-input"
                    type="text"
                    placeholder="Search locations..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </form>
            <div className='filter-dropdown-list'>
                {/* Category Filter */}
                <label htmlFor="category-filter" className="sr-only">
                    Filter by category
                </label>
                <select
                    id="category-filter-select"
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category = category.charAt(0).toUpperCase() + category.slice(1)}
                        </option>
                    ))}
                </select>

                {/* Sort Options */}
                <label htmlFor="sort-options" className="sr-only">
                    Sort locations
                </label>
                <select
                    id="sort-options-select"
                    value={sortOption}
                    onChange={(e) => onSortChange(e.target.value)}
                >
                    <option value="name-ascending">Name (A-Z)</option>
                    <option value="name-descending">Name (Z-A)</option>
                    <option value="rating-ascending">Rating (Low to High)</option>
                    <option value="rating-descending">Rating (High to Low)</option>
                </select>

                {hasActiveFilters && (
                    <button
                        type="button"
                        className="clear-filters-button"
                        onClick={handleResetFilters}
                    >
                        Reset Filters
                    </button>
                )}
            </div>
        </motion.div>
    );
}