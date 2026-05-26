import React from 'react';
import { MdEdit, MdDelete } from 'react-icons/md';

const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="book-card">
      <div className="book-card-content">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <div className="book-details">
          <span className="book-genre">{book.genre}</span>
          <span className="book-year">{book.publicationYear}</span>
        </div>
        <div className="card-actions">
          <button onClick={() => onEdit(book)} className="btn-edit">
            <MdEdit /> Edit
          </button>
          <button onClick={() => onDelete(book.id)} className="btn-delete">
            <MdDelete /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;