export default function Navbar({ onRefres, loading }) {
  return (
    <div className="container" style={{ padding: 16 }}>
      <div className="card spread">
        <h1>🚀 Crypto Tracker</h1>
        <div className="row">
          <button onClick={onRefres} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
          <a
            href="https://www.coingecko.com/"
            target="_blank"
            rel="noreferrer"
            className="badge"
            title="Data Source"
          >
            CoinGecko API
          </a>
        </div>
      </div>
    </div>
  );
}
