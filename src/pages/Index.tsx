import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  MessageCircle,
  Lock,
  Users,
  Smartphone,
  HandHeart,
  UserX,
  MessageSquareOff,
  Ban,
  AlertTriangle,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.png";

const bullyingTypes = [
  {
    icon: Smartphone,
    title: "Cyberbullying",
    description: "Perundungan melalui media sosial, pesan, atau platform digital",
    color: "bg-info/10 text-info",
  },
  {
    icon: HandHeart,
    title: "Perundungan Fisik",
    description: "Tindakan kekerasan fisik seperti memukul, mendorong, atau melukai",
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: MessageSquareOff,
    title: "Perundungan Verbal",
    description: "Penghinaan, ejekan, ancaman, atau komentar menyakitkan",
    color: "bg-warning/10 text-warning",
  },
  {
    icon: UserX,
    title: "Perundungan Sosial",
    description: "Pengucilan, menyebar rumor, atau merusak reputasi",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    icon: Ban,
    title: "Perundungan Seksual",
    description: "Pelecehan, komentar tidak pantas, atau konten tidak senonoh",
    color: "bg-safespace-rose text-destructive",
  },
];

const features = [
  {
    icon: Lock,
    title: "100% Anonim",
    description: "Identitas Anda terjaga dengan enkripsi end-to-end",
  },
  {
    icon: Shield,
    title: "Aman & Terpercaya",
    description: "Data Anda tidak akan dibagikan ke pihak manapun",
  },
  {
    icon: Users,
    title: "Konselor Profesional",
    description: "Tim ahli siap membantu dan mendampingi Anda",
  },
  {
    icon: MessageCircle,
    title: "Respons Cepat",
    description: "Laporan ditangani dalam 24 jam kerja",
  },
];

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
                <Shield className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-secondary-foreground">
                  Platform Resmi Anti-Perundungan
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Laporkan Perundungan dengan{" "}
                <span className="text-gradient">Aman dan Anonim</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                SafeSpace adalah platform terpercaya untuk melaporkan segala bentuk perundungan. 
                Identitas Anda terlindungi, suara Anda didengar, dan kami siap membantu.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/lapor">
                  <Button variant="hero" className="w-full sm:w-auto">
                    <AlertTriangle className="w-5 h-5" />
                    Laporkan Perundungan
                  </Button>
                </Link>
                <Link to="/konsultasi">
                  <Button variant="heroSecondary" className="w-full sm:w-auto">
                    <MessageCircle className="w-5 h-5" />
                    Mulai Konsultasi
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-muted-foreground">Gratis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-muted-foreground">Anonim</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-muted-foreground">24/7</span>
                </div>
              </div>
            </div>
            
            <div className="relative animate-fade-in animation-delay-200">
              <div className="relative">
                <img
                  src={heroIllustration}
                  alt="Ilustrasi dukungan komunitas"
                  className="w-full h-auto rounded-3xl shadow-elevated"
                />
                <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-2xl shadow-card border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">10,000+</p>
                      <p className="text-xs text-muted-foreground">Kasus Terselesaikan</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Banner */}
      <section className="py-8 bg-primary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <Lock className="w-6 h-6 text-primary-foreground" />
            <p className="text-center md:text-left text-primary-foreground font-medium">
              Identitas Anda Aman & Tidak Dibagikan ke Siapapun. Semua data terenkripsi end-to-end
            </p>
          </div>
        </div>
      </section>

      {/* Bullying Types */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Jenis Perundungan yang Dapat Dilaporkan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kami menangani berbagai jenis perundungan. Jangan ragu untuk melaporkan, 
              sekecil apapun kejadiannya.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {bullyingTypes.map((type, index) => (
              <Card
                key={type.title}
                className="group cursor-pointer hover:border-primary/20 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-14 h-14 rounded-2xl ${type.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <type.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-semibold mb-2">{type.title}</h3>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex items-start gap-4 p-6 rounded-2xl bg-card shadow-soft animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-safespace-navy border-0 text-primary-foreground overflow-hidden">
            <CardContent className="p-8 md:p-12 relative">
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Butuh Bantuan Segera?
                </h2>
                <p className="text-primary-foreground/80 mb-8 text-lg">
                  Tim konselor profesional kami siap mendengarkan dan membantu Anda. 
                  Jangan menghadapi ini sendirian.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/konsultasi">
                    <Button
                      variant="secondary"
                      size="xl"
                      className="w-full sm:w-auto bg-card text-foreground hover:bg-card/90"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Chat dengan Konselor
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
                <Shield className="w-full h-full" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
