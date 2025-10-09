import { User } from '../../entities/User';

export type RootStackParamList = {
  UsersList: undefined;
  UserDetails: { user: User };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
