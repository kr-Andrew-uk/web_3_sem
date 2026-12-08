import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BooksProvider } from './context/BooksContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import Item from './pages/Item/Item';
import './App.css';

const App = () => {
  return (
    <BooksProvider>
      <BrowserRouter>
        <div className="app-wrapper">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/item/:id" element={<Item />} />
            <Route
              path="/cart"
              element={
                <main style={{ maxWidth: '1100px', margin: '40px auto', padding: '0 20px' }}>
                  <h2>Кошик (буде реалізовано пізніше)</h2>
                </main>
              }
            />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </BooksProvider>
  );
};

export default App;