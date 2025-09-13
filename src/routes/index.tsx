import { createFileRoute } from "@tanstack/react-router"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Home, UserPlus, ClipboardList, TrendingUp, Users, Calendar, Clock } from "lucide-react"

export const Route = createFileRoute("/")({
  component: Dashboard,
})

function Dashboard() {
  const todayStats = {
    totalSessions: 3,
    completedSessions: 1,
    activeSession: 1,
    upcomingSessions: 1,
    totalStudents: 45,
    presentStudents: 38,
    attendanceRate: 84,
  }

  const recentSessions = [
    {
      id: 1,
      class: "Algoritma dan Pemrograman - A",
      time: "07:00 - 08:40",
      status: "completed",
      attendance: "18/20",
      percentage: 90,
    },
    {
      id: 2,
      class: "Struktur Data - B",
      time: "08:40 - 10:20",
      status: "active",
      attendance: "15/18",
      percentage: 83,
    },
    {
      id: 3,
      class: "Basis Data - A",
      time: "10:30 - 12:10",
      status: "upcoming",
      attendance: "0/22",
      percentage: 0,
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-[var(--status-present)] text-[var(--status-present-foreground)]">Selesai</Badge>
      case "active":
        return <Badge className="bg-[var(--status-sick)] text-[var(--status-sick-foreground)]">Aktif</Badge>
      case "upcoming":
        return <Badge variant="outline">Akan Datang</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <Home className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Dosen</h1>
          <p className="text-muted-foreground">Selamat datang kembali, Dr. Ahmad Santoso</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sesi Hari Ini</p>
                <p className="text-2xl font-bold text-foreground">{todayStats.totalSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--status-present)]/20">
                <Users className="h-5 w-5 text-[var(--status-present)]" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Mahasiswa Hadir</p>
                <p className="text-2xl font-bold text-foreground">{todayStats.presentStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/50">
                <TrendingUp className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tingkat Kehadiran</p>
                <p className="text-2xl font-bold text-primary">{todayStats.attendanceRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/20">
                <Clock className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sesi Aktif</p>
                <p className="text-2xl font-bold text-foreground">{todayStats.activeSession}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Aksi Cepat</CardTitle>
          <CardDescription>Kelola absensi dengan mudah</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button className="h-20 flex-col gap-2 bg-primary hover:bg-primary/90" size="lg">
              <UserPlus className="h-6 w-6" />
              <span>Buat Sesi Absensi</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" size="lg">
              <ClipboardList className="h-6 w-6" />
              <span>Cek Data Absensi</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Sesi Perkuliahan Hari Ini</CardTitle>
          <CardDescription>Daftar sesi perkuliahan dan status kehadiran</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{session.class}</p>
                    <p className="text-sm text-muted-foreground">{session.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{session.attendance}</p>
                    <p className="text-xs text-muted-foreground">{session.percentage}% hadir</p>
                  </div>
                  {getStatusBadge(session.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
