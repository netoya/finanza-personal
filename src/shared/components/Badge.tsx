interface BadgeProps {
  text: string;
  variant?: "default" | "success" | "danger" | "warning" | "info";
}

const variants = {
  default: "bg-text-muted/20 text-text-secondary",
  success: "bg-accent-success/20 text-accent-success",
  danger: "bg-accent-danger/20 text-accent-danger",
  warning: "bg-accent-warning/20 text-accent-warning",
  info: "bg-accent-info/20 text-accent-info",
};

export default function Badge({ text, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}
    >
      {text}
    </span>
  );
}
