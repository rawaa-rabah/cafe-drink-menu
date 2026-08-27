export default function IngredientChip({ label }) {
  return (
    <span className="bg-card border border-accent/40 text-muted text-xs px-3 py-1 rounded-full">
      {label}
    </span>
  );
}