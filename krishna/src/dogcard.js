import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DogCard.css";

function DogCard({ name, breed, age, image, description }) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);

  const dogName = name || "Companion";

  const handleAdoptClick = () => {
    navigate(`/adoption?dog=${encodeURIComponent(dogName)}`);
  };

  return (
    <article className="dog-card">
      <div className="dog-card-media">
        <img
          src={image}
          alt={name ? `${name} at DogCanine Sanctuary` : "Rescued dog at DogCanine Sanctuary"}
          loading="lazy"
        />

        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-label={
            liked
              ? `Remove ${dogName} from favorites`
              : `Save ${dogName} to favorites`
          }
          aria-pressed={liked}
          className={`dog-card-fav ${liked ? "is-liked" : ""}`}
        >
          {liked ? "❤️" : "🤍"}
        </button>

        <span className="dog-card-badge">Available</span>
      </div>

      <div className="dog-card-body">
        <h3 className="dog-card-title">{dogName}</h3>

        <div className="dog-card-tags">
          {breed && <span className="dog-tag-breed">{breed}</span>}
          {age && <span className="dog-tag-age">{age}</span>}
        </div>

        <p className="dog-card-desc">
          {description || "Looking for a safe and loving home in Surat."}
        </p>

        <button
          type="button"
          onClick={handleAdoptClick}
          className="dog-card-btn"
        >
          Adopt {dogName} →
        </button>
      </div>
    </article>
  );
}

export default DogCard;