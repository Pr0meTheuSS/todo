import { TaskStatus, type Task } from "@/types/task";
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "../ui/item";
import { Button } from "../ui/button";
import { StatusSelect } from "./StatusSelect";
import { useState } from "react";
import { useUpdateTask } from "@/hooks/useTodos";

type TaskProps = {
    task: Task
    onUpdate: () => void
    onDelete: (id:string) => void
}

export function TaskCard(props: TaskProps) {
    const [status, setStatus] = useState<TaskStatus>(props.task.status);
    const {mutate: updateTask} = useUpdateTask()
    const onSelectStatusChange = (v: TaskStatus) => {
        setStatus(v)
        props.task.status = v
        updateTask(props.task)
    } 

    return (
        <Item variant="outline">
            <ItemContent>
                <ItemTitle>{props.task.title}</ItemTitle>
                <ItemDescription>
                    {props.task.description}
                </ItemDescription>

            </ItemContent>

            <ItemContent>
                <StatusSelect value={status} onChange={onSelectStatusChange} />
            </ItemContent>

            <ItemContent>
                <ItemDescription>
                    Due to: {props.task.due}
                </ItemDescription>
            </ItemContent>

            <ItemActions>
                <Button variant="outline" onClick={props.onUpdate}>
                    Update
                </Button>
                <Button variant="outline" onClick={() =>  props.onDelete(props.task.id)}>
                    Delete
                </Button>
            </ItemActions>
        </Item>
    )
}
