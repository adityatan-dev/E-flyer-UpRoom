export const FreeMealBadge = () => {
  return (
    <div className="absolute top-12 -right-6 md:top-24 md:-right-8 bg-gradient-to-br from-secondary to-accent rounded-full shadow-lg animate-fade-in-up flex items-center justify-center w-16 h-16 md:w-20 md:h-20" style={{ animationDelay: "0.4s", opacity: 0 }}>
      <span className="text-sm md:text-base font-bold text-primary text-center leading-tight px-1 font-caveat">
        Free<br/>Meal
      </span>
    </div>
  );
};
