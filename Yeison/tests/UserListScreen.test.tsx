/*import React from "react";
import { render, waitFor, screen } from "@testing-library/react-native";
import { NavigationContainer } from "@react-navigation/native";
import UserListScreen from "../src/screens/UserListScreen";

// 1️⃣ Mock explícito del módulo Zustand
jest.mock("../src/store/userStore", () => ({
  useUserStore: jest.fn(),
}));

// 2️⃣ Importar el mock ya tipado como jest.Mock
import { useUserStore } from "../src/store/userStore";
const mockedUseUserStore = useUserStore as unknown as jest.Mock;

describe("UserListScreen", () => {
  const mockUsers = [
    {
      id: 1,
      name: "Juan Pérez",
      email: "juan@example.com",
      company: { name: "Mi Empresa" },
    },
    {
      id: 2,
      name: "Ana Gómez",
      email: "ana@example.com",
      company: { name: "Otra Empresa" },
    },
  ];

  beforeEach(() => {
    mockedUseUserStore.mockReturnValue({
      users: mockUsers,
      loading: false,
      fetchUsers: jest.fn(),
    });
  });

  it("debe renderizar la lista de usuarios correctamente", async () => {
    render(
      <NavigationContainer>
        <UserListScreen navigation={{ navigate: jest.fn() }} />
      </NavigationContainer>
    );

    await waitFor(() => {
      expect(screen.getByText("Juan Pérez")).toBeTruthy();
      expect(screen.getByText("Ana Gómez")).toBeTruthy();
    });
  });

  it("debe mostrar un indicador de carga cuando loading = true", async () => {
    mockedUseUserStore.mockReturnValue({
      users: [],
      loading: true,
      fetchUsers: jest.fn(),
    });

    render(
      <NavigationContainer>
        <UserListScreen navigation={{ navigate: jest.fn() }} />
      </NavigationContainer>
    );

    expect(screen.getByText("Cargando usuarios...")).toBeTruthy();
  });
});*/

/*import React from "react";
import { render, waitFor, screen } from "@testing-library/react-native";
import { NavigationContainer } from "@react-navigation/native";
import UserListScreen from "../src/screens/UserListScreen";
import { RootStackParamList } from '../src/types/navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type UserListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList, // <-- aquí debe ser exactamente RootStackParamList
  'UserListScreen'    // <-- coincide con la key definida en RootStackParamList
>;

// 1️⃣ Mock explícito del módulo Zustand
jest.mock("../src/store/userStore", () => ({
  useUserStore: jest.fn(),
}));

// 2️⃣ Importar el mock ya tipado como jest.Mock
import { useUserStore } from "../src/store/UserStore";
const mockedUseUserStore = useUserStore as unknown as jest.Mock;

describe("UserListScreen", () => {
  const mockUsers = [
    {
      id: 1,
      name: "Juan Pérez",
      email: "juan@example.com",
      company: { name: "Mi Empresa" },
    },
    {
      id: 2,
      name: "Ana Gómez",
      email: "ana@example.com",
      company: { name: "Otra Empresa" },
    },
  ];

  beforeEach(() => {
    mockedUseUserStore.mockReturnValue({
      users: mockUsers,
      loading: false,
      fetchUsers: jest.fn(),
    });
  });

  it("debe renderizar la lista de usuarios correctamente", async () => {
    render(
      <NavigationContainer>
    <UserListScreen navigation={{ navigate: jest.fn() } as UserListScreenNavigationProp} />
  </NavigationContainer>
    );

    await waitFor(() => {
      expect(screen.getByText("Juan Pérez")).toBeTruthy();
      expect(screen.getByText("Ana Gómez")).toBeTruthy();
    });
  });

  it("debe mostrar un indicador de carga cuando loading = true", async () => {
    mockedUseUserStore.mockReturnValue({
      users: [],
      loading: true,
      fetchUsers: jest.fn(),
    });

    render(
      <NavigationContainer>
        <UserListScreen navigation={{ navigate: jest.fn() }} />
      </NavigationContainer>
    );

    expect(screen.getByText("Cargando usuarios...")).toBeTruthy();
  });
});*/

/*import React from "react";
import { render, waitFor, screen } from "@testing-library/react-native";
import { NavigationContainer } from "@react-navigation/native";
import UserListScreen from "../src/screens/UserListScreen";
import { useUserStore } from "../src/store/userStore"; // asegurar que coincida el nombre del archivo

// 1️⃣ Mock explícito del módulo Zustand
jest.mock('../src/store/userStore', () => ({
  useUserStore: jest.fn(),
}));


const mockedUseUserStore = useUserStore as unknown as jest.Mock;

describe("UserListScreen", () => {
  const mockUsers = [
    {
      id: 1,
      name: "Juan Pérez",
      email: "juan@example.com",
      company: { name: "Mi Empresa" },
    },
    {
      id: 2,
      name: "Ana Gómez",
      email: "ana@example.com",
      company: { name: "Otra Empresa" },
    },
  ];

  beforeEach(() => {
    mockedUseUserStore.mockReturnValue({
      users: mockUsers,
      loading: false,
      fetchUsers: jest.fn(),
    });
  });

  it("debe renderizar la lista de usuarios correctamente", async () => {
    render(
      <NavigationContainer>
        {/* Simplificamos el prop navigation para Jest *//*
        <UserListScreen navigation={{ navigate: jest.fn() } as any}
        route={{} as any} />
      </NavigationContainer>
    );

    await waitFor(() => {
      expect(screen.getByText("Juan Pérez")).toBeTruthy();
      expect(screen.getByText("Ana Gómez")).toBeTruthy();
    });
  });

  it("debe mostrar un indicador de carga cuando loading = true", async () => {
    mockedUseUserStore.mockReturnValue({
      users: [],
      loading: true,
      fetchUsers: jest.fn(),
    });

    render(
      <NavigationContainer>
        <UserListScreen navigation={{ navigate: jest.fn() } as any}
        route={{} as any} />
      </NavigationContainer>
    );

    expect(screen.getByText("Cargando usuarios...")).toBeTruthy();
  });
});*/

import React from "react";
import { render, waitFor, screen } from "@testing-library/react-native";
import { NavigationContainer } from "@react-navigation/native";
import UserListScreen from "../screens/UserListScreen";
import { useUserStore } from "../../src/store/userStore";

// 1️⃣ Mock explícito del módulo Zustand
jest.mock('../src/store/userStore', () => ({
  useUserStore: jest.fn(),
}));


const mockedUseUserStore = useUserStore as unknown as jest.MockedFunction<typeof useUserStore>;

describe("UserListScreen", () => {
  const mockUsers = [
    {
      id: 1,
      name: "Juan Pérez",
      email: "juan@example.com",
      company: { name: "Mi Empresa" },
    },
    {
      id: 2,
      name: "Ana Gómez",
      email: "ana@example.com",
      company: { name: "Otra Empresa" },
    },
  ];

  beforeEach(() => {
    mockedUseUserStore.mockReturnValue({
      users: mockUsers,
      loading: false,
      fetchUsers: jest.fn(),
    });
  });

  it("debe renderizar la lista de usuarios correctamente", async () => {
    render(
      <NavigationContainer>
        <UserListScreen navigation={{ navigate: jest.fn() } as any} route={{} as any} />
      </NavigationContainer>
    );

    await waitFor(() => {
      expect(screen.getByText("Juan Pérez")).toBeTruthy();
      expect(screen.getByText("Ana Gómez")).toBeTruthy();
    });
  });

  it("debe mostrar un indicador de carga cuando loading = true", async () => {
    mockedUseUserStore.mockReturnValue({
      users: [],
      loading: true,
      fetchUsers: jest.fn(),
    });

    render(
      <NavigationContainer>
        <UserListScreen navigation={{ navigate: jest.fn() } as any} route={{} as any} />
      </NavigationContainer>
    );

    expect(screen.getByText("Cargando usuarios...")).toBeTruthy();
  });
});