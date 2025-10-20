import axios from "axios";
import { User } from "../types/user";

const BASE = "https://jsonplaceholder.typicode.com";

export async function fetchUsers(): Promise<User[]> {
  const { data } = await axios.get<User[]>(`${BASE}/users`);
  return data;
}

export async function fetchUserById(id: number): Promise<User> {
  const { data } = await axios.get<User>(`${BASE}/users/${id}`);
  return data;
}