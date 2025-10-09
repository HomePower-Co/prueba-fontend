import { User, UserListItem } from '../../entities/User';
import { generateAvatarUrl } from './avatarUtils';

export const transformUserToListItem = (user: User): UserListItem => ({
  id: user.id,
  name: user.name,
  email: user.email,
  avatar: generateAvatarUrl(user.name),
});

export const formatAddress = (address: any): string => {
  return `${address.street}, ${address.suite}\n${address.city}, ${address.zipcode}`;
};
