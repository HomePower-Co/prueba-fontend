import { transformUserToListItem, formatAddress } from '../../../shared/utils/userUtils';
import { User } from '../../../entities/User';

describe('userUtils', () => {
  describe('transformUserToListItem', () => {
    it('Debe transformar User en UserListItem con avatar', () => {
      const user: User = {
        id: 10,
        name: 'Jane Doe',
        username: 'jane',
        email: 'jane@example.com',
        phone: '',
        website: '',
        address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } },
        company: { name: '', catchPhrase: '', bs: '' },
      };

      const item = transformUserToListItem(user);
      expect(item).toEqual({ id: 10, name: 'Jane Doe', email: 'jane@example.com', avatar: expect.any(String) });
      expect(item.avatar).toContain('ui-avatars.com');
    });
  });

  describe('formatAddress', () => {
    it('Debe formatear la dirección en múltiples líneas', () => {
      const address = { street: 'Main', suite: 'Apt 5', city: 'City', zipcode: '12345' };
      const result = formatAddress(address);

      expect(result).toBe('Main, Apt 5\nCity, 12345');
    });
  });
});
