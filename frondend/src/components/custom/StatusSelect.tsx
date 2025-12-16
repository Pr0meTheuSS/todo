import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { TaskStatus } from "@/types/task";

const badgeBase = "px-2 py-0.5 rounded text-xs font-medium";

const statusStyles: Record<TaskStatus, string> = {
    Todo: "bg-gray-200 text-gray-700",
    InProgress: "bg-blue-200 text-blue-700",
    Done: "bg-green-200 text-green-700",
    Canceled: "bg-red-200 text-red-700",
};

export function StatusBadge({ status }: { status: TaskStatus }) {
    return (
        <span className={`${badgeBase} ${statusStyles[status]}`}>
            {status}
        </span>
    );
}

export function StatusSelect({
    value,
    onChange,
}: {
    value: TaskStatus;
    onChange: (v: TaskStatus) => void;
}) {
    const statuses = Object.values(TaskStatus);

    return (
        <Select value={value} onValueChange={(v) => onChange(v as TaskStatus)}>
            <SelectTrigger className="w-48">
                <SelectValue>
                    <StatusBadge status={value} />
                </SelectValue>
            </SelectTrigger>

            <SelectContent>
                {statuses.map((s) => (
                    <SelectItem key={s} value={s}>
                        <div className="flex items-center gap-2">
                            <StatusBadge status={s} />
                        </div>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
