function FormatMoney(n) {
  if (n == null) return "-";
  return n.toLocalString(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
}

export default function Watchlist({ items, onToggleWatch }) {
  return (
    <div className="container">
      <div className="card">
        <div className="spread">
          <h2>My Watchlist</h2>
          <div className="badge">{items.length} saved</div>
        </div>

        {items.length === 0 ? (
          <div className="empty">
            No coins added yet. Click ☆ in the table to add some.{" "}
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Coin</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((c)=>(
                    <tr key={c.id}>
                        <td style={{display: "flex", alignItems: "center", gap: 8 }}>
                            <img src={c.image} alt={c.name} width="22" height="22" style={{ borderRadius: 4 }}></img>
                            <span>{c.name}</span>
                        </td>
                        <td>{FormatMoney(c.current_prince)}</td>
                        <td>
                            <button onClick={()=> onToggleWatch(c)}>Remove ❌</button>
                        </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
