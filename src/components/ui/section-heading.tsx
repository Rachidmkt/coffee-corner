type SectionHeadingProps = { id?: string; title: string; description?: string };

export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-[60ch] text-center">
      <h2 id={id} className="text-title text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-body text-content-muted">{description}</p>
      ) : null}
    </div>
  );
}
