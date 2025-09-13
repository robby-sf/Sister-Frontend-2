import { createFileRoute } from '@tanstack/react-router'
import { AddAttendancePage } from "@/components/TambahAbsen"

export const Route = createFileRoute('/tambahAbsen')({
  component: AddAttendancePage,
})
