import axios from 'axios';


const API_BASE_URL = "https://6a15430891ff9a63de07bf39.mockapi.io/books";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all books
export const getBooks = async () => {
  const response = await api.get('/');
  return response.data;
};

// Add a new book
export const addBook = async (book) => {
  const response = await api.post('/', book);
  return response.data;
};

// Update a book
export const updateBook = async (id, book) => {
  const response = await api.put(`/${id}`, book);
  return response.data;
};

// Delete a book
export const deleteBook = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

export default api;