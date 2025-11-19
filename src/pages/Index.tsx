import { MapPin, BookOpen } from "lucide-react";
import { FreeMealBadge } from "@/components/FreeMealBadge";
import { ActionButton } from "@/components/ActionButton";
import cafeLogo from "@/assets/cafe-logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background relative overflow-hidden">
      {/* Background Pattern - Coffee Beans Theme */}
      <div className="absolute inset-0 opacity-[0.12]"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%238B6F47'%3E%3Cellipse cx='50' cy='50' rx='8' ry='12' transform='rotate(25 50 50)'/%3E%3Cpath d='M50 38c4 8 4 16 0 24' stroke='%23F5F1ED' stroke-width='2' fill='none'/%3E%3Cellipse cx='150' cy='150' rx='7' ry='11' transform='rotate(-30 150 150)'/%3E%3Cpath d='M150 139c3.5 7 3.5 15 0 22' stroke='%23F5F1ED' stroke-width='1.8' fill='none'/%3E%3C/g%3E%3C/svg%3E")`,
             backgroundSize: '200px 200px'
           }}>
      </div>

      {/* Decorative Corner Flourishes */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-[0.03]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="#8B6F47" opacity="0.5"/>
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-[0.03] rotate-180">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="#8B6F47" opacity="0.5"/>
        </svg>
      </div>

      {/* Subtle Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/5 to-transparent pointer-events-none"></div>
      {/* Logo Section */}
      <header className="pt-6 md:pt-8 pb-2 animate-fade-in relative z-10">
        <div className="container mx-auto px-4 flex justify-center">
          <img
            src={cafeLogo}
            alt="Café Logo"
            className="h-20 w-20 md:h-28 md:w-28 object-contain drop-shadow-lg"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-10 space-y-10 md:space-y-14 relative z-10 max-w-4xl">
        {/* Hero Section */}
        <section className="text-center space-y-3 md:space-y-5 px-4">
          <p className="text-base md:text-xl text-muted-foreground font-serif font-semibold animate-fade-in-up tracking-widest uppercase" style={{ animationDelay: "0.2s", opacity: 0 }}>
            Anda diundang ke
          </p>
          <div className="relative inline-block">
            <FreeMealBadge />
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif font-black text-primary animate-fade-in-up tracking-tight leading-tight relative z-10" style={{ animationDelay: "0.3s", opacity: 0 }}>
              Re-Opening
            </h1>
          </div>
          <p className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground animate-fade-in-up relative z-10" style={{ animationDelay: "0.35s", opacity: 0 }}>
            Kedai UP Room
          </p>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-3 md:gap-4 py-4 animate-fade-in-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
            <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-primary"></div>
            <svg className="w-2 h-2 md:w-3 md:h-3 fill-primary" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="4"/>
            </svg>
            <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-primary"></div>
          </div>
        </section>

        {/* Date Section - Redesigned */}
        <section className="text-center px-4 animate-fade-in-up" style={{ animationDelay: "0.5s", opacity: 0 }}>
          <div className="inline-block bg-gradient-to-br from-card to-card/80 backdrop-blur-sm px-10 md:px-16 py-8 md:py-10 rounded-2xl md:rounded-3xl shadow-2xl border-2 border-primary/20 relative overflow-hidden">
            {/* Decorative corner accent */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-primary/10 to-transparent rounded-tr-full"></div>

            <div className="relative z-10">
              <p className="text-sm md:text-base text-muted-foreground mb-3 font-serif font-semibold tracking-wider uppercase">
                Sabtu
              </p>
              <p className="text-3xl md:text-5xl lg:text-6xl font-serif font-black text-primary mb-2">
                22 November 2025
              </p>
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="h-px w-8 bg-primary/30"></div>
                <p className="text-lg md:text-2xl lg:text-3xl font-serif font-bold text-primary">
                  13:00 WIB
                </p>
                <div className="h-px w-8 bg-primary/30"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="px-4 animate-fade-in-up" style={{ animationDelay: "0.6s", opacity: 0 }}>
          <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-6 md:p-8 text-center border border-primary/20">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-3">
              Lihat Menu & Lokasi Kami
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
              Cek menu lengkap kami atau temukan lokasi kedai untuk berkunjung
            </p>
          </div>
        </section>

        {/* Action Buttons - Enhanced */}
        <section className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center py-4 md:py-8 px-4 animate-fade-in-up" style={{ animationDelay: "0.8s", opacity: 0 }}>
          <ActionButton href="https://maps.app.goo.gl/aauvm5LXHD5wdVJX9" icon={MapPin}>
            Temukan Kami di Maps
          </ActionButton>
          <ActionButton href="/menu" icon={BookOpen} variant="outline">
            Lihat Menu
          </ActionButton>
        </section>
      </main>

      {/* Footer - Redesigned */}
      <footer className="bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground py-12 md:py-16 mt-12 md:mt-16 animate-fade-in-up relative z-10 overflow-hidden" style={{ animationDelay: "0.9s", opacity: 0 }}>
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 text-center space-y-6 relative z-10 max-w-3xl">
          <div className="inline-block bg-primary-foreground/10 backdrop-blur-sm rounded-full px-6 py-2 mb-2">
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase">Contact Us</p>
          </div>

          <h3 className="text-2xl md:text-3xl font-serif font-black tracking-tight">Kedai UP Room</h3>

          <div className="h-px w-24 bg-primary-foreground/30 mx-auto"></div>

          <div className="space-y-3 text-sm md:text-base text-primary-foreground/90">
            <p className="flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4" />
              Griya Shanta Blok J no 283, Malang
            </p>
            <p className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +62 857-5049-8231
            </p>
          </div>

          <div className="pt-4 pb-2">
            <div className="inline-block bg-primary-foreground/5 backdrop-blur-sm rounded-xl px-6 py-3 border border-primary-foreground/20">
              <p className="text-xs md:text-sm text-primary-foreground/80 font-medium">
                ⏰ Jam Operasional: Selasa - Minggu, 16:00 - 21:00
              </p>
            </div>
          </div>

          <div className="pt-6 text-xs md:text-sm text-primary-foreground/60 font-light">
            <p>© 2025 Kedai UP Room. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
