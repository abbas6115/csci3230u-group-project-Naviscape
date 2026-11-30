import { useState, useEffect } from 'react'
import { searchPlaces } from '../locations'
import SearchFilterSortControls from './SearchFilterSortControls'
import DisplayCard from './DisplayCard'
import SavedDrawer from '../SavedDrawer'

export default function HeroSection() {
    const [locations, setLocations] = useState([])
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [sortOption, setSortOption] = useState('name-ascending')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(async () => {
        setLoading(true)
        setError(null)
        try {
            const results = await searchPlaces(searchQuery, controller.signal)
            setLocations(results)
        } catch (err) {
            if (err.name !== 'AbortError') setError(err.message)
        } finally {
            if (!controller.signal.aborted) setLoading(false)
        }
    }, 350)

    return () => {
        clearTimeout(timer)
        controller.abort()
    }
}, [searchQuery])

    const categories = Array.from(
        new Set(locations.map((location) => location.categories['0']).filter(Boolean))
    )

        const filteredLocations = locations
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
            <SavedDrawer />

            {loading && <p role="status">Loading places...</p>}
            {error && <p role="alert">{error}</p>}
            {!loading && !error && (
                <DisplayCard
                    locations={filteredLocations}
                />
            )}
        </>
    )
}
