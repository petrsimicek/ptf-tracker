import React, { useState } from 'react';
import './App.css';
import StockPriceLookup from './components/StockPriceLookup';

function App() {
  return (
    <div className="app">
      <header>
        <h1>📈 Stock Price Tracker</h1>
      </header>
      <main>
        <StockPriceLookup />
      </main>
    </div>
  );
}

export default App;
