import { useState, useMemo } from 'react';
import FilterBar from './components/FilterBar';
import ImageCard from './components/ImageCard';
import { useFavorites } from './hooks/useFavorites';
import { categories, images } from './data/galleryData';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Wszystkie');
  const [currentView, setCurrentView] = useState('all');
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const filteredImages = useMemo(() => {
    let filtered = images;

    if (currentView === 'favorites') {
      filtered = images.filter((img) => isFavorite(img.id));
    }

    if (selectedCategory !== 'Wszystkie') {
      filtered = filtered.filter((img) => img.category === selectedCategory);
    }

    return filtered;
  }, [selectedCategory, currentView, favorites]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Galeria Zdjęć</h1>
        <p>Przeglądaj i dodawaj zdjęcia do ulubionych</p>
      </header>

      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onViewChange={setCurrentView}
        currentView={currentView}
      />

      <main className="gallery-container">
        {filteredImages.length === 0 ? (
          <div className="empty-state">
            <p>
              {currentView === 'favorites'
                ? 'Nie masz jeszcze żadnych ulubionych zdjęć'
                : 'Brak zdjęć w tej kategorii'}
            </p>
          </div>
        ) : (
          <div className="gallery-grid">
            {filteredImages.map((image) => (
              <ImageCard
                key={image.id}
                image={image}
                isFavorite={isFavorite(image.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Wyświetlono {filteredImages.length} z {images.length} zdjęć
          {currentView === 'favorites' && ` | Ulubione: ${favorites.length}`}
        </p>
      </footer>
    </div>
  );
}

export default App;
