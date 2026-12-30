type CategoryNavProps = { categories: { id: string; name: string }[] };

export function CategoryNav({ categories }: CategoryNavProps) {
  return (
    <nav
      aria-label="Catégories du menu"
      className="sticky top-0 z-10 border-y border-line bg-surface"
    >
      <ul className="mx-auto flex max-w-site gap-x-2 overflow-x-auto scroll-px-gutter px-gutter py-1.5 md:justify-center">
        {categories.map(({ id, name }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              className="inline-flex min-h-11 items-center px-3 font-ui text-body transition-colors hover:text-highlight focus-visible:-outline-offset-2"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
