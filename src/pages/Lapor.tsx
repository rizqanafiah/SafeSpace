import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Shield,
  Upload,
  Lock,
  AlertCircle,
  Calendar,
  MapPin,
  FileImage,
  Link as LinkIcon,
  Send,
  CheckCircle2,
  Info,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const bullyingTypes = [
  { value: "cyberbullying", label: "Cyberbullying" },
  { value: "fisik", label: "Perundungan Fisik" },
  { value: "verbal", label: "Perundungan Verbal" },
  { value: "sosial", label: "Perundungan Sosial/Pengucilan" },
  { value: "seksual", label: "Perundungan Seksual" },
];

export default function Lapor() {
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    toast({
      title: "Laporan Berhasil Dikirim",
      description: "Terima kasih atas keberanian Anda. Tim kami akan segera menindaklanjuti.",
    });
    
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24 md:pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-4">
                <Shield className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-secondary-foreground">
                  Form Pelaporan Aman
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Laporkan Perundungan
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Ceritakan pengalaman Anda dengan aman. Semua informasi dilindungi 
                dan identitas Anda dijaga kerahasiaannya.
              </p>
            </div>

            {/* Security Notice */}
            <Card className="mb-8 bg-safespace-lavender border-primary/10 animate-slide-up animation-delay-100">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Laporan Anda Terenkripsi End-to-End</p>
                  <p className="text-xs text-muted-foreground">
                    Tidak ada yang dapat mengakses data Anda tanpa izin, termasuk tim kami.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Form */}
            <Card className="animate-slide-up animation-delay-200">
              <CardHeader>
                <CardTitle>Form Pelaporan</CardTitle>
                <CardDescription>
                  Isi form di bawah ini dengan sedetail mungkin
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Bullying Type */}
                  <div className="space-y-2">
                    <Label htmlFor="type">Jenis Perundungan *</Label>
                    <Select required>
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Pilih jenis perundungan" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover z-50">
                        {bullyingTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Deskripsi Kejadian *</Label>
                    <Textarea
                      id="description"
                      placeholder="Ceritakan secara detail apa yang terjadi..."
                      className="min-h-[150px] rounded-xl resize-none"
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Jelaskan kronologi kejadian, siapa yang terlibat, dan dampaknya terhadap Anda.
                    </p>
                  </div>

                  {/* Evidence Upload */}
                  <div className="space-y-2">
                    <Label>Bukti (Opsional)</Label>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <input
                          type="file"
                          multiple
                          accept="image/*,video/*"
                          onChange={handleFileChange}
                          className="hidden"
                          id="file-upload"
                        />
                        <label htmlFor="file-upload" className="cursor-pointer">
                          <FileImage className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm font-medium">Upload Foto/Video</p>
                          <p className="text-xs text-muted-foreground">PNG, JPG, MP4 (max 10MB)</p>
                        </label>
                      </div>
                    </div>
                    {files.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {files.map((file, index) => (
                          <div key={index} className="flex items-center gap-2 px-3 py-1 bg-secondary rounded-lg text-sm">
                            <FileImage className="w-4 h-4" />
                            {file.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Link Evidence */}
                  <div className="space-y-2">
                    <Label htmlFor="link">Link Bukti Online (Opsional)</Label>
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="link"
                        type="url"
                        placeholder="https://..."
                        className="pl-10 h-12 rounded-xl"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div className="space-y-2">
                    <Label htmlFor="location">Tempat Kejadian (Opsional)</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="location"
                        placeholder="Contoh: Sekolah XYZ, Jakarta"
                        className="pl-10 h-12 rounded-xl"
                      />
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="space-y-2">
                    <Label htmlFor="datetime">Tanggal & Waktu Kejadian (Opsional)</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="datetime"
                        type="datetime-local"
                        className="pl-10 h-12 rounded-xl"
                      />
                    </div>
                  </div>

                  {/* Anonymous Option */}
                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-secondary/50">
                    <Checkbox
                      id="anonymous"
                      checked={isAnonymous}
                      onCheckedChange={(checked) => setIsAnonymous(checked as boolean)}
                      className="mt-0.5"
                    />
                    <div className="space-y-1">
                      <Label htmlFor="anonymous" className="font-medium cursor-pointer">
                        Laporkan secara anonim
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Identitas Anda tidak akan ditampilkan kepada siapa pun, 
                        termasuk konselor yang menangani laporan.
                      </p>
                    </div>
                  </div>

                  {/* Info Box */}
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-info/10 border border-info/20">
                    <Info className="w-5 h-5 text-info shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-info">Informasi Penting</p>
                      <p className="text-muted-foreground">
                        Setelah mengirim laporan, Anda akan mendapatkan nomor referensi 
                        untuk memantau status laporan. Simpan nomor tersebut dengan baik.
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="xl"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Mengirim Laporan...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Kirim Laporan
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
