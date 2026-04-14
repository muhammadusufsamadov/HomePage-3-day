import axios from "axios";

const API = "/api/Authors";

export interface Todo {
  id: number;
  name: string;
  isCompleted: boolean;
  images?: Array<{ id: number; imageName: string }>;
}

export interface CreateTodoPayload {
  name: string;
}

export interface UpdateTodoPayload {
  name?: string;
  isCompleted?: boolean;
}

// GET ALL
export const getTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(API);
  return data.data;
};

// GET ONE
export const getTodoById = async (id: number): Promise<Todo> => {
  const { data } = await axios.get(`${API}/${id}`);
  return data.data;
};

// CREATE
export const createTodo = async (payload: CreateTodoPayload): Promise<Todo> => {
  const { data } = await axios.post(API, payload);
  return data.data;
};

// UPDATE
export const updateTodo = async (
  id: number,
  payload: UpdateTodoPayload
): Promise<Todo> => {
  const { data } = await axios.put(`${API}/${id}`, payload);
  return data.data;
};

// DELETE
export const deleteTodo = async (id: number): Promise<void> => {
  await axios.delete(`${API}/${id}`);
};

// CHANGE STATUS
export const changeStatus = async (id: number): Promise<Todo> => {
  const { data } = await axios.put(`${API}/${id}`, { isCompleted: true });
  return data.data;
};