# Prueba Técnica - Aplicación de Usuarios

## Descripción
Aplicación móvil desarrollada en React Native con Expo que consume la API de JSONPlaceholder para mostrar una lista de usuarios y sus detalles. Implementa arquitectura limpia con TypeScript, Zustand para manejo de estado, React Navigation para navegación y styled-components para estilos.


![React Native](https://img.shields.io/badge/React%20Native-0.81.4-61dafb?logo=react&logoColor=white) 
![Expo](https://img.shields.io/badge/Expo-54.x-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-4.x-ff9100?logo=zustand&logoColor=white)
![React Navigation](https://img.shields.io/badge/React%20Navigation-6.x-1b1f23?logo=react&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-30.x-c21325?logo=jest&logoColor=white)
![JSONPlaceholder API](https://img.shields.io/badge/API-JSONPlaceholder-29b6f6?logo=json&logoColor=white)


![Gif aplicacion](./docs/images/GIF.gif)
___

## Stack Tecnológico
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [React Navigation](https://reactnavigation.org/)
- [styled-components](https://styled-components.com/)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)

## Características Implementadas (MVP)

### Pantalla Principal (UsersList)
- Lista de usuarios obtenida de la API
- Navegación a pantalla de detalles al tocar un usuario
- Manejo de estados de carga y error
- Retry automático en caso de error

### Pantalla de Detalles (UserDetails)
- Información completa del usuario seleccionado
- Secciones organizadas: Contacto, Dirección, Empresa
- Avatar y datos del usuario

## Arquitectura

### Estructura de carpetas
<details>
<summary>Ver estructura</summary>

```
src/
├── _tests/            # Modo espejo de la arquitectura - solo pruebas
│   ├── adapters/
│   ├── components/
│   ├── infrastructure/repositories/
│   ├── interfaces/repositories/
│   ├── navigation/
│   ├── screens/
│   ├── shared/utils/
│   ├── store/
│   └── use-cases/
├── adapters/          # Adaptadores para transformar datos
│   └── UserAdapter.ts
├── components/        # Componentes reutilizables
│   ├── LoadingMoreIndicator.tsx
│   ├── LoadingSpinner.tsx
│   ├── SearchBar.tsx
│   ├── ThemeProvider.tsx
│   ├── ThemeToggle.tsx
│   └── UserCard.tsx
├── entities/          # Entidades de dominio
│   └── User.ts
├── infrastructure/    # Implementaciones externas
│   └── repositories/
│       └── UserRepository.ts
├── interfaces/        # Contratos
│   └── repositories/
│       └── IUserRepository.ts
├── navigation/        # Configuración de navegación
│   └── AppNavigator.tsx
├── screens/           # Pantallas de la aplicación
│   ├── UsersListScreen.tsx
│   └── UserDetailsScreen.tsx
├── shared/            # Utilidades compartidas
│   ├── constants/
│   │   ├── Pagination.ts
│   │   └── index.ts
│   ├── theme/
│   │   └── Theme.ts
│   └── utils/
│       ├── avatarUtils.ts
│       └── userUtils.ts
├── store/             # Estado global con Zustand
│   ├── useThemeStore.ts
│   └── useUsersStore.ts
└── use-cases/         # Casos de uso
    ├── GetUserByIdUseCase.ts
    ├── GetUsersPaginatedUseCase.ts
    ├── GetUsersUseCase.ts
    └── SearchUsersUseCase.ts
```

</details>

### Principios Aplicados
- **Separación de responsabilidades**: Cada archivo tiene una responsabilidad específica
- **Reutilización**: Componentes modulares y reutilizables
- **Tipado fuerte**: TypeScript en toda la aplicación
- **Estado centralizado**: Zustand para manejo de estado
- **API externa**: Integración con JSONPlaceholder
- **Adapters**: Transformación de datos entre capas
- **Dependency Injection**: Inyección de dependencias en casos de uso

## Instalación y Configuración

### Prerrequisitos
- Node v20
- npm o yarn
- Expo CLI
- Dispositivo móvil con [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent&hl=es_CO) o emulador

### Instalación
1. Clonar el repositorio
2. Instalar dependencias:
   ```bash
   cd ExpoApp
   npm install --legacy-peer-deps
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   npm start
   ```
4. Escanear QR con Expo Go o presionar 'a' para Android

### Comandos Disponibles

```bash
npm start # Iniciar servidor de desarrollo
```
```bash
npm run android # Ejecutar en Android
```
```bash
npm run ios # Ejecutar en iOS
````
```bash
npm run web # Ejecutar en web
```
```bash
npm test # Ejecutar tests unitarios
```
```bash
npm run test:watch # Tests en modo watch
```
```bash
npm run test:coverage # Tests con cobertura
```

## API Integration
- **Endpoint**: https://jsonplaceholder.typicode.com/users
- **Método**: GET
- **Formato**: JSON
- **Manejo de errores**: Implementado con retry automático
- **Adapters**: Transformación de datos de API a entidades de dominio

## Testing

### Cobertura de Tests

El proyecto incluye tests unitarios completos para:

- **Use Cases**: Lógica de negocio y casos de uso
- **Adapters**: Transformación de datos entre capas
- **Utils**: Funciones de utilidad y formateo

## Funcionalidades Detalladas

### UsersListScreen
- Carga inicial de usuarios desde la API
- Pull-to-refresh para actualizar datos
- Indicador de carga durante fetch
- Manejo de errores con mensaje y botón de retry
- Lista vacía con mensaje informativo
- Navegación a detalles al seleccionar usuario
- Búsqueda en tiempo real por nombre o email
- Paginación con scroll infinito

### UserDetailsScreen
- Visualización completa de datos del usuario
- Avatar generado con iniciales del nombre
- Información organizada en secciones
- Diseño responsive y accesible
- Animaciones suaves de entrada

___ 
## Escenarios: Expo vs React Native CLI

### Cuándo usar Expo
- **Desarrollo rápido**: Prototipado y MVPs
- **Equipos pequeños**: Menos configuración nativa
- **Funcionalidades estándar**: Cámara, ubicación, notificaciones push
- **Actualizaciones OTA**: Distribución sin stores
- **Desarrollo multiplataforma**: iOS y Android simultáneo

### Cuándo usar React Native CLI
- **Apps complejas**: Múltiples dependencias nativas
- **Equipos grandes**: Control total sobre configuración
- **Integraciones específicas**: SDKs nativos personalizados
- **Performance crítico**: Optimizaciones nativas avanzadas
- **Apps empresariales**: Requisitos de seguridad específicos
