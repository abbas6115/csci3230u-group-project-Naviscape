import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useFavouriteStore,useFavouriteCount,useIsFavourite } from '../stores/favourites';

const mockItem1 = { id: '1', name: 'Audley Rec' };
const mockItem2 = { id: '2', name: 'Aleppo' };

describe('useFavouriteStore', () => {
    beforeEach(() => {
        // Reset Zustand state and clear persisted localStorage before each test
        localStorage.clear();
        act(() => {
            useFavouriteStore.setState({ saved: [] });
        });
    });

    it('initializes with an empty saved array', () => {
        expect(useFavouriteStore.getState().saved).toEqual([]);
    });

    it('adds an item via toggle when it is not saved', () => {
        act(() => {
            useFavouriteStore.getState().toggle(mockItem1);
        });

        expect(useFavouriteStore.getState().saved).toEqual([mockItem1]);
    });

    it('removes an item via toggle when it is already saved', () => {
        act(() => {
            useFavouriteStore.getState().toggle(mockItem1);
            useFavouriteStore.getState().toggle(mockItem1);
        });

        expect(useFavouriteStore.getState().saved).toEqual([]);
    });

    it('removes a specific item by id via remove', () => {
        act(() => {
            useFavouriteStore.getState().toggle(mockItem1);
            useFavouriteStore.getState().toggle(mockItem2);
            useFavouriteStore.getState().remove('1');
        });

        expect(useFavouriteStore.getState().saved).toEqual([mockItem2]);
    });

    it('empties all saved items via clear', () => {
        act(() => {
            useFavouriteStore.getState().toggle(mockItem1);
            useFavouriteStore.getState().toggle(mockItem2);
            useFavouriteStore.getState().clear();
        });

        expect(useFavouriteStore.getState().saved).toEqual([]);
    });

    it('persists state to localStorage under the configured key', () => {
        act(() => {
            useFavouriteStore.getState().toggle(mockItem1);
        });

        const stored = JSON.parse(localStorage.getItem('recipe-browser:favourites'));
        expect(stored.state.saved).toEqual([mockItem1]);
    });

    describe('Selector Hooks', () => {
        it('useIsFavourite returns true only when item id is saved', () => {
            const { result } = renderHook(() => useIsFavourite('1'));
            expect(result.current).toBe(false);

            act(() => {
                useFavouriteStore.getState().toggle(mockItem1);
            });
            expect(result.current).toBe(true);

            act(() => {
                useFavouriteStore.getState().remove('1');
            });
            expect(result.current).toBe(false);
        });

        it('useFavouriteCount tracks the number of saved items', () => {
            const { result } = renderHook(() => useFavouriteCount());
            expect(result.current).toBe(0);

            act(() => {
                useFavouriteStore.getState().toggle(mockItem1);
                useFavouriteStore.getState().toggle(mockItem2);
            });
            expect(result.current).toBe(2);
        });
    });
});
