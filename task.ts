interface Task {
    id: number;
    title: string;
    completed: boolean;
}

export const tasks: Task[] = [
    { id: 1, title: "Learn TypeScript", completed: false },
    { id: 2, title: "Build a project", completed: false },
    { id: 3, title: "Review code", completed: true },
    { id: 4, title: "Write tests", completed: false }
];

export function getCompletedTasks(tasks: Task[]): Task[] {
    return tasks.filter(task => task.completed);
}

export function addTask(tasks: Task[], newTask: Task): Task[] {
    return [...tasks, newTask];
}