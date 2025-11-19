import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import cafeLogo from "@/assets/cafe-logo.png";

const Menu = () => {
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

      {/* Back Button */}
      <div className="absolute top-6 left-4 md:left-8 z-20 animate-fade-in">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-primary/20 hover:bg-card transition-all duration-300 hover:shadow-lg group"
        >
          <ArrowLeft className="w-4 h-4 text-primary group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium text-primary">Kembali</span>
        </Link>
      </div>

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
      <main className="container mx-auto px-4 py-6 md:py-10 space-y-10 md:space-y-12 relative z-10 max-w-4xl pb-16">
        {/* Header Section */}
        <section className="text-center space-y-3 md:space-y-4 px-4">
          <p className="text-base md:text-xl text-muted-foreground font-serif font-semibold animate-fade-in-up tracking-widest uppercase" style={{ animationDelay: "0.2s", opacity: 0 }}>
            Menu Spesial
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-black text-primary animate-fade-in-up tracking-tight leading-tight" style={{ animationDelay: "0.3s", opacity: 0 }}>
            Kedai UP Room
          </h1>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-3 md:gap-4 py-4 animate-fade-in-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
            <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-primary"></div>
            <svg className="w-2 h-2 md:w-3 md:h-3 fill-primary" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="4"/>
            </svg>
            <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-primary"></div>
          </div>
        </section>

        {/* Menu Categories */}
        <div className="space-y-8 md:space-y-10 px-4">

          {/* Mie Goreng */}
          <section className="animate-fade-in-up" style={{ animationDelay: "0.5s", opacity: 0 }}>
            <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-xl border border-primary/20 overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4 border-b border-primary/10">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-primary flex items-center gap-2">
                  🍜 MIE GORENG
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Mie Goreng Utama</h3>
                    <p className="text-sm text-muted-foreground">Mie goreng, sayur kol, telur orak-arik, sambal</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 7.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Mie Goreng Nugget</h3>
                    <p className="text-sm text-muted-foreground">Mie goreng + 2 potong nugget ayam</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 9.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Mie Goreng Sosis</h3>
                    <p className="text-sm text-muted-foreground">Mie goreng + 1 sosis besar potong</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 9.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Mie Goreng Mix</h3>
                    <p className="text-sm text-muted-foreground">Mie goreng + nugget + sosis mini</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 10.000</span>
                </div>
              </div>
            </div>
          </section>

          {/* Mie Kuah */}
          <section className="animate-fade-in-up" style={{ animationDelay: "0.55s", opacity: 0 }}>
            <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-xl border border-primary/20 overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4 border-b border-primary/10">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-primary flex items-center gap-2">
                  🥘 MIE KUAH
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Pedas (Level 1-3)</h3>
                    <p className="text-sm text-muted-foreground">Kuah kaldu, telur orak-arik, daun bawang</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 8.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Mie Kuah Siomay</h3>
                    <p className="text-sm text-muted-foreground">Mie rebus + 2 siomay goreng/kuah</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 9.000</span>
                </div>
              </div>
            </div>
          </section>

          {/* Camilan/Platers */}
          <section className="animate-fade-in-up" style={{ animationDelay: "0.6s", opacity: 0 }}>
            <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-xl border border-primary/20 overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4 border-b border-primary/10">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-primary flex items-center gap-2">
                  🍗 CAMILAN / PLATERS
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Nugget Ayam (3 pcs)</h3>
                    <p className="text-sm text-muted-foreground">+ saus sambal / mayo</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 6.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Siomay Goreng (3 pcs)</h3>
                    <p className="text-sm text-muted-foreground">+ saus kacang</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 7.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Sosis Goreng (2 pcs)</h3>
                    <p className="text-sm text-muted-foreground">+ saus & mayo</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 7.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Kentang Goreng Mini</h3>
                    <p className="text-sm text-muted-foreground">100 g kentang beku</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 8.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Mix Combo</h3>
                    <p className="text-sm text-muted-foreground">1 nugget + 1 sosis + 1 siomay</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 9.000</span>
                </div>
              </div>
            </div>
          </section>

          {/* Menu Minuman */}
          <section className="animate-fade-in-up" style={{ animationDelay: "0.65s", opacity: 0 }}>
            <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-xl border border-primary/20 overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4 border-b border-primary/10">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-primary flex items-center gap-2">
                  ☕ MENU MINUMAN
                </h2>
                <p className="text-sm text-muted-foreground mt-1">Simple & cepat saji</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Teh Es / Teh Hangat</h3>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 4.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Kopi Hitam / Kopi Susu</h3>
                    <p className="text-sm text-muted-foreground">Coklat susu Sachet</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 6.000-8.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Minuman Kekinian</h3>
                    <p className="text-sm text-muted-foreground">Es Kopi Susu Simple (sachet + SKM)</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 9.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Es Segar</h3>
                    <p className="text-sm text-muted-foreground">Es Jeruk / Es Lemon Tea</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 7.000-8.000</span>
                </div>
              </div>
            </div>
          </section>

          {/* Paket Hemat */}
          <section className="animate-fade-in-up" style={{ animationDelay: "0.7s", opacity: 0 }}>
            <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-xl border border-primary/20 overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4 border-b border-primary/10">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-primary flex items-center gap-2">
                  📦 PAKET HEMAT
                </h2>
                <p className="text-sm text-muted-foreground mt-1">Favorit mahasiswa & pekerja kos</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Paket 1 - "Nugas Mie"</h3>
                    <p className="text-sm text-muted-foreground">Mie goreng + 2 nugget + es teh</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 10.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Paket 2 - "MGS"</h3>
                    <p className="text-sm text-muted-foreground">Mie goreng sosis + es kopi sachet</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 10.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Paket 3 - "Ngemil Thok"</h3>
                    <p className="text-sm text-muted-foreground">Kentang goreng mini + kopi hitam</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 9.000</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Paket 4 - "Sio mamaes"</h3>
                    <p className="text-sm text-muted-foreground">Mie kuah + 2 siomay + es jeruk</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap">Rp 10.000</span>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Info Box */}
        <section className="px-4 animate-fade-in-up" style={{ animationDelay: "0.6s", opacity: 0 }}>
          <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-6 md:p-8 text-center border border-primary/20">
            <p className="text-base md:text-lg font-serif font-semibold text-primary mb-2">
              📍 Kunjungi Kami
            </p>
            <p className="text-sm md:text-base text-muted-foreground font-medium">
              Griya Shanta Blok J no 283, Malang
            </p>
            <p className="text-sm md:text-base text-muted-foreground font-medium mt-1">
              ⏰ Selasa - Minggu, 16:00 - 21:00
            </p>
          </div>
        </section>
      </main>

      {/* Footer - Minimal */}
      <footer className="bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground py-8 md:py-10 mt-12 md:mt-16 animate-fade-in-up relative z-10 overflow-hidden" style={{ animationDelay: "0.7s", opacity: 0 }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <p className="text-sm md:text-base font-medium">© 2025 Kedai UP Room</p>
          <p className="text-xs md:text-sm text-primary-foreground/70 mt-2">Semua hak dilindungi</p>
        </div>
      </footer>
    </div>
  );
};

export default Menu;
