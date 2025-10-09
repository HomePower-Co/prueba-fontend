import { User } from '../entities/User';
import { ApiUserResponse } from '../infrastructure/api/ApiTypes';

export class UserAdapter {
  static fromApiResponse(apiUser: ApiUserResponse): User {
    return {
      id: apiUser.id,
      name: apiUser.name,
      username: apiUser.username,
      email: apiUser.email,
      address: {
        street: apiUser.address.street,
        suite: apiUser.address.suite,
        city: apiUser.address.city,
        zipcode: apiUser.address.zipcode,
        geo: {
          lat: apiUser.address.geo.lat,
          lng: apiUser.address.geo.lng,
        },
      },
      phone: apiUser.phone,
      website: apiUser.website,
      company: {
        name: apiUser.company.name,
        catchPhrase: apiUser.company.catchPhrase,
        bs: apiUser.company.bs,
      },
    };
  }

  static fromApiResponseList(apiUsers: ApiUserResponse[]): User[] {
    return apiUsers.map(user => this.fromApiResponse(user));
  }
}
