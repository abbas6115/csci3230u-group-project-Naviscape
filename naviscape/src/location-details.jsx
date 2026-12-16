import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import './styles/detailsPage.css'
import { PLACESAPI, toLocation, API_KEY } from './locations';
import { useReviewStore } from './features/reviews/reviewStore';

const EMPTY_COMMENTS = [];
import { useFavouriteStore, useIsFavourite } from './stores/favourites.js';
import MapContainer from './map.jsx';


export default function DetailsPage() {
    const { id } = useParams();
    const [location, setLocation] = useState(null);
    const [loadStatus, setLoadStatus] = useState('loading');
    const [author, setAuthor] = useState('');
    const [commentText, setCommentText] = useState('');
    const [formError, setFormError] = useState('');
    const userComments = useReviewStore((state) => state.commentsByLocation[id] ?? EMPTY_COMMENTS);
    const addComment = useReviewStore((state) => state.addComment);

    const isFavourite = useIsFavourite(id);
    const toggle = useFavouriteStore((state) => state.toggle);

    function handleCommentSubmit(event) {
        event.preventDefault();
        const trimmedAuthor = author.trim();
        const trimmedText = commentText.trim();

        if (!trimmedAuthor || !trimmedText) {
            setFormError('Please enter your name and review.');
            return;
        }

        addComment(id, {
            id: crypto.randomUUID(),
            author: trimmedAuthor,
            text: trimmedText,
            createdAt: new Date().toISOString(),
        });
        setAuthor('');
        setCommentText('');
        setFormError('');
    }

    useEffect(() => {
        setLoadStatus('loading');
        const controller = new AbortController();

        fetch(`${PLACESAPI}/${id}`, {
            signal: controller.signal,
            headers: {
                'X-Goog-Api-Key': API_KEY,
                'X-Goog-FieldMask': 'id,displayName,formattedAddress,rating,regularOpeningHours,photos,types,reviews,location',
            },
        })
            .then((response) => {
                if (response.status === 404 || response.status === 400) return null;
                if (!response.ok) throw new Error(`HTTP Response: ${response.status}`);
                return response.json();
            })
            .then((data) => {
                setLocation(data ? toLocation(data) : null);
                setLoadStatus('ok');
            })
            .catch((error) => {
                if (error.name === 'AbortError') return;

                console.error(error);
                setLoadStatus('error');
            });

        return () => controller.abort();
    }, [id]);

    if (loadStatus === 'loading') return <p>Loading location...</p>;
    if (loadStatus === 'error') return <p>Could not load the location. <Link to="/">Back</Link></p>;
    if (!location) return <p className="location-missing">No such location. <Link to="/">Back</Link></p>;
    
    return (
        <div className="location-page">
            <div className="item-details-body">
                <Link className="back-button" to="/">
                    <span aria-hidden="true">←</span> All locations
                </Link>
                <section className="attraction-details">
                    <div className="location-hero">
                        <motion.div 
                            className="location-image-frame"
                            initial={{ opacity: 0, scale: 1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                        >
                            {location.image_link ? (
                                <img src={location.image_link} alt={location.name} />
                            ) : (
                                <div className="location-image-placeholder">A place to explore</div>
                            )}
                        </motion.div>

                        <motion.div 
                            className="location-overview"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
                        >
                            <p className="location-kicker">Explore Naviscape</p>
                            <h1 className="attraction-name">{location.name}</h1>
                            <p className="location-address">
                                {/* <span aria-hidden="true">⌖</span> */}
                                {location.address || 'Address unavailable'}
                            </p>
                            {location.rating !== null && (
                                <div className="location-rating">
                                    <span className="location-rating-stars" aria-label={`${location.rating} out of 5 stars`}>
                                        {'★'.repeat(Math.round(location.rating))}
                                        {'☆'.repeat(5 - Math.round(location.rating))}
                                    </span>
                                    <strong>{location.rating.toFixed(1)}</strong>
                                    <span>Google rating</span>
                                </div>
                            )}
                            <motion.button
                                className={`favourite-button${isFavourite ? ' is-favourite' : ''}`}
                                type="button"
                                aria-pressed={isFavourite}
                                whileTap={{ scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                onClick={() => toggle(location)}
                            >
                                {isFavourite ? 'Saved to Favourites' : 'Add to Favourites'}
                            </motion.button>
                        </motion.div>
                    </div>

                    <div className="location-facts">
                        <section className="location-categories" aria-labelledby="location-categories-title">
                            <h2 id="location-categories-title">About this place</h2>
                            {location.types.length > 0 ? (
                                <ul className="category-list">
                                    {location.types.map((type) => <li key={type}>{type}</li>)}
                                </ul>
                            ) : (
                                <p className="muted-copy">No categories available.</p>
                            )}
                        </section>
                        <section className="location-hours" aria-labelledby="location-hours-title">
                            <h2 id="location-hours-title">Opening hours</h2>
                            {location.open_hours.length > 0 ? (
                                <ul className="open-hours">
                                    {location.open_hours.map((day) => <li key={day}>{day}</li>)}
                                </ul>
                            ) : (
                                <p className="muted-copy">Hours are not available.</p>
                            )}
                        </section>
                    </div>

                    <MapContainer location={location}/>

                    <section id="location-reviews" className="location-reviews" aria-labelledby="location-reviews-title">
                        <div className="reviews-toolbar">
                            <div>
                                <p className="location-kicker">What visitors think</p>
                                <h2 id="location-reviews-title">
                                    {location.reviews.length + userComments.length}{' '}
                                    {location.reviews.length + userComments.length === 1 ? 'Review' : 'Reviews'}
                                </h2>
                            </div>
                        </div>
                        <form className="review-submission" onSubmit={handleCommentSubmit}>
                            <div className="review-form-fields">
                                <label htmlFor="review-author">Your name</label>
                                <input
                                    id="review-author"
                                    type="text"
                                    maxLength={40}
                                    value={author}
                                    onChange={(event) => setAuthor(event.target.value)}
                                    required
                                />
                                <label htmlFor="review-text">Share your experience</label>
                                <textarea
                                    id="review-text"
                                    maxLength={500}
                                    rows={4}
                                    value={commentText}
                                    onChange={(event) => setCommentText(event.target.value)}
                                    required
                                />
                            </div>
                            {formError && <p className="review-form-error" role="alert">{formError}</p>}
                            <motion.button type="submit" whileTap={{ scale: 0.96 }} transition={{ duration: 0.15 }}>Post review</motion.button>
                            <small>Your review is saved in this browser and is not publicly shared.</small>
                        </form>

                        {userComments.map((comment) => (
                            <motion.article 
                                className="location-review" 
                                key={comment.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                            >
                                <div className="review-avatar review-avatar-fallback" aria-hidden="true">
                                    {comment.author.charAt(0).toUpperCase()}
                                </div>
                                <div className="review-content">
                                    <div className="review-heading">
                                        <strong>{comment.author}</strong>
                                        <span className="review-badge">Saved in this browser</span>
                                        <small>{new Date(comment.createdAt).toLocaleDateString()}</small>
                                    </div>
                                    <p>{comment.text}</p>
                                </div>
                            </motion.article>
                        ))}
                        {location.reviews.length > 0 ? (
                            location.reviews.map((review, index) => (
                                <article className="location-review" key={`${review.author}-${index}`}>
                                    {review.authorPhoto ? (
                                        <img
                                            className="review-avatar"
                                            src={review.authorPhoto}
                                            alt=""
                                        />
                                    ) : (
                                        <div className="review-avatar review-avatar-fallback" aria-hidden="true">
                                            {review.author.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <div className="review-content">
                                        <div className="review-heading">
                                            <strong>{review.author}</strong>
                                            {review.time && <small>{review.time}</small>}
                                        </div>
                                        {review.rating !== null && (
                                            <div className="review-rating" aria-label={`${review.rating} out of 5 stars`}>
                                                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                            </div>
                                        )}
                                        {review.text && <p>{review.text}</p>}
                                    </div>
                                </article>
                            ))
                        ) : location.reviews.length + userComments.length === 0 ? (
                            <p>No reviews available for this location.</p>
                        ) : null}
                    </section>
                </section>
            </div>
        </div>
    )
}
