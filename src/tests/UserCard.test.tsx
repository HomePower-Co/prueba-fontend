import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import UserCard from '../components/UserCard'
import { User } from '../api/users'

const mockUser: User = {
  id: 1,
  name: 'John Doe',
  username: 'johndoe', // Añadido para completar la interfaz User
  email: 'john@example.com',
  address: {
    street: 'Main St',
    suite: 'Apt. 101', // Añadido para completar la interfaz User
    city: 'Metropolis',
    zipcode: '12345', // Añadido para completar la interfaz User
    geo: { // Añadido para completar la interfaz User
      lat: '0.0',
      lng: '0.0',
    },
  },
  phone: '1234567890',
  website: 'johndoe.com', // Añadido para completar la interfaz User
  company: {
    name: 'Acme Corp',
    catchPhrase: 'Making the world a better place', // Añadido para completar la interfaz User
    bs: 'synergizing scalable solutions', // Añadido para completar la interfaz User
  },
}

describe('UserCard', () => {
  // Se puede mejorar la descripción para ser más específica
  it('should render user name and email correctly', () => {
    const { getByText } = render(<UserCard user={mockUser} />)

    expect(getByText('John Doe')).toBeTruthy()
    expect(getByText('john@example.com')).toBeTruthy()
  })

  // Se puede mejorar la descripción
  it('should call onPress with user ID when pressed', () => {
    const handlePress = jest.fn()
    const { getByText } = render(<UserCard user={mockUser} onPress={handlePress} />)

    fireEvent.press(getByText('John Doe'))

    expect(handlePress).toHaveBeenCalledWith(1)
    expect(handlePress).toHaveBeenCalledTimes(1)
  })
})
