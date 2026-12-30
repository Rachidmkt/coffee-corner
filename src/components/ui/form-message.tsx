type FormMessageProps = { tone?: "success" | "danger"; children?: string };

export function FormMessage({ tone = "success", children }: FormMessageProps) {
  return (
    <p
      role="status"
      className={`font-ui text-body ${tone === "success" ? "text-success" : "text-danger"}`}
    >
      {children}
    </p>
  );
}
