import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/app/app';
import { promoFilm, films } from './mock/films';
import { mockReviews } from './mock/reviews';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <React.StrictMode>
    <App infoPromo={promoFilm} films={films} reviews={mockReviews} />
  </React.StrictMode>,
);
