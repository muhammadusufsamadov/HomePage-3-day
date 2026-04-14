import axios from "axios";

const API = "/api/Authors";

// GET
export const getTodos = async () => {
  const { data } = await axios.get(API);
  return data.data;
};

// DELETE
export const deleteTodo = async (id: number) => {
  return axios.delete(`${API}/${id}`);
};

// CHANGE STATUS
export const changeStatus = async (id: number) => {
  return axios.put(`${API}?id=${id}`);
};