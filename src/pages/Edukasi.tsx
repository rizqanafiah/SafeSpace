import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  BookOpen,
  Video,
  FileText,
  Search,
  Clock,
  ChevronRight,
  Shield,
  AlertTriangle,
  Scale,
  Heart,
  Users,
  Lightbulb,
} from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", name: "Semua", icon: BookOpen },
  { id: "pencegahan", name: "Pencegahan", icon: Shield },
  { id: "cyberbullying", name: "Cyberbullying", icon: AlertTriangle },
  { id: "bantuan", name: "Cara Minta Bantuan", icon: Heart },
  { id: "hukum", name: "Konsekuensi Hukum", icon: Scale },
];

const educationContent = [
  {
    id: 1,
    title: "Mengenal Tanda-Tanda Cyberbullying",
    description: "Pelajari cara mengidentifikasi cyberbullying dan dampaknya pada kesehatan mental.",
    category: "cyberbullying",
    type: "article",
    readTime: "5 menit",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
  },
  {
    id: 2,
    title: "5 Langkah Melindungi Diri dari Perundungan Online",
    description: "Tips praktis untuk menjaga keamanan digital dan melindungi diri dari pelaku bully.",
    category: "pencegahan",
    type: "article",
    readTime: "7 menit",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400",
  },
  {
    id: 3,
    title: "Cara Meminta Bantuan Saat Mengalami Bullying",
    description: "Panduan langkah demi langkah untuk mencari pertolongan dengan aman.",
    category: "bantuan",
    type: "video",
    readTime: "10 menit",
    image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=400",
  },
  {
    id: 4,
    title: "Hukum dan Konsekuensi Perundungan di Indonesia",
    description: "Memahami UU ITE dan perlindungan hukum bagi korban bullying.",
    category: "hukum",
    type: "article",
    readTime: "8 menit",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400",
  },
  {
    id: 5,
    title: "Membangun Lingkungan Sekolah yang Aman",
    description: "Peran guru, orang tua, dan siswa dalam mencegah perundungan.",
    category: "pencegahan",
    type: "infographic",
    readTime: "4 menit",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400",
  },
  {
    id: 6,
    title: "Dampak Psikologis Bullying dan Cara Mengatasinya",
    description: "Memahami trauma akibat bullying dan langkah pemulihan.",
    category: "bantuan",
    type: "video",
    readTime: "12 menit",
    image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400",
  },
];

const typeIcons = {
  article: FileText,
  video: Video,
  infographic: Lightbulb,
};

const typeLabels = {
  article: "Artikel",
  video: "Video",
  infographic: "Infografik",
};

export default function Edukasi() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContent = educationContent.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 md:pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-4">
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-secondary-foreground">
                Pusat Edukasi
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Edukasi Anti-Perundungan
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pelajari cara mengenali, mencegah, dan mengatasi perundungan. 
              Pengetahuan adalah langkah pertama untuk perubahan.
            </p>
          </div>

          {/* Search & Filter */}
          <div className="max-w-4xl mx-auto mb-8 animate-slide-up animation-delay-100">
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari artikel, video, atau infografik..."
                className="pl-12 h-14 rounded-2xl text-base"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
                    activeCategory === category.id
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  <category.icon className="w-4 h-4" />
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up animation-delay-200">
            {filteredContent.map((item, index) => {
              const TypeIcon = typeIcons[item.type as keyof typeof typeIcons];
              return (
                <Card
                  key={item.id}
                  className="group cursor-pointer overflow-hidden hover:border-primary/20"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm">
                        <TypeIcon className="w-3 h-3 mr-1" />
                        {typeLabels[item.type as keyof typeof typeLabels]}
                      </Badge>
                    </div>
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center shadow-elevated">
                          <Video className="w-6 h-6 text-primary-foreground ml-1" />
                        </div>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {item.readTime}
                      </div>
                      <Button variant="ghost" size="sm" className="group-hover:bg-secondary">
                        Baca
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredContent.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Tidak ada konten yang ditemukan. Coba kata kunci lain.
              </p>
            </div>
          )}

          {/* Stats */}
          <div className="mt-16 grid sm:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, value: "50+", label: "Artikel Edukasi" },
              { icon: Video, value: "25+", label: "Video Tutorial" },
              { icon: Users, value: "10,000+", label: "Pembaca Terbantu" },
            ].map((stat, index) => (
              <Card key={index} className="text-center p-6">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
