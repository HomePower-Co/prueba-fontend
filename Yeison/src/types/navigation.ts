import { User as UserType } from "./user";

export type RootStackParamList = {
  UserList: undefined;
  UserDetail: { user: UserType };
};

export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};