import { useState } from 'react';

function ImageCard({ image, isFavorite, onToggleFavorite }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="image-card">
      <div className="image-container">
        {!isLoaded && <div className="image-skeleton"></div>}
        <img
          src={image.url}
          alt={image.title}
          onLoad={() => setIsLoaded(true)}
          style={{ display: isLoaded ? 'block' : 'none' }}
        />
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(image.id)}
          aria-label={isFavorite ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
      <div className="image-info">
        <h3>{image.title}</h3>
        <span className="category-badge">{image.category}</span>
      </div>
    </div>
  );
}

export default ImageCard;
