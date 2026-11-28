import LocationCard from '../LocationCard'

export default function DisplayCard({ locations, onLocationSelect }) {
    return (
        <div className="display-card">
            {locations.length > 0 ? (
                locations.map((location) => (
                    <LocationCard
                        key={location.id}
                        {...location}
                        viewOnClick={() => onLocationSelect(location)}
                    />
                ))
            ) : (
                <p>No locations found.</p>
            )}
        </div>
    )
}
