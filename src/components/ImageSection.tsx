interface ImageSectionProps {
  src: string;
  alt: string;
  delay?: string;
}

export const ImageSection = ({ src, alt, delay = "0s" }: ImageSectionProps) => {
  return (
    <div 
      className="w-full max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up"
      style={{ animationDelay: delay, opacity: 0 }}
    >
      <img 
        src={src} 
        alt={alt}
        className="w-full h-auto object-cover"
      />
    </div>
  );
};
