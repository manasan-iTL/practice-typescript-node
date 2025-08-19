import { addTask, getCompletedTasks, tasks } from "./task.ts";

// サンプル
function add(a: number, b: number): number {
    return a + b;
}

console.log(add(5, 3));


// モジュールとしてインポートして利用
console.log(getCompletedTasks(tasks));
console.log(addTask(tasks, { id: 5, title: "New Task", completed: false }));

// Class構文で定義されたクラスのインスタンスを作成
class User {
    constructor(
        public name: string, 
        public age: number,
        private password: string
    ) {}
}

const user = new User("Alice",22,"password123");
console.log(user);
//