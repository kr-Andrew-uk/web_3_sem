import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import { BooksProvider } from './context/BooksContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import Item from './pages/Item/Item';
import Cart from './pages/Cart/Cart';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <BooksProvider>
        <BrowserRouter>
          <div className="app-wrapper">
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/item/:id" element={<Item />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
            <Footer />
          </div>
        </BrowserRouter>
      </BooksProvider>
    </Provider>
  );
}

export default App;