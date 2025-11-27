import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Shield,
  LayoutDashboard,
  FileText,
  MessageCircle,
  History,
  User,
  Bell,
  Search,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Eye,
  Play,
  Smartphone,
  HandHeart,
  MessageSquareOff,
  UserX,
  Menu,
  X,
  LogOut,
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

const sidebarItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/konselor" },
  { name: "Laporan Masuk", icon: FileText, href: "/konselor/laporan" },
  { name: "Chat Konsultasi", icon: MessageCircle, href: "/konselor/chat" },
  { name: "Riwayat Kasus", icon: History, href: "/konselor/riwayat" },
  { name: "Profil", icon: User, href: "/konselor/profil" },
];

const statCards = [
  {
    title: "Laporan Baru",
    value: "12",
    icon: AlertTriangle,
    color: "bg-warning/10 text-warning",
    trend: "+3 hari ini",
  },
  {
    title: "Dalam Proses",
    value: "28",
    icon: Clock,
    color: "bg-info/10 text-info",
    trend: "8 prioritas",
  },
  {
    title: "Selesai",
    value: "156",
    icon: CheckCircle2,
    color: "bg-success/10 text-success",
    trend: "+12 minggu ini",
  },
];

const recentReports = [
  {
    id: "RPT-2024-001",
    type: "cyberbullying",
    typeIcon: Smartphone,
    summary: "Pelecehan di media sosial dengan ancaman",
    status: "baru",
    date: "2024-01-15",
    priority: "high",
  },
  {
    id: "RPT-2024-002",
    type: "verbal",
    typeIcon: MessageSquareOff,
    summary: "Bullying verbal di lingkungan sekolah",
    status: "verifikasi",
    date: "2024-01-14",
    priority: "medium",
  },
  {
    id: "RPT-2024-003",
    type: "fisik",
    typeIcon: HandHeart,
    summary: "Kekerasan fisik di area bermain",
    status: "pendampingan",
    date: "2024-01-13",
    priority: "high",
  },
  {
    id: "RPT-2024-004",
    type: "sosial",
    typeIcon: UserX,
    summary: "Pengucilan dan penyebaran rumor",
    status: "selesai",
    date: "2024-01-12",
    priority: "low",
  },
];

const statusConfig = {
  baru: { label: "Baru", variant: "new" as const },
  verifikasi: { label: "Diverifikasi", variant: "info" as const },
  pendampingan: { label: "Dalam Pendampingan", variant: "processing" as const },
  selesai: { label: "Selesai", variant: "completed" as const },
};

export default function KonselorDashboard() {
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
                <p className="text-xs text-sidebar-foreground/60">Portal Konselor</p>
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

          {/* User Profile */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Dr. Sarah Wijaya</p>
                <p className="text-xs text-sidebar-foreground/60">Konselor Senior</p>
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
              <h1 className="text-xl font-semibold">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Cari laporan..."
                  className="pl-9 w-64 h-10 rounded-xl"
                />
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
          <div className="grid sm:grid-cols-3 gap-4">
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

          {/* Recent Reports */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Laporan Terbaru</CardTitle>
              <Link to="/konselor/laporan">
                <Button variant="ghost" size="sm">
                  Lihat Semua
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">ID Laporan</TableHead>
                      <TableHead className="font-semibold">Jenis</TableHead>
                      <TableHead className="font-semibold hidden md:table-cell">Ringkasan</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentReports.map((report) => (
                      <TableRow key={report.id} className="hover:bg-muted/30">
                        <TableCell className="font-medium">{report.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <report.typeIcon className="w-4 h-4 text-muted-foreground" />
                            <span className="capitalize hidden sm:inline">{report.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell max-w-[200px] truncate">
                          {report.summary}
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusConfig[report.status as keyof typeof statusConfig].variant}>
                            {statusConfig[report.status as keyof typeof statusConfig].label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Eye className="w-4 h-4" />
                            </Button>
                            {report.status !== "selesai" && (
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Play className="w-4 h-4" />
                              </Button>
                            )}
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
              { icon: FileText, title: "Laporan Baru", desc: "12 menunggu", color: "text-warning" },
              { icon: MessageCircle, title: "Chat Aktif", desc: "5 percakapan", color: "text-success" },
              { icon: History, title: "Kasus Minggu Ini", desc: "23 ditangani", color: "text-info" },
              { icon: AlertTriangle, title: "Prioritas Tinggi", desc: "3 urgent", color: "text-destructive" },
            ].map((item, index) => (
              <Card key={index} className="cursor-pointer hover:border-primary/20">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
