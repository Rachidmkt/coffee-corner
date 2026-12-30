export function Badge({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-control border border-highlight px-2.5 py-0.5 font-ui text-small text-highlight">
      {children}
    </span>
  );
}
