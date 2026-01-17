// Stock price tracker - uses demo data for demonstration
// To use real data, integrate with an API like:
// - IEX Cloud (https://iexcloud.io)
// - Alpha Vantage (https://www.alphavantage.co)
// - Finnhub (https://finnhub.io)
// - Your own backend service

// Demo data store
const demoData: { [key: string]: { price: number; trend: number } } = {
  AAPL: { price: 235.42, trend: 0.02 },
  GOOGL: { price: 142.58, trend: -0.01 },
  MSFT: { price: 416.75, trend: 0.015 },
  AMZN: { price: 181.33, trend: 0.03 },
  TSLA: { price: 298.76, trend: 0.05 },
  META: { price: 589.42, trend: -0.02 },
  NVDA: { price: 875.29, trend: 0.04 },
};

interface StockData {
  symbol: string;
  price: number;
  currency: string;
  timestamp: string;
  chartData: ChartDataPoint[];
}

interface ChartDataPoint {
  date: string;
  close: number;
}

export async function fetchStockPrice(ticker: string): Promise<StockData> {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const upperTicker = ticker.toUpperCase();
    const data = demoData[upperTicker];

    if (!data) {
      throw new Error(`Stock ${upperTicker} not found. Try: AAPL, GOOGL, MSFT, AMZN, TSLA, META, or NVDA`);
    }

    // Generate realistic 1-year chart data
    const chartData = generateChartData(data.price, data.trend);

    return {
      symbol: upperTicker,
      price: data.price + (Math.random() - 0.5) * 2, // Add slight random variation
      currency: 'USD',
      timestamp: new Date().toLocaleString(),
      chartData: chartData,
    };
  } catch (error) {
    throw new Error(
      error instanceof Error 
        ? error.message 
        : 'Failed to fetch stock price'
    );
  }
}

function generateChartData(basePrice: number, trend: number): ChartDataPoint[] {
  const chartData: ChartDataPoint[] = [];
  const now = new Date();
  let price = basePrice * 0.85; // Start from 15% lower
  
  for (let i = 52; i > 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i * 7); // Weekly data
    
    // Add realistic price movement
    const randomWalk = (Math.random() - 0.5) * 3;
    const trendComponent = trend * basePrice * 0.02;
    price = Math.max(price + randomWalk + trendComponent, basePrice * 0.7);
    
    chartData.push({
      date: date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      close: Math.round(price * 100) / 100,
    });
  }
  
  return chartData;
}


