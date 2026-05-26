import React, { useState, useEffect } from 'react';

const BookForm = ({ book, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    publicationYear: new Date().getFullYear(),
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        genre: book.genre,
        publicationYear: book.publicationYear,
      });
    }
  }, [book]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title required';
    if (!formData.author.trim()) newErrors.author = 'Author required';
    if (!formData.genre.trim()) newErrors.genre = 'Genre required';
    const year = formData.publicationYear;
    if (!year) newErrors.publicationYear = 'Year required';
    else if (year < 1000 || year > new Date().getFullYear())
      newErrors.publicationYear = 'Invalid year';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'publicationYear' ? parseInt(value) || '' : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input name="title" value={formData.title} onChange={handleChange} />
            {errors.title && <small style={{ color: '#c33' }}>{errors.title}</small>}
          </div>
          <div className="form-group">
            <label>Author *</label>
            <input name="author" value={formData.author} onChange={handleChange} />
            {errors.author && <small style={{ color: '#c33' }}>{errors.author}</small>}
          </div>
          <div className="form-group">
            <label>Genre *</label>
            <input name="genre" value={formData.genre} onChange={handleChange} list="genres" />
            <datalist id="genres">
              <option>Fiction</option>
              <option>Non-Fiction</option>
              <option>Mystery</option>
              <option>Science Fiction</option>
              <option>Fantasy</option>
              <option>Biography</option>
              <option>Romance</option>
              <option>Thriller</option>
              <option>Programming</option>   
            </datalist>
            {errors.genre && <small style={{ color: '#c33' }}>{errors.genre}</small>}
          </div>
          <div className="form-group">
            <label>Publication Year *</label>
            <input type="number" name="publicationYear" value={formData.publicationYear} onChange={handleChange} />
            {errors.publicationYear && <small style={{ color: '#c33' }}>{errors.publicationYear}</small>}
          </div>
          <div className="modal-actions">
            <button type="submit" className="btn-submit">{book ? 'Update' : 'Add'}</button>
            <button type="button" onClick={onClose} className="btn-cancel">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;