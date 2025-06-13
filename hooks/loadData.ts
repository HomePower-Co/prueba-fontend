import { getUsers } from "@/service/users";
import { useUsersStore } from "@/store/users";
import { useEffect } from "react";

export const useLoadData = () => {
  const users = useUsersStore((state) => state.getAllUsers());

  useEffect(() => {
    const loadData = async () => {
      if(users.length === 0){
        const response = await getUsers();
        if (response) {
            useUsersStore.getState().addAllUsers(response);
        }
      }
    };
    loadData();
  }, [users]);

  return users;
};
