const LABELS = {
  all: 'All Tasks',
  incomplete: 'Incomplete',
  completed: 'Completed',
};

export default function StatusFilter({ value, onChange, options }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((option) => (
        <option key={option} value={option}>
          {LABELS[option]}
        </option>
      ))}
    </select>
  );
}