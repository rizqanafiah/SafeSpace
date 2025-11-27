import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  MessageCircle,
  Send,
  User,
  Shield,
  AlertTriangle,
  Heart,
  Phone,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  text: string;
  sender: "user" | "counselor";
  timestamp: Date;
}

const quickResponses = [
  { icon: AlertTriangle, text: "Saya butuh bantuan darurat", color: "text-destructive" },
  { icon: Heart, text: "Saya butuh saran", color: "text-primary" },
  { icon: MessageCircle, text: "Saya ingin bercerita", color: "text-info" },
];

export default function Konsultasi() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Halo! Selamat datang di SafeSpace. Saya adalah konselor yang siap membantu Anda. Apa yang bisa saya bantu hari ini?",
      sender: "counselor",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate counselor response
    setTimeout(() => {
      const counselorResponse: Message = {
        id: messages.length + 2,
        text: "Terima kasih sudah berbagi dengan saya. Saya mengerti ini mungkin sulit untuk Anda. Bisa ceritakan lebih lanjut tentang situasi yang Anda alami?",
        sender: "counselor",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, counselorResponse]);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 md:pt-32 pb-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-4">
                <MessageCircle className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-secondary-foreground">
                  Konsultasi Aman
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Chat dengan Konselor
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Bicarakan masalah Anda dengan konselor profesional kami. 
                Semua percakapan bersifat rahasia dan anonim.
              </p>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-4 animate-slide-up animation-delay-100">
                <Card className="p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                      <User className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <p className="font-medium">Konselor Online</p>
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                        <span className="text-xs text-muted-foreground">Tersedia</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Shield className="w-4 h-4" />
                      <span>Bersertifikasi</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Respons &lt; 5 menit</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-destructive/5 border-destructive/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4 text-destructive" />
                    <span className="font-medium text-sm">Darurat?</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Jika Anda dalam bahaya segera, hubungi:
                  </p>
                  <p className="font-bold text-lg text-destructive">119 ext 8</p>
                </Card>
              </div>

              {/* Chat Area */}
              <div className="lg:col-span-3 animate-slide-up animation-delay-200">
                <Card className="h-[600px] flex flex-col">
                  {/* Chat Header */}
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                        <User className="w-5 h-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">Konselor SafeSpace</p>
                        <p className="text-xs text-success">Online</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Shield className="w-4 h-4" />
                      <span>Terenkripsi</span>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={cn(
                          "flex",
                          message.sender === "user" ? "justify-end" : "justify-start"
                        )}
                      >
                        <div
                          className={cn(
                            "max-w-[80%] rounded-2xl px-4 py-3",
                            message.sender === "user"
                              ? "bg-primary text-primary-foreground rounded-br-md"
                              : "bg-secondary text-secondary-foreground rounded-bl-md"
                          )}
                        >
                          <p className="text-sm">{message.text}</p>
                          <p
                            className={cn(
                              "text-xs mt-1",
                              message.sender === "user"
                                ? "text-primary-foreground/60"
                                : "text-muted-foreground"
                            )}
                          >
                            {message.timestamp.toLocaleTimeString("id-ID", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Responses */}
                  <div className="px-4 py-2 border-t border-border">
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {quickResponses.map((response, index) => (
                        <button
                          key={index}
                          onClick={() => sendMessage(response.text)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors text-sm whitespace-nowrap"
                        >
                          <response.icon className={cn("w-4 h-4", response.color)} />
                          {response.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input */}
                  <form onSubmit={handleSubmit} className="p-4 border-t border-border">
                    <div className="flex gap-3">
                      <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Ketik pesan Anda..."
                        className="flex-1 h-12 rounded-xl"
                      />
                      <Button type="submit" size="lg" className="px-6">
                        <Send className="w-5 h-5" />
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
