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

const BACKGROUNDS = [
	{ maxOpenTasks: 0, image: chill },
	{ maxOpenTasks: 1, image: ahm },
	{ maxOpenTasks: 4, image: no },
	{ maxOpenTasks: 7, image: shit },
	{ maxOpenTasks: 10, image: fuck },
];
type Task = {
	id: number;
	title: string;
	done: boolean;
};
const url = "http://localhost:3000/tasks";
const fetchHelper = async (
	path: string,
	method: string = "GET",
	data?: unknown,
) => {
	let response: Response;
	try {
		response = await fetch(`${url}${path}`, {
			method: method,
			headers: { "Content-Type": "application/json" },
			body: data ? JSON.stringify(data) : null,
		});
	} catch {
		throw new Error("can't reach the server");
	}
	const body = await response.json().catch(() => null);
	if (!response.ok) {
		throw new Error(body?.error ?? `Request failed (${response.status})`);
	}
	return body;
};
const App = () => {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [newTitle, setNewTitle] = useState("");
	const [error, setError] = useState<String | null>(null);
	const showError = (error: unknown) => {
		setError(error instanceof Error ? error.message : "ssomething went wrong");
	};
	const loadTasks = async () => {
		try {
			const loadedTasks = await fetchHelper("");
			setTasks(loadedTasks);
			setError(null);
		} catch (error) {
			showError(error);
		}
	};
	useEffect(() => {
		loadTasks();
	}, []);
	const postTask = async (newTitle: string) => {
		try {
			const addedTask = await fetchHelper("", "POST", { title: newTitle });
			setTasks((prev) => [...prev, addedTask]);
			setNewTitle("");
			setError(null);
		} catch (error) {
			showError(error);
		}
	};
	const updateTask = async (id: number, title: string, done: boolean) => {
		try {
			await fetchHelper(`/${id}`, "PUT", { title, done });
			await loadTasks();
		} catch (error) {
			showError(error);
		}
	};
	const deleteTask = async (id: number) => {
		try {
			await fetchHelper(`/${id}`, "DELETE");
			await loadTasks();
		} catch (error) {
			showError(error);
		}
	};
	const openTasks = tasks.filter((task) => !task.done).length;
	const background =
		BACKGROUNDS.find(({ maxOpenTasks }) => openTasks <= maxOpenTasks)?.image ??
		ohgody;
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
								title={task.title}
								value={task.done}
								onDelete={() => deleteTask(task.id)}
								onUpdate={(newTitle, isDone) =>
									updateTask(task.id, newTitle, isDone)
								}
							></TaskItem>
						))
					)}
				</ol>
				<div className="flex w-full items-center gap-2">
					{error && <p className="text-red-600">{error}</p>}
					<Textarea
						className="border-black"
						placeholder="Type your task title"
						value={newTitle}
						onChange={(event) => {
							setNewTitle(event.target.value);
						}}
					/>
					<Button
						disabled={newTitle.length === 0}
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
};

export default App;
