"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ClipboardList, Search, Edit, Save, X, Calendar, Users, TrendingUp } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface AttendanceRecord {
  id: string
  date: string
  class: string
  time: string
  students: {
    id: string
    name: string
    nim: string
    present: boolean
  }[]
}

export function CheckAttendancePage() {
  const [selectedClass, setSelectedClass] = useState("")
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7))
  const [searchTerm, setSearchTerm] = useState("")
  const [editingRecord, setEditingRecord] = useState<AttendanceRecord | null>(null)

  const [attendanceRecords] = useState<AttendanceRecord[]>([
    {
      id: "1",
      date: "2024-01-15",
      class: "Algoritma dan Pemrograman - A",
      time: "07:00 - 08:40",
      students: [
        { id: "1", name: "Andi Pratama", nim: "2021001", present: true },
        { id: "2", name: "Sari Dewi", nim: "2021002", present: true },
        { id: "3", name: "Budi Santoso", nim: "2021003", present: false },
        { id: "4", name: "Maya Sari", nim: "2021004", present: true },
        { id: "5", name: "Rizki Ramadhan", nim: "2021005", present: true },
      ],
    },
    {
      id: "2",
      date: "2024-01-16",
      class: "Struktur Data - B",
      time: "08:40 - 10:20",
      students: [
        { id: "1", name: "Andi Pratama", nim: "2021001", present: false },
        { id: "2", name: "Sari Dewi", nim: "2021002", present: true },
        { id: "3", name: "Budi Santoso", nim: "2021003", present: true },
        { id: "4", name: "Maya Sari", nim: "2021004", present: true },
        { id: "6", name: "Indah Permata", nim: "2021006", present: true },
      ],
    },
    {
      id: "3",
      date: "2024-01-17",
      class: "Basis Data - A",
      time: "10:30 - 12:10",
      students: [
        { id: "1", name: "Andi Pratama", nim: "2021001", present: true },
        { id: "2", name: "Sari Dewi", nim: "2021002", present: true },
        { id: "3", name: "Budi Santoso", nim: "2021003", present: true },
        { id: "7", name: "Fajar Nugroho", nim: "2021007", present: false },
        { id: "8", name: "Dewi Lestari", nim: "2021008", present: true },
      ],
    },
  ])

  const classes = [
    "Semua Mata Kuliah",
    "Algoritma dan Pemrograman - A",
    "Struktur Data - B",
    "Basis Data - A",
    "Pemrograman Web - C",
  ]

  const filteredRecords = attendanceRecords.filter((record) => {
    const matchesClass = !selectedClass || selectedClass === "Semua Mata Kuliah" || record.class === selectedClass
    const matchesMonth = record.date.startsWith(selectedMonth)
    const matchesSearch =
      !searchTerm ||
      record.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.students.some((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.nim.includes(searchTerm))
    return matchesClass && matchesMonth && matchesSearch
  })

  const handleEditAttendance = (record: AttendanceRecord) => {
    setEditingRecord({ ...record })
  }

  const handleSaveEdit = () => {
    // In a real app, this would update the backend
    alert("Perubahan absensi berhasil disimpan!")
    setEditingRecord(null)
  }

  const toggleStudentAttendance = (studentId: string) => {
    if (!editingRecord) return
    setEditingRecord({
      ...editingRecord,
      students: editingRecord.students.map((student) =>
        student.id === studentId ? { ...student, present: !student.present } : student,
      ),
    })
  }

  const getAttendanceStats = () => {
    const totalSessions = filteredRecords.length
    const totalStudents = filteredRecords.reduce((sum, record) => sum + record.students.length, 0)
    const totalPresent = filteredRecords.reduce(
      (sum, record) => sum + record.students.filter((s) => s.present).length,
      0,
    )
    const attendanceRate = totalStudents > 0 ? Math.round((totalPresent / totalStudents) * 100) : 0

    return { totalSessions, totalStudents, totalPresent, attendanceRate }
  }

  const stats = getAttendanceStats()

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <ClipboardList className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Cek Absensi</h1>
          <p className="text-muted-foreground">Lihat dan edit data kehadiran mahasiswa</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Sesi</p>
                <p className="text-2xl font-bold text-foreground">{stats.totalSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/20">
                <Users className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Mahasiswa</p>
                <p className="text-2xl font-bold text-foreground">{stats.totalStudents}</p>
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
                <p className="text-sm text-muted-foreground">Hadir</p>
                <p className="text-2xl font-bold text-foreground">{stats.totalPresent}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tingkat Kehadiran</p>
                <p className="text-2xl font-bold text-primary">{stats.attendanceRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Data</CardTitle>
          <CardDescription>Filter data absensi berdasarkan mata kuliah, bulan, atau pencarian</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="class-filter">Mata Kuliah</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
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
              <Label htmlFor="month-filter">Bulan</Label>
              <Input
                id="month-filter"
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="search">Pencarian</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Cari mata kuliah atau mahasiswa..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Records */}
      <Card>
        <CardHeader>
          <CardTitle>Data Absensi</CardTitle>
          <CardDescription>Daftar semua sesi perkuliahan dan kehadiran mahasiswa</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <ClipboardList className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Tidak ada data absensi yang ditemukan</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Mata Kuliah</TableHead>
                    <TableHead>Waktu</TableHead>
                    <TableHead>Kehadiran</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => {
                    const presentCount = record.students.filter((s) => s.present).length
                    const totalCount = record.students.length
                    const attendancePercentage = Math.round((presentCount / totalCount) * 100)

                    return (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">
                          {new Date(record.date).toLocaleDateString("id-ID", {
                            weekday: "short",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </TableCell>
                        <TableCell>{record.class}</TableCell>
                        <TableCell>{record.time}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={
                                attendancePercentage >= 80
                                  ? "default"
                                  : attendancePercentage >= 60
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {presentCount}/{totalCount} ({attendancePercentage}%)
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => handleEditAttendance(record)}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Edit Absensi</DialogTitle>
                                <DialogDescription>
                                  {record.class} - {new Date(record.date).toLocaleDateString("id-ID")} ({record.time})
                                </DialogDescription>
                              </DialogHeader>
                              {editingRecord && (
                                <div className="space-y-4">
                                  <div className="max-h-96 overflow-y-auto space-y-2">
                                    {editingRecord.students.map((student) => (
                                      <div
                                        key={student.id}
                                        className={`
                                          flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors
                                          ${student.present ? "bg-secondary/20 border-secondary" : "bg-card border-border hover:bg-muted/50"}
                                        `}
                                        onClick={() => toggleStudentAttendance(student.id)}
                                      >
                                        <div>
                                          <p className="font-medium">{student.name}</p>
                                          <p className="text-sm text-muted-foreground">NIM: {student.nim}</p>
                                        </div>
                                        <Badge variant={student.present ? "default" : "secondary"}>
                                          {student.present ? "Hadir" : "Tidak Hadir"}
                                        </Badge>
                                      </div>
                                    ))}
                                  </div>
                                  <div className="flex justify-end gap-2">
                                    <Button variant="outline" onClick={() => setEditingRecord(null)}>
                                      <X className="h-4 w-4 mr-2" />
                                      Batal
                                    </Button>
                                    <Button onClick={handleSaveEdit}>
                                      <Save className="h-4 w-4 mr-2" />
                                      Simpan
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
