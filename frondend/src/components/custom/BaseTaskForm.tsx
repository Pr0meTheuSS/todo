import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DatePicker } from "./DatePicker";
import type { CreateTaskRequest, Task } from "@/types/task";

type Props = {
  initial?: Task | null;
  onSubmit: (data: CreateTaskRequest) => void;
  onCancel: () => void;
};

export function BaseTaskForm({ initial, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [due, setDue] = useState(initial?.due ?? "");

  return (
    <Card className="flex flex-col w-1/2 items-center justify-center">
      <div className="grid w-3/4 items-center gap-3">
        <Label htmlFor="title">Title</Label>
        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div className="grid w-3/4 items-center gap-3">
        <Label htmlFor="description">Description</Label>
        <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="grid w-3/4 items-center gap-3">
        <Label>Due date</Label>
        <DatePicker date={initial?.due} onUpdate={setDue} />
      </div>

      <div className="flex flex-row gap-[2vw] mt-4">
        <Button onClick={() => onSubmit({ title, description, due })}>Save</Button>
        <Button onClick={onCancel}>Cancel</Button>
      </div>
    </Card>
  );
}
