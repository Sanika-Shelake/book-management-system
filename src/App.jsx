import React, { useState, useEffect, useCallback } from 'react';
import { getBooks, addBook, updateBook, deleteBook } from './api';
import BookCard from './components/BookCard';
import BookForm from './components/BookForm';
import SearchFilter from './components/SearchFilter';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { MdAdd } from 'react-icons/md';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getBooks();
      setBooks(data);
    } catch (err) {
      setError('Failed to load books. Check API connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const genres = ['all', ...new Set(books.map(b => b.genre).filter(Boolean))];

  const filteredBooks = books.filter(book => {
    const matchSearch = searchTerm === '' ||
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGenre = selectedGenre === 'all' || book.genre === selectedGenre;
    return matchSearch && matchGenre;
  });

  const handleSubmit = async (bookData) => {
    try {
      if (editingBook) {
        await updateBook(editingBook.id, bookData);
      } else {
        await addBook(bookData);
      }
      await fetchBooks();
      closeModal();
    } catch (err) {
      setError(editingBook ? 'Update failed' : 'Add failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this book?')) {
      try {
        await deleteBook(id);
        await fetchBooks();
      } catch (err) {
        setError('Delete failed');
      }
    }
  };

  const openAddModal = () => {
    setEditingBook(null);
    setShowModal(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBook(null);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedGenre('all');
  };

  return (
    <div className="app">
      <div className="app-header">
        <h1>📚 Book Management System</h1>
        <p>Manage your personal library</p>
      </div>
      <div className="main-content">
        <div className="add-button-container">
          <button onClick={openAddModal} className="btn-add">
            <MdAdd size={20} /> Add New Book
          </button>
        </div>

        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          genres={genres.filter(g => g !== 'all')}
          onClearFilters={clearFilters}
        />

        <ErrorMessage message={error} />

        {loading ? (
          <LoadingSpinner />
        ) : filteredBooks.length === 0 ? (
          <div className="no-books">
            {books.length === 0 ? 'No books. Add your first book!' : 'No matches'}
          </div>
        ) : (
          <div className="books-grid">
            {filteredBooks.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onEdit={openEditModal}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <BookForm
          book={editingBook}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;