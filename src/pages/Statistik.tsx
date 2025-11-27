import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Calendar,
  Shield,
  Smartphone,
  HandHeart,
  MessageSquareOff,
  UserX,
  Ban,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPie,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

const monthlyData = [
  { month: "Jan", cyber: 45, physical: 20, verbal: 35, social: 15 },
  { month: "Feb", cyber: 52, physical: 18, verbal: 40, social: 22 },
  { month: "Mar", cyber: 48, physical: 25, verbal: 38, social: 18 },
  { month: "Apr", cyber: 61, physical: 22, verbal: 42, social: 25 },
  { month: "May", cyber: 55, physical: 19, verbal: 45, social: 20 },
  { month: "Jun", cyber: 67, physical: 24, verbal: 50, social: 28 },
];

const bullyingTypeData = [
  { name: "Cyberbullying", value: 40, color: "#3b82f6" },
  { name: "Verbal", value: 25, color: "#f59e0b" },
  { name: "Fisik", value: 15, color: "#ef4444" },
  { name: "Sosial", value: 12, color: "#8b5cf6" },
  { name: "Seksual", value: 8, color: "#ec4899" },
];

const actionData = [
  { name: "Konseling", value: 35, color: "#22c55e" },
  { name: "Mediasi", value: 25, color: "#3b82f6" },
  { name: "Eskalasi", value: 20, color: "#f59e0b" },
  { name: "Edukasi", value: 20, color: "#8b5cf6" },
];

const trendData = [
  { month: "Jan", online: 45, offline: 70 },
  { month: "Feb", online: 52, offline: 62 },
  { month: "Mar", online: 48, offline: 58 },
  { month: "Apr", online: 61, offline: 55 },
  { month: "May", online: 55, offline: 52 },
  { month: "Jun", online: 67, offline: 48 },
];

const statCards = [
  {
    title: "Total Laporan",
    value: "1,247",
    change: "+12%",
    trend: "up",
    icon: BarChart3,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Kasus Selesai",
    value: "892",
    change: "+18%",
    trend: "up",
    icon: CheckCircle2,
    color: "bg-success/10 text-success",
  },
  {
    title: "Sedang Ditangani",
    value: "243",
    change: "-5%",
    trend: "down",
    icon: Clock,
    color: "bg-warning/10 text-warning",
  },
  {
    title: "Rata-rata Penyelesaian",
    value: "3.2 hari",
    change: "-15%",
    trend: "down",
    icon: TrendingUp,
    color: "bg-info/10 text-info",
  },
];

export default function Statistik() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 md:pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-4">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-secondary-foreground">
                Data Publik
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Statistik Perundungan
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Data agregat dan anonim tentang tren perundungan. Informasi ini membantu 
              kita memahami masalah dan merancang solusi yang lebih baik.
            </p>
          </div>

          {/* Privacy Notice */}
          <Card className="mb-8 bg-safespace-lavender border-primary/10 animate-slide-up animation-delay-100">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Data Anonim & Agregat</p>
                <p className="text-xs text-muted-foreground">
                  Semua statistik tidak mengandung informasi pribadi. Data dikumpulkan 
                  untuk keperluan edukasi dan pencegahan.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Stat Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-slide-up animation-delay-200">
            {statCards.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <Badge
                      variant={stat.trend === "up" ? "success" : "safe"}
                      className="text-xs"
                    >
                      {stat.change}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Trend Chart */}
            <Card className="animate-slide-up animation-delay-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Tren: Online vs Offline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "12px",
                        }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="online"
                        name="Cyberbullying"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        dot={{ fill: "#3b82f6" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="offline"
                        name="Real-life"
                        stroke="#ef4444"
                        strokeWidth={3}
                        dot={{ fill: "#ef4444" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Bullying Type Distribution */}
            <Card className="animate-slide-up animation-delay-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-primary" />
                  Distribusi Jenis Perundungan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPie>
                      <Pie
                        data={bullyingTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {bullyingTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "12px",
                        }}
                      />
                    </RechartsPie>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-3 justify-center mt-4">
                  {bullyingTypeData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Bar Chart */}
            <Card className="animate-slide-up animation-delay-400">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Laporan Bulanan per Kategori
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "12px",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="cyber" name="Cyber" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="verbal" name="Verbal" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="physical" name="Fisik" fill="#ef4444" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="social" name="Sosial" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Action Distribution */}
            <Card className="animate-slide-up animation-delay-400">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Kategori Tindakan Lanjut
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPie>
                      <Pie
                        data={actionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {actionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "12px",
                        }}
                      />
                    </RechartsPie>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-3 justify-center mt-4">
                  {actionData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
