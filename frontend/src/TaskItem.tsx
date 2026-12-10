import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { useState } from "react";
import { Trash } from "lucide-react";
import { Item } from "../components/ui/item";

type Task = {
	id: number;
	title: string;
	done: boolean;
};
type TaskItemProps = {
	task: Task;
	updateTask: (id: number, title: string, done: boolean) => void;
	deleteTask: (id: number) => void;
};
function TaskItem({ task, updateTask, deleteTask }: TaskItemProps) {
	const [isEditing, setIsEditing] = useState(false);
	const [draftTitle, setDraftTitle] = useState(task.title);
	return (
		<div className="flex flex-row justify-between gap-3">
			<Item variant="outline" key={task.id} className="border-black">
				<li
					onDoubleClick={() => {
						setIsEditing(true);
					}}
					className="flex justify-around text-lg"
				>
					{isEditing ? (
						<input
							value={draftTitle}
							onChange={(event) => {
								setDraftTitle(event.target.value);
							}}
							onKeyDown={(e) => {
								if (e.key === "Enter") {
									updateTask(task.id, draftTitle, task.done);
									setIsEditing(false);
								}
							}}
						/>
					) : (
						task.title
					)}
				</li>
			</Item>
			<div className="flex items-center gap-1.5">
				<Checkbox
					className="size-5 border-black"
					checked={task.done}
					onClick={() => {
						if (!task.done) {
							updateTask(task.id, task.title, true);
						} else {
							updateTask(task.id, task.title, false);
						}
					}}
				></Checkbox>
				<Button
					size="xs"
					onClick={() => {
						deleteTask(task.id);
					}}
				>
					<Trash size={48} />
				</Button>
			</div>
		</div>
	);
}

export default TaskItem;
