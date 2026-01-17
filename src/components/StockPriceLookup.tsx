import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchStockPrice } from '../services/stockApi';
import '../styles/StockPriceLookup.css';

interface ChartDataPoint {
  date: string;
  close: number;
}

interface StockData {
  symbol: string;
  price: number;
  currency: string;
  timestamp: string;
  chartData: ChartDataPoint[];
}

export default function StockPriceLookup() {
  const [input, setInput] = useState('');
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const ticker = input.trim().toUpperCase().replace('$', '');
    
    if (!ticker) {
      setError('Please enter a ticker symbol');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await fetchStockPrice(ticker);
      setStockData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch stock price');
      setStockData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stock-lookup-container">
      <form onSubmit={handleSearch} className="search-form">
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter ticker symbol (e.g., $GOOGL, AAPL)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="ticker-input"
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Loading...' : 'Search'}
          </button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      {stockData && (
        <div className="stock-card">
          <div className="stock-symbol">{stockData.symbol}</div>
          <div className="stock-price">
            {stockData.currency}
            {stockData.price.toFixed(2)}
          </div>
          <div className="stock-timestamp">{stockData.timestamp}</div>
          
          {stockData.chartData && stockData.chartData.length > 0 && (
            <div className="chart-container">
              <h3>1-Year Price Chart</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={stockData.chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    domain={['dataMin - 5', 'dataMax + 5']}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip 
                    formatter={(value) => `$${(value as number).toFixed(2)}`}
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #ccc',
                      borderRadius: '4px',
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="close" 
                    stroke="#10b981" 
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
