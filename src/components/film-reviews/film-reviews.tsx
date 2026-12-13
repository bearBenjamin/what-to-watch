import { ReviewItem } from '../../components/film-review-item/film-review-item';
import { type Review } from '../../types/types';

type FilmReviewsProps = {
  reviews: Review[];
}

export function FilmReviews ({reviews}: FilmReviewsProps): JSX.Element {

  const listReview = reviews.map((review) => (
    <ReviewItem key={review.id} review={review}/>
  ));

  const middleListReview = Math.ceil(listReview.length / 2);

  const firstColReviews = listReview.slice(0, middleListReview);
  const secondColReviews = listReview.slice(middleListReview);

  return (
    <div className="film-card__reviews film-card__row">
      <div className="film-card__reviews-col">{firstColReviews}</div>
      <div className="film-card__reviews-col">{secondColReviews}</div>
    </div>
  );
}
