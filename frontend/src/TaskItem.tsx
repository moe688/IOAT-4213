import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { useState } from "react";
import { Trash } from "lucide-react";
import { Item } from "../components/ui/item";

type TaskItemProps = {
	title: string;
	value: boolean;
	onUpdate: (newTitle: string, isDone: boolean) => void;
	onDelete: () => void;
};
const TaskItem = ({ title, value, onDelete, onUpdate }: TaskItemProps) => {
	const [isEditing, setIsEditing] = useState(false);
	const [draftTitle, setDraftTitle] = useState(title);
	return (
		<div className="flex flex-row justify-between gap-3">
			<Item variant="outline" className="border-black">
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
									onUpdate(draftTitle, value);
									setIsEditing(false);
								}
							}}
						/>
					) : (
						title
					)}
				</li>
			</Item>
			<div className="flex items-center gap-1.5">
				<Checkbox
					className="size-5 border-black"
					checked={value}
					onCheckedChange={(checked) => onUpdate(title, checked)}
				/>
				<Button size="xs" onClick={onDelete} aria-label="Delete task">
					<Trash size={48} />
				</Button>
			</div>
		</div>
	);
};

export default TaskItem;
