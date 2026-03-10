import React from 'react';

const poster = '/assets/generated/almonds-info-poster.dim_794x1123.jpg';
const menuCard = '/assets/generated/almonds-menu-card.dim_794x1123.jpg';

export default function AlmondsPage() {
  return (
    <div className="min-h-screen bg-amber-50 py-10 px-4">
      <h1 className="text-3xl font-bold text-center text-amber-900 mb-2">Almond Nutrition Assignment</h1>
      <p className="text-center text-amber-700 mb-10 text-sm">Right-click on any image and select "Save image as" to download it.</p>

      <div className="flex flex-col items-center gap-12">
        {/* Image 1 */}
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-xl font-semibold text-amber-800">Page 1 — Almonds Info Poster (A4)</h2>
          <img
            src={poster}
            alt="Almonds informational A4 poster"
            className="w-full max-w-[794px] shadow-2xl rounded border border-amber-200"
            data-ocid="poster.card"
          />
        </div>

        {/* Image 2 */}
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-xl font-semibold text-amber-800">Page 2 — Decorative Menu Card (A4)</h2>
          <img
            src={menuCard}
            alt="Decorative almond menu card A4"
            className="w-full max-w-[794px] shadow-2xl rounded border border-amber-200"
            data-ocid="menucard.card"
          />
        </div>
      </div>

      <p className="text-center text-amber-600 mt-10 text-xs">Both images are A4 size (794 × 1123 px) — ready to print.</p>
    </div>
  );
}
