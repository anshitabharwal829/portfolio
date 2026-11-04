export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="t-label flex items-center gap-3">
      <span className="text-signal">{index}</span>
      <span className="h-px w-10 bg-line" aria-hidden />
      <span>{children}</span>
    </div>
  );
}
