export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 leading-none ${className}`} aria-label="Rio Without Filters">
      <span aria-hidden className="font-serif text-[1.55em] italic">Rio</span>
      <span aria-hidden className="font-display text-[0.72em] font-bold uppercase tracking-[0.22em]">
        Without Filters
      </span>
    </span>
  );
}
