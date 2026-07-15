import { Star } from "lucide-react";

import "./RatingStars.css";

interface RatingStarsProps {
  value: number;
  readonly?: boolean;
  onChange?: (value: number) => void;
  size?: number;
  label?: string;
}

const MAX_RATING = 5;

const RatingStars = ({ value, readonly = false, onChange, size = 20, label = "Rating" }: RatingStarsProps) => {
  const normalizedValue = Math.max(0, Math.min(MAX_RATING, Math.round(value || 0)));

  return (
    <div className={`rating-stars ${readonly ? "readonly" : "editable"}`} aria-label={`${label}: ${normalizedValue} of ${MAX_RATING}`}>
      {Array.from({ length: MAX_RATING }, (_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= normalizedValue;

        return (
          <button
            key={starValue}
            type="button"
            className={`rating-star ${isFilled ? "filled" : "empty"}`}
            onClick={() => !readonly && onChange?.(starValue)}
            disabled={readonly}
            aria-label={`${starValue} star${starValue > 1 ? "s" : ""}`}
          >
            <Star size={size} fill="currentColor" strokeWidth={1.8} />
          </button>
        );
      })}
    </div>
  );
};

export default RatingStars;
