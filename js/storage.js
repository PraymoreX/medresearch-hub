
const FAVORITES_KEY = "medresearch-favorites";

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveFavorite(item) {
  const favorites = getFavorites();

  const exists = favorites.some(
    favorite => favorite.id === item.id && favorite.type === item.type
  );

  if (exists) return false;

  favorites.push(item);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

  return true;
}

export function removeFavorite(id, type) {
  const favorites = getFavorites().filter(
    item => !(item.id === id && item.type === type)
  );

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function getRecentSearches() {
  try {
    return JSON.parse(localStorage.getItem("medresearch-recent")) || [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(query) {
  const searches = getRecentSearches().filter(
    item => item.toLowerCase() !== query.toLowerCase()
  );

  searches.unshift(query);

  localStorage.setItem(
    "medresearch-recent",
    JSON.stringify(searches.slice(0, 8))
  );
}

export function clearRecentSearches() {
  localStorage.removeItem("medresearch-recent");
}