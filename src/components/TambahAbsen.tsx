"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { CalendarDays, Users, Save, Plus, Square, UserCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Student {
  id: string
  name: string
  nim: string
  status: "hadir" | "sakit" | "izin" | "alpha" | "belum"
}

interface AttendanceSession {
  id: string
  className: string
  date: string
  time: string
  isActive: boolean
  students: Student[]
}

export function AddAttendancePage() {
  const [selectedClass, setSelectedClass] = useState("")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [selectedTime, setSelectedTime] = useState("")
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [currentSession, setCurrentSession] = useState<AttendanceSession | null>(null)

  const [students, setStudents] = useState<Student[]>([
    { id: "1", name: "Andi Pratama", nim: "2021001", status: "belum" },
    { id: "2", name: "Sari Dewi", nim: "2021002", status: "belum" },
    { id: "3", name: "Budi Santoso", nim: "2021003", status: "belum" },
    { id: "4", name: "Maya Sari", nim: "2021004", status: "belum" },
    { id: "5", name: "Rizki Ramadhan", nim: "2021005", status: "belum" },
    { id: "6", name: "Indah Permata", nim: "2021006", status: "belum" },
    { id: "7", name: "Fajar Nugroho", nim: "2021007", status: "belum" },
    { id: "8", name: "Dewi Lestari", nim: "2021008", status: "belum" },
  ])

  const classes = ["Algoritma dan Pemrograman - A", "Struktur Data - B", "Basis Data - A", "Pemrograman Web - C"]
  const timeSlots = ["07:00 - 08:40", "08:40 - 10:20", "10:30 - 12:10", "13:00 - 14:40", "14:40 - 16:20"]

  const handleStudentStatusChange = (studentId: string, status: Student["status"]) => {
    setStudents((prev) => prev.map((student) => (student.id === studentId ? { ...student, status } : student)))
  }

  const handleStartSession = () => {
    if (!selectedClass || !selectedTime) return

    const session: AttendanceSession = {
      id: Date.now().toString(),
      className: selectedClass,
      date: selectedDate,
      time: selectedTime,
      isActive: true,
      students: students.map((s) => ({ ...s, status: "belum" })),
    }

    setCurrentSession(session)
    setIsSessionActive(true)
    setStudents(session.students)
  }

  const handleStopSession = () => {
    setIsSessionActive(false)
    setCurrentSession(null)
  }

  const handleSaveAttendance = () => {
    if (!currentSession) return

    const stats = {
      hadir: students.filter((s) => s.status === "hadir").length,
      sakit: students.filter((s) => s.status === "sakit").length,
      izin: students.filter((s) => s.status === "izin").length,
      alpha: students.filter((s) => s.status === "alpha").length,
      belum: students.filter((s) => s.status === "belum").length,
    }

    alert(
      `Sesi absensi berhasil disimpan!\n` +
        `Hadir: ${stats.hadir} mahasiswa\n` +
        `Sakit: ${stats.sakit} mahasiswa\n` +
        `Izin: ${stats.izin} mahasiswa\n` +
        `Alpha: ${stats.alpha} mahasiswa\n` +
        `Belum absen: ${stats.belum} mahasiswa`,
    )
  }

  const getStatusStyle = (status: Student["status"]) => {
    switch (status) {
      case "hadir":
        return "bg-[var(--status-present)] text-[var(--status-present-foreground)]"
      case "sakit":
        return "bg-[var(--status-sick)] text-[var(--status-sick-foreground)]"
      case "izin":
        return "bg-[var(--status-permission)] text-[var(--status-permission-foreground)]"
      case "alpha":
        return "bg-[var(--status-absent)] text-[var(--status-absent-foreground)]"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusLabel = (status: Student["status"]) => {
    switch (status) {
      case "hadir":
        return "Hadir"
      case "sakit":
        return "Sakit"
      case "izin":
        return "Izin"
      case "alpha":
        return "Alpha"
      default:
        return "Belum Absen"
    }
  }

  const stats = {
    hadir: students.filter((s) => s.status === "hadir").length,
    sakit: students.filter((s) => s.status === "sakit").length,
    izin: students.filter((s) => s.status === "izin").length,
    alpha: students.filter((s) => s.status === "alpha").length,
    belum: students.filter((s) => s.status === "belum").length,
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <Plus className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Buat Sesi Absensi</h1>
          <p className="text-muted-foreground">Buka sesi absensi untuk mahasiswa bergabung</p>
        </div>
      </div>

      {/* Session Control */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" />
            Kontrol Sesi Absensi
          </CardTitle>
          <CardDescription>Atur informasi perkuliahan dan kelola sesi absensi</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="class">Mata Kuliah</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass} disabled={isSessionActive}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih mata kuliah" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((className) => (
                    <SelectItem key={className} value={className}>
                      {className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Tanggal</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                disabled={isSessionActive}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Waktu</Label>
              <Select value={selectedTime} onValueChange={setSelectedTime} disabled={isSessionActive}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih waktu" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div
                className={`h-3 w-3 rounded-full ${isSessionActive ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}
              />
              <div>
                <p className="font-medium">Status Sesi: {isSessionActive ? "Aktif" : "Tidak Aktif"}</p>
                <p className="text-sm text-muted-foreground">
                  {isSessionActive ? "Mahasiswa dapat bergabung dan melakukan absensi" : "Sesi belum dimulai"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Label htmlFor="session-toggle" className="text-sm font-medium">
                {isSessionActive ? "Tutup Sesi" : "Buka Sesi"}
              </Label>
              <Switch
                id="session-toggle"
                checked={isSessionActive}
                onCheckedChange={(checked: boolean) => {
                  if (checked) {
                    handleStartSession()
                  } else {
                    handleStopSession()
                  }
                }}
                disabled={!selectedClass || !selectedTime}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      {isSessionActive && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-[var(--status-present)]">{stats.hadir}</div>
              <div className="text-sm text-muted-foreground">Hadir</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-[var(--status-sick)]">{stats.sakit}</div>
              <div className="text-sm text-muted-foreground">Sakit</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-[var(--status-permission)]">{stats.izin}</div>
              <div className="text-sm text-muted-foreground">Izin</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-[var(--status-absent)]">{stats.alpha}</div>
              <div className="text-sm text-muted-foreground">Alpha</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-muted-foreground">{stats.belum}</div>
              <div className="text-sm text-muted-foreground">Belum Absen</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Student List */}
      {isSessionActive && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Daftar Mahasiswa
            </CardTitle>
            <CardDescription>Kelola status kehadiran mahasiswa</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {students.map((student) => (
                <div key={student.id} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <UserCheck className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{student.name}</p>
                      <p className="text-sm text-muted-foreground">NIM: {student.nim}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Badge className={getStatusStyle(student.status)}>{getStatusLabel(student.status)}</Badge>
                    <Select
                      value={student.status}
                      onValueChange={(value: Student["status"]) => handleStudentStatusChange(student.id, value)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hadir">Hadir</SelectItem>
                        <SelectItem value="sakit">Sakit</SelectItem>
                        <SelectItem value="izin">Izin</SelectItem>
                        <SelectItem value="alpha">Alpha</SelectItem>
                        <SelectItem value="belum">Belum Absen</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      {isSessionActive && (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={handleStopSession}>
            <Square className="h-4 w-4 mr-2" />
            Tutup Sesi
          </Button>
          <Button onClick={handleSaveAttendance} className="bg-primary hover:bg-primary/90">
            <Save className="h-4 w-4 mr-2" />
            Simpan Absensi
          </Button>
        </div>
      )}
    </div>
  )
}
