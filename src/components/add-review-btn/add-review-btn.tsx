import { useNavigate, generatePath } from 'react-router-dom';
import { AppRoute } from '../../const';
import { Film } from '../../types/types';

type AddReviewBtnProps = {
  filmId: Film['id'];
}

export function AddReviewBtn ({filmId}: AddReviewBtnProps): JSX.Element {
  const navigate = useNavigate();

  const handleAddReviewClick = () => {
    navigate(generatePath(AppRoute.AddReview, { id: String(filmId) }));
  };

  return (
    <span onClick={handleAddReviewClick} className="btn film-card__button">Add review</span>
  );
}
