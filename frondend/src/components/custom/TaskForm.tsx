import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "../ui/card"
import { Button } from "../ui/button"
import { DatePicker } from "./DatePicker"
import type { CreateTaskRequest, Task } from "@/types/task"


type TaskFormProps = {
    onSubmit: (data: CreateTaskRequest) => void
    onCancel: () => void
    task?: Task
}

export function TaskForm({ onSubmit, onCancel, task }: TaskFormProps) {
    const [title, setTitle] = useState(task ? task.title : "")
    const [description, setDescription] = useState(task ? task.description : "")
    const [dueDate, _] = useState(task ? task.due : "")

    const handleSubmit = () => {
        onSubmit({ title, description, dueDate })
    }

    return (
        <Card className="flex flex-col w-1/2 items-center justify-center">
            <div className="grid w-3/4 items-center gap-3">
                <Label htmlFor="title">Title</Label>
                <Input
                    type="text"
                    id="title"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div className="grid w-3/4 items-center gap-3">
                <Label htmlFor="description">Description</Label>
                <Input
                    type="text"
                    id="description"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <div className="grid w-3/4 items-center gap-3">
                <Label htmlFor="dueDate">dueDate</Label>
                <DatePicker />
            </div>

            <div className="flex flex-row gap-[2vw]">
                <Button onClick={handleSubmit}>Create</Button>
                <Button onClick={onCancel}>Cancel</Button>
            </div>
        </Card>
    )
}
