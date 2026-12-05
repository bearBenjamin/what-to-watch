import { Fragment, useState, ChangeEvent } from 'react';
import { MIN_REVIEW_LENGTH, MAX_REVIEW_LENGTH, RATING_STARS } from '../../const';

export function FormReview(): JSX.Element {
  const [userReview, setUserReview] = useState({ review: '', rating: 0 });

  const handleFieldChange = (
    evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = evt.target;

    setUserReview({
      ...userReview,
      [name]: name === 'rating' ? Number(value) : value,
    });
  };

  const isDisabled =
    userReview.rating === 0 ||
    userReview.review.trim().length < MIN_REVIEW_LENGTH ||
    userReview.review.trim().length > MAX_REVIEW_LENGTH;

  const listRatingStar = RATING_STARS.map((star) => (
    <Fragment key={star}>
      <input
        className="rating__input"
        id={`star-${star}`}
        type="radio"
        name="rating"
        value={star}
        checked={userReview.rating === star}
        onChange={handleFieldChange}
      />
      <label className="rating__label" htmlFor={`star-${star}`}>
        Rating {star}
      </label>
    </Fragment>
  ));

  return (
    <form action="#" className="add-review__form">
      <div className="rating">
        <div className="rating__stars">{listRatingStar}</div>
      </div>

      <div className="add-review__text">
        <textarea
          className="add-review__textarea"
          name="review"
          id="review-text"
          placeholder="Review text"
          value={userReview.review}
          onChange={handleFieldChange}
        />
        <div className="add-review__submit">
          <button
            className="add-review__btn"
            type="submit"
            disabled={isDisabled}
          >
            Post
          </button>
        </div>
      </div>
    </form>
  );
}
