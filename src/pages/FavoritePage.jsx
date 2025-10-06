// src/pages/FavoritePage.jsx
import { useEffect, useState } from 'react';
import { getFavorites, removeFavorite } from '../utils/favorite';
import { ResepMakanan } from '../data/makanan';
import { ResepMinuman } from '../data/minuman';

export default function FavoritePage() {
  const [favorites, setFavorites] = useState([]);
  const [favMakanan, setFavMakanan] = useState([]);
  const [favMinuman, setFavMinuman] = useState([]);
  const [search, setSearch] = useState('');

  const refreshFavorites = () => {
    const fav = getFavorites();
    setFavorites(fav);
    const makananList = Object.values(ResepMakanan.resep || {});
    setFavMakanan(makananList.filter(r => fav.includes(`makanan-${r.id}`)));
    const minumanList = Object.values(ResepMinuman.resep || {});
    setFavMinuman(minumanList.filter(r => fav.includes(`minuman-${r.id}`)));
  };

  useEffect(() => {
    refreshFavorites();
  }, []);

  const handleRemoveFavorite = (type, id) => {
    removeFavorite(type, id);
    refreshFavorites();
  };

  // Filter hasil search
  const filteredMakanan = favMakanan.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));
  const filteredMinuman = favMinuman.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 md:p-8 pb-20 md:pb-8 min-h-screen bg-gradient-to-br from-pink-50 via-white to-yellow-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-pink-700 mb-6">
          Resep Favorit Saya
        </h1>
        <input
          type="text"
          className="w-full max-w-md mb-6 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
          placeholder="Cari resep favorit..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {favorites.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500">Belum ada resep yang difavoritkan.</p>
          </div>
        )}
        {filteredMakanan.length > 0 && (
          <div className="mb-8">
            <h2 className="font-semibold text-blue-700 mb-2">Makanan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMakanan.map(recipe => (
                <div key={recipe.id} className="border rounded-xl p-3 flex items-center gap-4 bg-blue-50/40">
                  <img src={recipe.image_url} alt={recipe.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800">{recipe.name}</div>
                    <div className="text-xs text-slate-500">{recipe.ingredients.length} bahan, {recipe.steps.length} langkah</div>
                  </div>
                  <button
                    className="ml-2 px-2 py-1 text-xs rounded bg-red-100 text-red-600 hover:bg-red-200 transition"
                    onClick={() => handleRemoveFavorite('makanan', recipe.id)}
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        {filteredMinuman.length > 0 && (
          <div>
            <h2 className="font-semibold text-green-700 mb-2">Minuman</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMinuman.map(recipe => (
                <div key={recipe.id} className="border rounded-xl p-3 flex items-center gap-4 bg-green-50/40">
                  <img src={recipe.image_url} alt={recipe.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800">{recipe.name}</div>
                    <div className="text-xs text-slate-500">{recipe.ingredients.length} bahan, {recipe.steps.length} langkah</div>
                  </div>
                  <button
                    className="ml-2 px-2 py-1 text-xs rounded bg-red-100 text-red-600 hover:bg-red-200 transition"
                    onClick={() => handleRemoveFavorite('minuman', recipe.id)}
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        {filteredMakanan.length === 0 && filteredMinuman.length === 0 && favorites.length > 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500">Tidak ada resep favorit yang cocok dengan pencarian.</p>
          </div>
        )}
      </div>
    </div>
  );
}
