import { useState } from 'react';
import { useFavouriteStore } from './stores/favourites';
import { Link } from 'react-router-dom';
import './styles/SavedDrawer.css';

export default function SavedDrawer() {
    const [open, setOpen] = useState(false);
    
    const saved = useFavouriteStore((state) => state.saved);
    const remove = useFavouriteStore((state) => state.remove);
    const clear = useFavouriteStore((state) => state.clear);

    if (saved.length === 0) return null;

    return (
        <section className="saved-drawer">
            <button className="saved-drawer-toggle" onClick={() => setOpen((p) => !p)}>
                {open ? "\u25BE" : "\u25B8"} Your location favourites ({saved.length})
            </button>
            {open && (
                <>
                    <ul className="saved-list">
                        {saved.map((loc) => (
                            <li key={loc.id} className="saved-item">
                                <img src={loc.image_link} alt={loc.name} />
                                <Link to={`/location-details/${loc.id}`}>
                                    <span className="saved-item-name">{loc.name}</span>
                                </Link>
                                <button onClick={() => remove(loc.id)} aria-label={`Remove ${loc.name}`}>&times;</button>
                            </li>
                        ))}
                    </ul>
                    <button onClick={clear}>Clear All</button>
                </>
            )}
        </section>
    );

}