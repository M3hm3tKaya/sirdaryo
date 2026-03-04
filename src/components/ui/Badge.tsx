import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "brand" | "teal" | "orange";
  className?: string;
}

export default function Badge({ children, variant = "brand", className }: BadgeProps) {
  const variants = {
    brand: "bg-brand/10 text-brand",
    teal: "bg-accent-teal/10 text-accent-teal",
    orange: "bg-accent-orange/10 text-accent-orange",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
