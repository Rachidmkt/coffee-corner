import type { ComponentProps } from "react";

type Shared = { id: string; label: string; hint?: string; error?: string };
type FieldProps = Shared &
  (
    | ({ multiline?: false } & ComponentProps<"input">)
    | ({ multiline: true } & ComponentProps<"textarea">)
  );

const control =
  "mt-2 block min-h-11 w-full rounded-control border border-line-strong bg-surface-field px-4 py-2.5 font-ui text-body text-content aria-invalid:border-danger";

export function Field({ label, hint, error, multiline, ...props }: FieldProps) {
  const { id } = props;
  const describedBy =
    [hint && `${id}-aide`, error && `${id}-erreur`].filter(Boolean).join(" ") ||
    undefined;
  const aria = {
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
  };

  return (
    <div>
      <label htmlFor={id} className="font-ui text-body">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-aide`} className="font-ui text-small text-content-muted">
          {hint}
        </p>
      ) : null}
      {multiline ? (
        <textarea
          rows={5}
          {...(props as ComponentProps<"textarea">)}
          {...aria}
          className={control}
        />
      ) : (
        <input
          {...(props as ComponentProps<"input">)}
          {...aria}
          className={control}
        />
      )}
      {error ? (
        <p id={`${id}-erreur`} className="mt-2 font-ui text-small text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
