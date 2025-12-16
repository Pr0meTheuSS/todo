import { Button } from "../ui/button";

type CreateTaskButtonProps = {
    onClick: () => void
} 

export function CreateTaskButton(props: CreateTaskButtonProps) {
    return (
        <Button className="w-3/4" onClick={props.onClick}>
            Create Task
        </Button>
    )
}
