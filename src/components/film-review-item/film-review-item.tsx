import { type Review } from '../../types/types';
import { getDateTime, getDateHuman } from '../../utils/utils';

type ReviewItemProps = {
  review: Review;
}

export function ReviewItem ({review}: ReviewItemProps): JSX.Element {
  const { comment, user, rating, date} = review;

  const dateTime = getDateTime(date);
  const dateHuman = getDateHuman(date);

  return (
    <div className="review">
      <blockquote className="review__quote">
        <p className="review__text">{comment}</p>

        <footer className="review__details">
          <cite className="review__author">{user.name}</cite>
          <time className="review__date" dateTime={dateTime}>{dateHuman}</time>
        </footer>
      </blockquote>

      <div className="review__rating">{rating.toFixed(1)}</div>
    </div>
  );
}
