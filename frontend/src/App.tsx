import { useState, useEffect } from "react";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import TaskItem from "./TaskItem";
import chill from "./assets/0.webp";
import ahm from "./assets/1-2.jpg";
import no from "./assets/3-5.jpg";
import shit from "./assets/6-8.png";
import fuck from "./assets/9-11.jpg";
import ohgody from "./assets/12.gif";

type Task = {
	id: number;
	title: string;
	done: boolean;
};

function App() {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [newTitle, setNewTitle] = useState<any>("");
	const url = "http://localhost:3000/tasks";
	const loadTasks = async () => {
		const response = await fetch(url);
		const loadedTasks = await response.json();
		setTasks(loadedTasks);
	};

	useEffect(() => {
		loadTasks();
	}, []);

	const postTask = async (newTitle: any) => {
		const response = await fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ title: newTitle }),
		});
		const addedTask = await response.json();
		setTasks((tasks) => [...tasks, addedTask]);
	};

	const updateTask = async (id: number, title: string, done: boolean) => {
		await fetch(`${url}/${id}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ title: title, done: done }),
		});
		loadTasks();
	};

	const deleteTask = async (id: number) => {
		await fetch(`${url}/${id}`, {
			method: "DELETE",
		});
		loadTasks();
	};

	let background;
	if (tasks.length === 0) {
		background = chill;
	} else if (tasks.length < 2) {
		background = ahm;
	} else if (tasks.length < 5) {
		background = no;
	} else if (tasks.length < 8) {
		background = shit;
	} else if (tasks.length < 11) {
		background = fuck;
	} else {
		background = ohgody;
	}
	return (
		<div
			className="font-sans min-h-screen w-full px-4 py-10 md:px-20 lg:px-40"
			style={{ backgroundImage: `url(${background})` }}
		>
			<div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 rounded-[1.5vw] border-2 border-black bg-white/80 px-4 py-10">
				<ol className=" flex w-full flex-col gap-2">
					{tasks.length === 0 ? (
						<p className="text-2xl text-center">
							There are currently no tasks! <br />
							Start by adding one below
						</p>
					) : (
						tasks.map((task) => (
							<TaskItem
								key={task.id}
								task={task}
								updateTask={updateTask}
								deleteTask={deleteTask}
							></TaskItem>
						))
					)}
				</ol>
				<div className="flex w-full items-center gap-2">
					<Textarea
						className="border-black"
						placeholder="Type your task title"
						value={newTitle}
						onChange={(event) => {
							setNewTitle(event.target.value);
						}}
					/>
					<Button
						onClick={() => {
							postTask(newTitle);
							setNewTitle("");
						}}
					>
						add task
					</Button>
				</div>
			</div>
		</div>
	);
}

export default App;
