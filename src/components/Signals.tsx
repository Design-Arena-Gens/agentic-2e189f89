
export const Signals = () => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Algorithmic Signals</h2>
      <div className="flex justify-around">
        <div className="text-center">
          <p className="text-2xl font-bold text-green-500">BUY</p>
          <p className="text-sm text-gray-400">BTC/USD</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-red-500">SELL</p>
          <p className="text-sm text-gray-400">ETH/USD</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-yellow-500">HOLD</p>
          <p className="text-sm text-gray-400">DOGE/USD</p>
        </div>
      </div>
    </div>
  );
};
