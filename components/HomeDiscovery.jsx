"use client"

import { useState, useEffect } from "react";
import Categories from "./Categories";
import DiscoverFilters from "./DiscoverFilters";
import BooksGrid from "./BooksGrid";

export default function HomeDiscovery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isLoadingBooks, setIsLoadingBooks] = useState(true);

  // Fetch categories dari backend
  useEffect(() => {
    fetchCategories();
    fetchBooks();
  }, []);

  const fetchCategories = async () => {
    try {
      setIsLoadingCategories(true);
      // Ganti URL dengan backend Anda
      const response = await fetch('http://localhost:5000/api/categories');
      const data = await response.json();
      
      console.log('Categories response:', data); // Debug log
      
      // Sesuaikan dengan format response backend Anda
      const categoriesArray = Array.isArray(data) ? data : (data.data || data.categories || []);
      
      setCategories(categoriesArray);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  const fetchBooks = async () => {
    try {
      setIsLoadingBooks(true);
      // Ganti URL dengan backend Anda
      const response = await fetch('http://localhost:5000/books');
      const data = await response.json();
      
      console.log('Books response:', data); // Debug log
      
      // Sesuaikan dengan format response backend Anda
      // Jika response: { data: [...] } gunakan data.data
      // Jika response: { books: [...] } gunakan data.books
      // Jika response langsung array: [...] gunakan data
      const booksArray = Array.isArray(data) ? data : (data.data || data.books || []);
      
      setBooks(booksArray);
    } catch (error) {
      console.error('Error fetching books:', error);
      setBooks([]);
    } finally {
      setIsLoadingBooks(false);
    }
  };

  // Handle click kategori dari Categories component
  const handleCategoryClick = (categoryId) => {
    setActiveFilter(categoryId);
  };

  // Filter books berdasarkan kategori yang dipilih
  const filteredBooks =
    activeFilter === "All"
      ? books
      : books.filter((b) => b.id_kategori === activeFilter);

  return (
    <div className="min-h-screen bg-white py-10 px-6 md:px-12">
      {isLoadingCategories ? (
        <div className="text-center py-12 text-gray-500">Loading categories...</div>
      ) : (
        <Categories 
          categories={categories} 
          onCategoryClick={handleCategoryClick}
        />
      )}
      
      <DiscoverFilters 
        activeFilter={activeFilter} 
        setActiveFilter={setActiveFilter}
        categories={categories}
      />
      
      <BooksGrid 
        books={filteredBooks}
        isLoading={isLoadingBooks}
      />
    </div>
  );
}