import { Link } from "react-router-dom";
import { Shield, Heart, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">SafeSpace</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm">
              Platform pelaporan perundungan yang aman, anonim, dan terpercaya. 
              Kami berkomitmen untuk menciptakan lingkungan yang bebas dari bullying.
            </p>
            <div className="flex items-center gap-2 text-primary-foreground/70">
              <Heart className="w-4 h-4 text-safespace-rose" />
              <span className="text-sm">Melindungi dengan empati</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Tautan Cepat</h4>
            <ul className="space-y-2">
              {[
                { name: "Beranda", href: "/" },
                { name: "Laporkan Perundungan", href: "/lapor" },
                { name: "Konsultasi", href: "/konsultasi" },
                { name: "Edukasi", href: "/edukasi" },
                { name: "Statistik", href: "/statistik" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Sumber Daya</h4>
            <ul className="space-y-2">
              {[
                "Panduan Pelaporan",
                "FAQ",
                "Kebijakan Privasi",
                "Syarat & Ketentuan",
                "Hubungi Kami",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Kontak Darurat</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-primary-foreground/70" />
                <span className="text-primary-foreground/70">Hotline: 119</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-primary-foreground/70" />
                <span className="text-primary-foreground/70">kelompok10@safespace.id</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-primary-foreground/70 mt-0.5" />
                <span className="text-primary-foreground/70">
                  Semarang, Indonesia
                </span>
              </li>
            </ul>
            <div className="mt-4 p-3 rounded-xl bg-primary-foreground/10">
              <p className="text-xs text-primary-foreground/80">
                🔒 Semua laporan dilindungi dengan enkripsi end-to-end
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © 2025 SafeSpace. Hak Cipta Dilindungi.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
