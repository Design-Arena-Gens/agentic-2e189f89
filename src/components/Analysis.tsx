
export const Analysis = () => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Expert Analysis</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold">Logical Analysis</h3>
          <p className="text-sm text-gray-400">Market structure is showing signs of a potential breakout. Key resistance levels are being tested.</p>
        </div>
        <div>
          <h3 className="font-semibold">Quantitative Analysis</h3>
          <p className="text-sm text-gray-400">Volatility has decreased, suggesting a consolidation phase before a significant move.</p>
        </div>
        <div>
          <h3 className="font-semibold">Technical Analysis</h3>
          <p className="text-sm text-gray-400">The 50-day moving average is about to cross above the 200-day moving average, a bullish signal.</p>
        </div>
        <div>
          <h3 className="font-semibold">Intermarket Analysis</h3>
          <p className="text-sm text-gray-400">Correlation with the S&P 500 has weakened, indicating crypto-specific factors are driving the price.</p>
        </div>
      </div>
    </div>
  );
};
