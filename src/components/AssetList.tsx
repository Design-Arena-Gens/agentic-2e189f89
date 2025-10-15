
export const AssetList = () => {
  const assets = [
    { name: 'BTC/USD', price: '68,000.00', change: '+2.5%' },
    { name: 'ETH/USD', price: '3,500.00', change: '-1.2%' },
    { name: 'DOGE/USD', price: '0.15', change: '+5.0%' },
    { name: 'ADA/USD', price: '0.45', change: '+1.0%' },
    { name: 'SOL/USD', price: '150.00', change: '-3.0%' },
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Asset Watchlist</h2>
      <ul>
        {assets.map((asset) => (
          <li key={asset.name} className="flex justify-between items-center mb-2">
            <span>{asset.name}</span>
            <span>{asset.price}</span>
            <span className={asset.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}>
              {asset.change}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
