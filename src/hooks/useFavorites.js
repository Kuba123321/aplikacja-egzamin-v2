import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'gallery_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem(FAVORITES_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (imageId) => {
    setFavorites((prev) =>
      prev.includes(imageId)
        ? prev.filter((id) => id !== imageId)
        : [...prev, imageId]
    );
  };

  const isFavorite = (imageId) => favorites.includes(imageId);

  return { favorites, toggleFavorite, isFavorite };
}
