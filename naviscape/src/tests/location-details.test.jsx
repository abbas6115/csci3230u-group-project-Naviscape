import { test, expect, vi, afterEach, beforeEach} from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import DetailsPage from '../location-details';


function renderApp(route = "/location-details/ChIJMTmTe1cwV0AR58zX8LTvEhM") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/location-details/:id" element={<DetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();

  useFavouriteStore.getState().clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});


test('the favourite turns to favourited when clicked', async () => {
  vi.stubGlobal('fetch', vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: async () => ({
        id: 'ChIJMTmTe1cwV0AR58zX8LTvEhM',
      }),
    })
  ));

  renderApp();
  const favouriteButton = await screen.findByRole('button', { name: /Add to favourites/i });
  await userEvent.click(favouriteButton);

  expect(await screen.findByRole('button', { name: /Saved to favourites/i })).toBeTruthy();

});

test('Renders page', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: async () => ({
          id: 'ChIJMTmTe1cwV0AR58zX8LTvEhM',
          displayName: { text: 'Audley Recreation Centre' },
          formattedAddress: '1955 Audley Rd, Ajax, ON L1Z 0L2, Canada',
          rating: 4.7,
          regularOpeningHours: {
            weekdayDescriptions: [
              'Monday: 6:00\u202fAM\u2009–\u200910:00\u202fPM',
              'Tuesday: 6:00\u202fAM\u2009–\u200910:00\u202fPM',
              'Wednesday: 6:00\u202fAM\u2009–\u200910:00\u202fPM',
              'Thursday: 6:00\u202fAM\u2009–\u200910:00\u202fPM',
              'Friday: 6:00\u202fAM\u2009–\u200910:00\u202fPM',
              'Saturday: 8:00\u202fAM\u2009–\u20099:00\u202fPM',
              'Sunday: 8:00\u202fAM\u2009–\u20099:00\u202fPM',
            ],
          },
          photos: 'https://example.com',
          types: ['sports_activity_location', 'point_of_interest', 'establishment'],
        }),
      })
    )
  );

  renderApp();

  // Wait for async fetch to resolve and render
  const heading = await screen.findByRole('heading', {
    level: 1,
    name: /audley recreation centre/i,
  });
  expect(heading).toBeDefined();

  // Verify details
  expect(
    screen.getByText('1955 Audley Rd, Ajax, ON L1Z 0L2, Canada')
  ).toBeDefined();
  expect(screen.getByText('sports activity location')).toBeDefined();
  expect(screen.getByText(/Monday: 6:00\s*AM\s*–\s*10:00\s*PM/)).toBeDefined();

  // Verify image, link, and buttons
  expect(
    screen.getByRole('img', { name: /audley recreation centre/i })
  ).toBeDefined();
  expect(screen.getByRole('link', { name: /all locations/i }).getAttribute('href')).toBe('/');
  expect(screen.getByRole('button', { name: /^Add to favourites$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /review/i })).toBeDefined();
});
