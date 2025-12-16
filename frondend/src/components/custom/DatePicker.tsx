"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type DatePickerProps = {
  date?: string
  onUpdate: (date: string) => void
}

export function DatePicker({ date: initialDate, onUpdate }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  // преобразуем initialDate в Date и Time
  const [date, setDate] = React.useState<Date | undefined>(
    initialDate ? new Date(initialDate.replace(" ", "T")) : undefined
  )
  const [time, setTime] = React.useState(
    initialDate
      ? initialDate.split(" ")[1] // HH:mm
      : "12:00"
  )

  const combineToFormat = (d: Date, time: string) => {
    const [h, m] = time.split(":").map(Number)
    const local = new Date(
      d.getFullYear(),
      d.getMonth(),
      d.getDate(),
      h,
      m,
      0,
      0
    )
    const pad = (n: number) => String(n).padStart(2, "0")
    return `${local.getFullYear()}-${pad(local.getMonth() + 1)}-${pad(local.getDate())} ${pad(local.getHours())}:${pad(local.getMinutes())}`
  }

  const handleSelect = (d: Date | undefined) => {
    setDate(d)
    if (!d) return
    const formatted = combineToFormat(d, time)
    onUpdate(formatted)
    setOpen(false)
  }

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = e.target.value
    setTime(newTime)
    if (date) {
      const formatted = combineToFormat(date, newTime)
      onUpdate(formatted)
    }
  }

  return (
    <div className="flex flex-col">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="justify-between font-normal"
          >
            {date
              ? `${date.toLocaleDateString()} ${time}`
              : "Select date & time"}
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto overflow-hidden p-3" align="start">
          <div className="flex flex-col gap-4">
            <Calendar
              mode="single"
              selected={date}
              weekStartsOn={1}
              onSelect={handleSelect}
              captionLayout="dropdown"
            />

            <div className="flex items-center gap-2">
              <Label className="text-sm">Time:</Label>
              <input
                type="time"
                value={time}
                onChange={handleTimeChange}
                className="border rounded px-2 py-1"
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
