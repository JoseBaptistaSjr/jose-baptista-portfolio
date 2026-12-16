export function TechBadge({ name }: { name: string }) {
  return (
    <span
      translate="no"
      className="inline-block border border-ink bg-paper px-1.5 py-0.5 font-mono text-xs text-ink"
    >
      {name}
    </span>
  );
}
