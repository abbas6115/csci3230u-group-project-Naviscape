import { useState } from 'react'
import locations from '../places.json'
import SearchFilterSortControls from './SearchFilterSortControls'
import DisplayCard from './DisplayCard'

export default function HeroSection({ onLocationSelect }) {
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [sortOption, setSortOption] = useState('name-ascending')

    const categories = Array.from(
        new Set(locations.map((location) => location.categories['0']).filter(Boolean))
    )

    const filteredLocations = locations
        .filter((location) =>
            location.name
                ? location.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
                : true
        )
        .filter((location) =>
            selectedCategory === 'All' ||
            Object.values(location.categories).includes(selectedCategory)
        )
        .slice()
        .sort((a, b) => {
            if (sortOption === 'name-ascending') {
                return a.name.localeCompare(b.name)
            }
            if (sortOption === 'name-descending') {
                return b.name.localeCompare(a.name)
            }
            if (sortOption === 'rating-ascending') {
                return (a.rating || 0) - (b.rating || 0)
            }
            if (sortOption === 'rating-descending') {
                return (b.rating || 0) - (a.rating || 0)
            }
            return 0
        })

    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <h1>Welcome to Naviscape</h1>
                    <p>A brand new way to find the best places all over!</p>
                    <SearchFilterSortControls
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                        sortOption={sortOption}
                        onSortChange={setSortOption}
                        categories={categories}
                    />
                </div>
            </section>
            <DisplayCard
                locations={filteredLocations}
                onLocationSelect={onLocationSelect}
            />
        </>
    )
}
