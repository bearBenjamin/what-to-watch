import { useState, MouseEvent } from 'react';
import { FilmTab } from '../../const';
import { Film, Review } from '../../types/types';
import { FilmDetails } from '../film-details/film-details';
import { FilmOverview } from '../film-overview/film-overview';
import { FilmReviews } from '../film-reviews/film-reviews';

type TabProps = {
  film: Film;
  reviews: Review[];
}

export function Tab ({film, reviews}: TabProps): JSX.Element {
  const [activeTab, setActiveTab] = useState<FilmTab>(FilmTab.Overview);

  const handleClick = (evt: MouseEvent<HTMLAnchorElement>, tab: FilmTab) => {
    evt.preventDefault();
    setActiveTab(tab);
  };

  const listTab = Object.values(FilmTab).map((tab) => (
    <li className={`film-nav__item ${activeTab === tab ? 'film-nav__item--active' : ''}`} key={tab}>
      <a href="#" className="film-nav__link" onClick={(evt) => handleClick(evt, tab)}>{tab}</a>
    </li>
  ));

  const filmTabContent = () => {
    switch(activeTab) {
      case FilmTab.Overview:
        return <FilmOverview film={film} />;

      case FilmTab.Details:
        return <FilmDetails film={film} />;

      case FilmTab.Reviews:
        return <FilmReviews reviews={reviews} />;

      default:
        return <FilmOverview film={film} />;
    }
  };

  return (
    <div className="film-card__desc">
      <nav className="film-nav film-card__nav">
        <ul className="film-nav__list">
          {listTab}
        </ul>
      </nav>
      {filmTabContent()}
    </div>
  );
}
