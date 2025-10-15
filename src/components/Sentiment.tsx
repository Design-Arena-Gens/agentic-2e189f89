
export const Sentiment = () => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Sentiment Analysis</h2>
      <ul>
        <li className="flex justify-between items-center mb-2">
          <span>BTC/USD</span>
          <span className="text-green-500">Positive (0.8)</span>
        </li>
        <li className="flex justify-between items-center mb-2">
          <span>ETH/USD</span>
          <span className="text-yellow-500">Neutral (0.5)</span>
        </li>
        <li className="flex justify-between items-center">
          <span>DOGE/USD</span>
          <span className="text-red-500">Negative (0.2)</span>
        </li>
      </ul>
    </div>
  );
};
