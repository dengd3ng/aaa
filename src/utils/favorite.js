// utils/favorite.js


// Format id: `${type}-${id}`
export function getFavorites() {
  const fav = localStorage.getItem('favorites');
  return fav ? JSON.parse(fav) : [];
}

export function addFavorite(type, id) {
  const key = `${type}-${id}`;
  const fav = getFavorites();
  if (!fav.includes(key)) {
    fav.push(key);
    localStorage.setItem('favorites', JSON.stringify(fav));
  }
}

export function removeFavorite(type, id) {
  const key = `${type}-${id}`;
  const fav = getFavorites();
  const newFav = fav.filter(favId => favId !== key);
  localStorage.setItem('favorites', JSON.stringify(newFav));
}

export function isFavorite(type, id) {
  const key = `${type}-${id}`;
  const fav = getFavorites();
  return fav.includes(key);
}
