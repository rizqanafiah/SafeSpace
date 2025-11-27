import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Shield,
  LayoutDashboard,
  Users,
  BookOpen,
  BarChart3,
  Settings,
  Bell,
  Search,
  Plus,
  Trash2,
  Edit,
  User,
  Menu,
  LogOut,
  TrendingUp,
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
} from "recharts";

const sidebarItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { name: "Kelola Konselor", icon: Users, href: "/admin/konselor" },
  { name: "Konten Edukasi", icon: BookOpen, href: "/admin/edukasi" },
  { name: "Statistik", icon: BarChart3, href: "/admin/statistik" },
  { name: "Pengaturan", icon: Settings, href: "/admin/pengaturan" },
];

const statCards = [
  {
    title: "Total Laporan",
    value: "1,247",
    icon: FileText,
    color: "bg-primary/10 text-primary",
    trend: "+12% dari bulan lalu",
  },
  {
    title: "Kasus Aktif",
    value: "89",
    icon: Clock,
    color: "bg-warning/10 text-warning",
    trend: "28 prioritas tinggi",
  },
  {
    title: "Konselor Aktif",
    value: "24",
    icon: Users,
    color: "bg-success/10 text-success",
    trend: "18 online saat ini",
  },
  {
    title: "Konten Edukasi",
    value: "156",
    icon: BookOpen,
    color: "bg-info/10 text-info",
    trend: "12 artikel baru",
  },
];

const counselors = [
  { id: 1, name: "Dr. Sarah Wijaya", role: "Konselor Senior", status: "online", cases: 45 },
  { id: 2, name: "Ahmad Pratama, M.Psi", role: "Konselor", status: "online", cases: 32 },
  { id: 3, name: "Lisa Anggraini, S.Psi", role: "Konselor Junior", status: "offline", cases: 18 },
  { id: 4, name: "Budi Santoso, M.Psi", role: "Konselor", status: "online", cases: 28 },
];

const monthlyData = [
  { month: "Jan", reports: 145 },
  { month: "Feb", reports: 162 },
  { month: "Mar", reports: 148 },
  { month: "Apr", reports: 185 },
  { month: "May", reports: 172 },
  { month: "Jun", reports: 198 },
];

const bullyingDistribution = [
  { name: "Cyber", value: 40, color: "#3b82f6" },
  { name: "Verbal", value: 25, color: "#f59e0b" },
  { name: "Fisik", value: 15, color: "#ef4444" },
  { name: "Sosial", value: 12, color: "#8b5cf6" },
  { name: "Seksual", value: 8, color: "#ec4899" },
];

export default function AdminDashboard() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-200 lg:relative lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-sidebar-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-sidebar-primary" />
              </div>
              <div>
                <span className="font-bold text-lg">SafeSpace</span>
                <p className="text-xs text-sidebar-foreground/60">Admin Panel</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  location.pathname === item.href
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Admin Profile */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Administrator</p>
                <p className="text-xs text-sidebar-foreground/60">Super Admin</p>
              </div>
            </div>
            <Link to="/">
              <Button variant="ghost" size="sm" className="w-full justify-start text-sidebar-foreground/70">
                <LogOut className="w-4 h-4 mr-2" />
                Keluar
              </Button>
            </Link>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-card border-b border-border">
          <div className="flex items-center justify-between px-4 lg:px-6 h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl hover:bg-muted/50"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-xl font-semibold">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Cari..." className="pl-9 w-64 h-10 rounded-xl" />
              </div>
              <button className="relative p-2 rounded-xl hover:bg-muted/50">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-destructive" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 lg:p-6 space-y-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stat.trend}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Monthly Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Laporan Bulanan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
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
                      <Bar dataKey="reports" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Distribusi Jenis Perundungan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPie>
                      <Pie
                        data={bullyingDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {bullyingDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPie>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-3 justify-center">
                  {bullyingDistribution.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Counselors Management */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Kelola Konselor
              </CardTitle>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Tambah Konselor
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Nama</TableHead>
                      <TableHead className="font-semibold">Jabatan</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold">Kasus Ditangani</TableHead>
                      <TableHead className="font-semibold text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {counselors.map((counselor) => (
                      <TableRow key={counselor.id} className="hover:bg-muted/30">
                        <TableCell className="font-medium">{counselor.name}</TableCell>
                        <TableCell>{counselor.role}</TableCell>
                        <TableCell>
                          <Badge variant={counselor.status === "online" ? "success" : "secondary"}>
                            {counselor.status === "online" ? "Online" : "Offline"}
                          </Badge>
                        </TableCell>
                        <TableCell>{counselor.cases} kasus</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users, title: "Tambah Konselor", desc: "Kelola tim", href: "/admin/konselor" },
              { icon: Upload, title: "Upload Konten", desc: "Materi edukasi", href: "/admin/edukasi" },
              { icon: BarChart3, title: "Lihat Statistik", desc: "Analisis data", href: "/admin/statistik" },
              { icon: Settings, title: "Pengaturan", desc: "Konfigurasi sistem", href: "/admin/pengaturan" },
            ].map((item, index) => (
              <Link key={index} to={item.href}>
                <Card className="cursor-pointer hover:border-primary/20 h-full">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
