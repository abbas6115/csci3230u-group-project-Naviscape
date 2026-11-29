import { test, expect, vi, beforeEach, afterEach } from 'vitest';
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

  const favouriteButton = await screen.findByRole('button', { name: /favourite/i });
  await userEvent.click(favouriteButton);

  expect(await screen.findByRole('button', { name: /favourited/i })).toBeTruthy();

  vi.unstubAllGlobals();
});
