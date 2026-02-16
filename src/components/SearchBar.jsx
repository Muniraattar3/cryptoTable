export default function SearchBar({ value, onChange }) {
  return (
    <div className="container">
      <div className="card p-3">
        <input
          type="text"
          className="form-control"
          aria-label="Search cryptocurrency"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search coin... (e.g., Bitcoin, Ethereum)"
        />
      </div>
    </div>
  );
}
