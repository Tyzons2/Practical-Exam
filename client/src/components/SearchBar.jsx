export default function SearchBar({ search, onChange }) {
  return (
    <input
      type="search"
      placeholder="Search tasks..."
      value={search}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}