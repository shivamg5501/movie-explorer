/**
 * Local Storage Utilities
 * Handles favorites and watch later functionality
 */

const FAVORITES_KEY = 'movie_explorer_favorites';
const WATCH_LATER_KEY = 'movie_explorer_watch_later';

/**
 * Get favorites from local storage
 */
export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
};

/**
 * Add movie to favorites
 */
export const addToFavorites = (movie) => {
  try {
    const favorites = getFavorites();
    const exists = favorites.find(fav => fav._id === movie._id);
    
    if (!exists) {
      favorites.push(movie);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return false;
  }
};

/**
 * Remove movie from favorites
 */
export const removeFromFavorites = (movieId) => {
  try {
    const favorites = getFavorites();
    const filtered = favorites.filter(fav => fav._id !== movieId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return false;
  }
};

/**
 * Check if movie is in favorites
 */
export const isFavorite = (movieId) => {
  const favorites = getFavorites();
  return favorites.some(fav => fav._id === movieId);
};

/**
 * Get watch later list from local storage
 */
export const getWatchLater = () => {
  try {
    const watchLater = localStorage.getItem(WATCH_LATER_KEY);
    return watchLater ? JSON.parse(watchLater) : [];
  } catch (error) {
    console.error('Error getting watch later:', error);
    return [];
  }
};

/**
 * Add movie to watch later
 */
export const addToWatchLater = (movie) => {
  try {
    const watchLater = getWatchLater();
    const exists = watchLater.find(item => item._id === movie._id);
    
    if (!exists) {
      watchLater.push(movie);
      localStorage.setItem(WATCH_LATER_KEY, JSON.stringify(watchLater));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error adding to watch later:', error);
    return false;
  }
};

/**
 * Remove movie from watch later
 */
export const removeFromWatchLater = (movieId) => {
  try {
    const watchLater = getWatchLater();
    const filtered = watchLater.filter(item => item._id !== movieId);
    localStorage.setItem(WATCH_LATER_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error removing from watch later:', error);
    return false;
  }
};

/**
 * Check if movie is in watch later
 */
export const isInWatchLater = (movieId) => {
  const watchLater = getWatchLater();
  return watchLater.some(item => item._id === movieId);
};

/**
 * Clear all favorites
 */
export const clearFavorites = () => {
  localStorage.removeItem(FAVORITES_KEY);
};

/**
 * Clear all watch later
 */
export const clearWatchLater = () => {
  localStorage.removeItem(WATCH_LATER_KEY);
};
