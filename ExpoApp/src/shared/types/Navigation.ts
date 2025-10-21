import { User } from '../../entities/User';

export type RootStackParamList = {
  UsersList: undefined;
  UserDetails: { user: User }; // la propiedad user debe ser de tipo User, con la finalidad de tener data limpia y organizada.
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
