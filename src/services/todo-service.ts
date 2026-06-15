import createHttpService from "./http-service";

const todoService = createHttpService("/todos");

export interface Todo {
    id: number;
    title: string;
    completed: boolean;
}
export default todoService;