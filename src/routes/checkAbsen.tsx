import { createFileRoute } from "@tanstack/react-router"
import { CheckAttendancePage } from "@/components/CheckAbsen"

export const Route = createFileRoute("/checkAbsen")({
  component: CheckAttendancePage,
})
