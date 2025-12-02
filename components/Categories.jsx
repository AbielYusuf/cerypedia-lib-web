'use client'

import { BookOpen, Briefcase, DollarSign, Headphones, Cpu, Scale, FlaskConical, Heart } from "lucide-react";

// =============== Categories Component ===============
export default function Categories({ categories, onCategoryClick }) {
  const categoryIcons = [
    BookOpen,
    DollarSign,
    Headphones,
    Briefcase,
    Cpu,
    Scale,
    FlaskConical,
    Heart,
  ];

  const categoryColors = ['bg-blue-50', 'bg-blue-100'];

  // Pastikan categories adalah array
  const categoriesArray = Array.isArray(categories) ? categories : [];

  if (categoriesArray.length === 0) {
    return (
      <div className="max-w-7xl mx-auto mb-12 px-4">
        <div className="text-center py-8 text-gray-500">Loading categories...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mb-12 px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-blue-900">Explore Categories</h2>
        <a className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer">
          View All →
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categoriesArray.map((cat, i) => {
          const IconComponent = categoryIcons[i % categoryIcons.length];
          return (
            <div
              key={cat.id}
              onClick={() => onCategoryClick(cat.id)}
              className={`${categoryColors[i % 2]} p-6 rounded-2xl border border-blue-100 hover:shadow-md transition cursor-pointer`}
            >
              <div className="flex items-center gap-3">
                <div className="text-blue-700">
                  <IconComponent className="w-5 h-5" />
                </div>
                <span className="text-blue-900 font-medium text-sm">{cat.nama_kategori}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}