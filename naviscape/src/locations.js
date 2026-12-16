export const PLACESAPI = "https://places.googleapis.com/v1/places"
export const API_KEY = import.meta.env.VITE_api_key

// TTL cache for searchPlaces results (in-memory, per session)
const SEARCH_CACHE_TTL_MS = 5 * 60 * 1000;
const searchCache = new Map();

function normalizeQueryKey(query) {
    return (query.trim() || "popular places in Toronto").toLowerCase();
}

export function clearSearchCache() {
    searchCache.clear();
}

function getImageLink(photoName, maxWidthPx = 800) {
  return `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=${maxWidthPx}&key=${encodeURIComponent(API_KEY)}`;
}

export function toLocation(place){
    const primaryImage = place.photos?.[0];
    const editType = place.types?.map((type)=>type.replaceAll('_',' '))
    const reviews = place.reviews?.map((review) => ({
        author: review.authorAttribution?.displayName ?? 'Anonymous',
        authorPhoto: review.authorAttribution?.photoUri ?? null,
        rating: review.rating ?? null,
        text: review.text?.text ?? '',
        time: review.relativePublishTimeDescription ?? '',
    })) ?? []

    return{
        id: place.id,
        name: place.displayName?.text ?? 'Unknown Place',
        address: place.formattedAddress ?? '',
        rating: place.rating ?? null,
        open_hours: place.regularOpeningHours?.weekdayDescriptions ?? [],
        image_link: primaryImage ? getImageLink(primaryImage.name, 800) : null,
        types: editType ?? [],
        reviews,
        categories: (editType ?? []).reduce((acc, cat, idx) => {
            acc[String(idx)] = cat;
            return acc;
        }, {}),
        coords: place.location ? { lat: place.location.latitude, lng: place.location.longitude }: null,
    }
}

export async function searchPlaces(query, signal) {
    const textQuery = query.trim() || "popular places in Toronto";
    const cacheKey = normalizeQueryKey(query);
    const cached = searchCache.get(cacheKey);

    if (cached) {
        if (Date.now() - cached.cachedAt < SEARCH_CACHE_TTL_MS) {
            return cached.results.slice();
        }
        searchCache.delete(cacheKey);
    }

    const response = await fetch(`${PLACESAPI}:searchText`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": API_KEY,
            "X-Goog-FieldMask":
                "places.id,places.displayName,places.formattedAddress,places.rating,places.types,places.photos,places.regularOpeningHours",
        },
        body: JSON.stringify({
            textQuery,
            maxResultCount: 12,
        }),
        signal,
    });

    if (!response.ok) {
        throw new Error(`Google Places search failed (${response.status})`);
    }

    const data = await response.json();
    const mappedResults = (data.places ?? []).map(toLocation);

    if (!signal?.aborted) {
        searchCache.set(cacheKey, {
            results: mappedResults,
            cachedAt: Date.now(),
        });
    }

    return mappedResults;
}