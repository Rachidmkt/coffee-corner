import { OffsetFrame } from "@/components/ui/offset-frame";

type InfoPanelProps = { items: { value: string; label: string }[] };

export function InfoPanel({ items }: InfoPanelProps) {
  return (
    <OffsetFrame variant="filled" className="ml-frame w-fit max-w-full">
      <dl className="flex flex-col gap-x-12 gap-y-4 px-8 pt-6 pb-5 sm:flex-row">
        {items.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-small">{label}</dt>
            <dd className="text-heading font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </OffsetFrame>
  );
}
