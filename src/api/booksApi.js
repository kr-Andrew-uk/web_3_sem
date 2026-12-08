import axios from 'axios';
import { useCallback, useMemo } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';


export const fetchBooks = async (filters = {}) => {
  const params = {};

  if (filters.category && filters.category !== 'all') {
    params.category = filters.category;
  }
  if (filters.author && filters.author !== 'all') {
    params.author = filters.author;
  }
  if (filters.maxPrice) {
    params.maxPrice = filters.maxPrice;
  }

  const response = await axios.get(`${API_BASE_URL}/books`, { params });
  return response.data;
};

export const fetchBookById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/books/${id}`);
  return response.data;
};
