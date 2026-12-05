import axios from "axios";

export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const LAB6_API = `${HTTP_SERVER}/lab6`;
const USERS_API = `${HTTP_SERVER}/api/users`;

export const fetchStatus = async () => {
  const { data } = await axios.get(`${LAB6_API}/status`);
  return data;
};

export type Todo = {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
};

export const fetchTodos = async (completed?: string): Promise<Todo[]> => {
  const query = completed ? `?completed=${completed}` : "";
  const { data } = await axios.get(`${LAB6_API}/todos${query}`);
  return data;
};
export const createTodo = async (todo: Partial<Todo>): Promise<Todo> => {
  const { data } = await axios.post(`${LAB6_API}/todos`, todo);
  return data;
};
export const updateTodo = async (todo: Todo): Promise<Todo> => {
  const { data } = await axios.put(`${LAB6_API}/todos/${todo._id}`, todo);
  return data;
};
export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${LAB6_API}/todos/${todoId}`);
  return data;
};

export const fetchUsers = async (role?: string, name?: string) => {
  const params: Record<string, string> = {};
  if (role) params.role = role;
  else if (name) params.name = name;
  const { data } = await axios.get(USERS_API, { params });
  return data as {
    _id: string;
    username: string;
    firstName: string;
    lastName: string;
    role: string;
  }[];
};
