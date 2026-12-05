import { useNavigate, generatePath } from 'react-router-dom';
import { AppRoute } from '../../const';
import { Film } from '../../types/types';

type PlayButtonProps = {
  filmId: Film['id'];
};

export function PlayButton({ filmId }: PlayButtonProps): JSX.Element {
  const navigate = useNavigate();

  const handlePlayClick = () => {
    navigate(generatePath(AppRoute.Player, { id: String(filmId) }));
  };

  return (
    <button
      className="btn btn--play film-card__button"
      type="button"
      onClick={handlePlayClick}
    >
      <svg viewBox="0 0 19 19" width={19} height={19}>
        <use xlinkHref="#play-s"></use>
      </svg>
      <span>Play</span>
    </button>
  );
}
