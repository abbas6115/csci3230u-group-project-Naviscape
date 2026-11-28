import SearchFilterSortControls from './SearchFilterSortControls'

export default function HeroSection({
    searchQuery,
    onSearchChange,
    selectedCategory,
    onCategoryChange,
    sortOption,
    onSortChange,
    categories,
}) {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Welcome to Naviscape</h1>
                <p>A brand new way to find the best places all over!</p>
                <SearchFilterSortControls
                    searchQuery={searchQuery}
                    onSearchChange={onSearchChange}
                    selectedCategory={selectedCategory}
                    onCategoryChange={onCategoryChange}
                    sortOption={sortOption}
                    onSortChange={onSortChange}
                    categories={categories}
                />
            </div>
        </section>
    )
}
