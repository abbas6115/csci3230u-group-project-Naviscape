import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useReviewStore = create(
    persist(
        (set) => ({
            commentsByLocation: {},
            addComment: (locationId, comment) => set((state) => ({
                commentsByLocation: {
                    ...state.commentsByLocation,
                    [locationId]: [
                        ...(state.commentsByLocation[locationId] ?? []),
                        comment,
                    ],
                },
            })),
        }),
        { name: 'naviscape-location-comments'},
    ),
);