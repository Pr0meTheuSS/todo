// components/custom/TaskFormDialog.tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Task } from "@/types/task";
import { CreateTaskForm } from "./CreateTaskForm";
import { UpdateTaskForm } from "./UpdateTaskForm";

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initialTask?: Task;
};

export function TaskFormDialog({ open, onOpenChange, initialTask }: Props) {
  const handleClose = () => onOpenChange(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg flex flex-col items-center">
        <DialogHeader>
          <DialogTitle>{initialTask ? "Edit Task" : "Create Task"}</DialogTitle>
        </DialogHeader>

        {initialTask ? (
          <UpdateTaskForm task={initialTask} onSuccess={handleClose} onCancel={handleClose} />
        ) : (
          <CreateTaskForm onSuccess={handleClose} onCancel={handleClose} />
        )}
      </DialogContent>
    </Dialog>
  );
}
