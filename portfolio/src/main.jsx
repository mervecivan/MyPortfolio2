import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // <-- Bunu ekle, App component’ini import ediyoruz
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/App.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
