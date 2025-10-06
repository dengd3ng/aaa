// src/pages/ResepPage.jsx
import { useState, useEffect } from 'react';
import { ResepMakanan } from '../data/makanan';
import { ResepMinuman } from '../data/minuman';
import RecipeGridMakanan from '../components/makanan/RecipeGrid';
import RecipeGridMinuman from '../components/minuman/RecipeGrid';


export default function ResepPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMakanan, setFilteredMakanan] = useState([]);
  const [filteredMinuman, setFilteredMinuman] = useState([]);
  const [pageMakanan, setPageMakanan] = useState(1);
  const [pageMinuman, setPageMinuman] = useState(1);
  const perPage = 3;

  const allMakanan = Object.values(ResepMakanan.resep);
  const allMinuman = Object.values(ResepMinuman.resep);

  useEffect(() => {
    const filter = () => {
      if (searchQuery.trim() === '') {
        setFilteredMakanan(allMakanan);
        setFilteredMinuman(allMinuman);
      } else {
        const lowercasedQuery = searchQuery.toLowerCase();
        setFilteredMakanan(
          allMakanan.filter(recipe => recipe.name.toLowerCase().includes(lowercasedQuery))
        );
        setFilteredMinuman(
          allMinuman.filter(recipe => recipe.name.toLowerCase().includes(lowercasedQuery))
        );
      }
    };
    filter();
    setPageMakanan(1); // Reset to first page on search
    setPageMinuman(1);
  }, [searchQuery]);

  // Pagination helpers
  const totalPagesMakanan = Math.ceil(filteredMakanan.length / perPage);
  const totalPagesMinuman = Math.ceil(filteredMinuman.length / perPage);
  const pagedMakanan = filteredMakanan.slice((pageMakanan-1)*perPage, pageMakanan*perPage);
  const pagedMinuman = filteredMinuman.slice((pageMinuman-1)*perPage, pageMinuman*perPage);

  // Attractive button classes
  const btnBase =
    'inline-flex items-center px-3 py-1.5 rounded-lg shadow transition-all font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2';
  const btnActive =
    'bg-gradient-to-r from-blue-500 to-blue-400 text-white ring-blue-400';
  const btnInactive =
    'bg-white text-blue-700 border border-blue-300 hover:bg-blue-50';
  const btnDisabled = 'opacity-50 cursor-not-allowed';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <input
          type="text"
          className="w-full max-w-lg mb-8 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          placeholder="Cari resep makanan atau minuman..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Makanan</h2>
          <p className="text-center text-slate-500 max-w-2xl mx-auto mb-8">
            Temukan inspirasi masakan Nusantara favoritmu. Dari hidangan utama hingga camilan, semua ada di sini.
          </p>
          <RecipeGridMakanan recipes={pagedMakanan} />
          {/* Pagination for Makanan */}
          {totalPagesMakanan > 1 && (
            <div className="flex justify-center mt-6 gap-2 flex-wrap">
              <button
                className={`${btnBase} ${btnInactive} ${pageMakanan === 1 ? btnDisabled : ''}`}
                onClick={() => setPageMakanan(pageMakanan-1)}
                disabled={pageMakanan === 1}
                aria-label="Sebelumnya"
              >
                &larr;
              </button>
              {Array.from({ length: totalPagesMakanan }, (_, i) => (
                <button
                  key={i+1}
                  className={`${btnBase} ${pageMakanan === i+1 ? btnActive : btnInactive}`}
                  onClick={() => setPageMakanan(i+1)}
                  aria-current={pageMakanan === i+1 ? 'page' : undefined}
                >
                  {i+1}
                </button>
              ))}
              <button
                className={`${btnBase} ${btnInactive} ${pageMakanan === totalPagesMakanan ? btnDisabled : ''}`}
                onClick={() => setPageMakanan(pageMakanan+1)}
                disabled={pageMakanan === totalPagesMakanan}
                aria-label="Berikutnya"
              >
                &rarr;
              </button>
            </div>
          )}
        </section>
        <section>
          <h2 className="text-2xl font-bold text-green-700 mb-4">Minuman</h2>
          <p className="text-center text-slate-500 max-w-2xl mx-auto mb-8">
            Temukan minuman segar, hangat, dan kekinian. Mulai dari kopi hingga jus buah, semua ada di sini.
          </p>
          <RecipeGridMinuman recipes={pagedMinuman} />
          {/* Pagination for Minuman */}
          {totalPagesMinuman > 1 && (
            <div className="flex justify-center mt-6 gap-2 flex-wrap">
              <button
                className={`${btnBase} ${btnInactive} ${pageMinuman === 1 ? btnDisabled : ''}`}
                onClick={() => setPageMinuman(pageMinuman-1)}
                disabled={pageMinuman === 1}
                aria-label="Sebelumnya"
              >
                &larr;
              </button>
              {Array.from({ length: totalPagesMinuman }, (_, i) => (
                <button
                  key={i+1}
                  className={`${btnBase} ${pageMinuman === i+1 ? btnActive : btnInactive}`}
                  onClick={() => setPageMinuman(i+1)}
                  aria-current={pageMinuman === i+1 ? 'page' : undefined}
                >
                  {i+1}
                </button>
              ))}
              <button
                className={`${btnBase} ${btnInactive} ${pageMinuman === totalPagesMinuman ? btnDisabled : ''}`}
                onClick={() => setPageMinuman(pageMinuman+1)}
                disabled={pageMinuman === totalPagesMinuman}
                aria-label="Berikutnya"
              >
                &rarr;
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
