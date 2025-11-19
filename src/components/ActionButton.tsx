import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface ActionButtonProps {
  href: string;
  icon: LucideIcon;
  children: React.ReactNode;
  variant?: "default" | "outline";
}

export const ActionButton = ({ href, icon: Icon, children, variant = "default" }: ActionButtonProps) => {
  return (
    <Button
      asChild
      size="lg"
      variant={variant}
      className={`
        text-base md:text-lg px-6 md:px-8 py-5 md:py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl w-full sm:w-auto
        ${variant === "default" 
          ? "bg-primary text-primary-foreground hover:bg-primary/90" 
          : "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
        }
      `}
    >
      <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 md:gap-3">
        <Icon className="w-4 h-4 md:w-5 md:h-5" />
        {children}
      </a>
    </Button>
  );
};
