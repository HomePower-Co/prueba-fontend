import { User } from "@/types";
import { get } from "./instance";

export const getUsers = (): Promise<User[]> => {
  return get("/users");
};
