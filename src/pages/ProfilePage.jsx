// src/pages/ProfilePage.jsx
import { useEffect, useState } from 'react';
import { getFavorites } from '../utils/favorite';
import { ResepMakanan } from '../data/makanan';
import { ResepMinuman } from '../data/minuman';

export default function ProfilePage() {
  const [favorites, setFavorites] = useState([]);
  const [favMakanan, setFavMakanan] = useState([]);
  const [favMinuman, setFavMinuman] = useState([]);
  const [pageMakanan, setPageMakanan] = useState(1);
  const [pageMinuman, setPageMinuman] = useState(1);
  const perPage = 3;

  useEffect(() => {
    const fav = getFavorites();
    setFavorites(fav);
    // Cari resep makanan favorit
    const makananList = Object.values(ResepMakanan.resep || {});
    setFavMakanan(makananList.filter(r => fav.includes(`makanan-${r.id}`)));
    // Cari resep minuman favorit
    const minumanList = Object.values(ResepMinuman.resep || {});
    setFavMinuman(minumanList.filter(r => fav.includes(`minuman-${r.id}`)));
  }, []);

  return (
    <div className="p-4 md:p-8 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Profile Pengguna
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <p className="text-gray-600 mb-2">
            Konten halaman profile akan diisi di sini...
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Resep Favorit</h2>
          {favorites.length === 0 && (
            <p className="text-gray-500">Belum ada resep yang difavoritkan.</p>
          )}
          {favMakanan.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-blue-700 mb-2">Makanan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favMakanan.slice((pageMakanan-1)*perPage, pageMakanan*perPage).map(recipe => (
                  <div key={recipe.id} className="border rounded-xl p-3 flex items-center gap-4 bg-blue-50/40">
                    <img src={recipe.image_url} alt={recipe.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div>
                      <div className="font-semibold text-slate-800">{recipe.name}</div>
                      <div className="text-xs text-slate-500">{recipe.ingredients.length} bahan, {recipe.steps.length} langkah</div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Pagination makanan */}
              {favMakanan.length > perPage && (
                <div className="flex justify-center mt-4 gap-2">
                  <button
                    className="px-3 py-1 rounded bg-gray-100 text-gray-700 disabled:opacity-50"
                    onClick={() => setPageMakanan(pageMakanan-1)}
                    disabled={pageMakanan === 1}
                  >Sebelumnya</button>
                  <span className="px-2 text-sm">Halaman {pageMakanan} dari {Math.ceil(favMakanan.length/perPage)}</span>
                  <button
                    className="px-3 py-1 rounded bg-gray-100 text-gray-700 disabled:opacity-50"
                    onClick={() => setPageMakanan(pageMakanan+1)}
                    disabled={pageMakanan === Math.ceil(favMakanan.length/perPage)}
                  >Berikutnya</button>
                </div>
              )}
            </div>
          )}
          {favMinuman.length > 0 && (
            <div>
              <h3 className="font-semibold text-green-700 mb-2">Minuman</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favMinuman.slice((pageMinuman-1)*perPage, pageMinuman*perPage).map(recipe => (
                  <div key={recipe.id} className="border rounded-xl p-3 flex items-center gap-4 bg-green-50/40">
                    <img src={recipe.image_url} alt={recipe.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div>
                      <div className="font-semibold text-slate-800">{recipe.name}</div>
                      <div className="text-xs text-slate-500">{recipe.ingredients.length} bahan, {recipe.steps.length} langkah</div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Pagination minuman */}
              {favMinuman.length > perPage && (
                <div className="flex justify-center mt-4 gap-2">
                  <button
                    className="px-3 py-1 rounded bg-gray-100 text-gray-700 disabled:opacity-50"
                    onClick={() => setPageMinuman(pageMinuman-1)}
                    disabled={pageMinuman === 1}
                  >Sebelumnya</button>
                  <span className="px-2 text-sm">Halaman {pageMinuman} dari {Math.ceil(favMinuman.length/perPage)}</span>
                  <button
                    className="px-3 py-1 rounded bg-gray-100 text-gray-700 disabled:opacity-50"
                    onClick={() => setPageMinuman(pageMinuman+1)}
                    disabled={pageMinuman === Math.ceil(favMinuman.length/perPage)}
                  >Berikutnya</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}