# Prueba Frontend - React Native + Expo

Aplicación móvil desarrollada con **React Native (Expo)** que muestra una lista de usuarios, permite búsqueda, cambio de tema (modo claro/oscuro), paginación infinita y manejo de caché local con **AsyncStorage**.  
El proyecto también incluye **Redux Toolkit** para la gestión de estado global y pruebas unitarias con **Jest** y **Testing Library**.

---

## Características principales

- **Búsqueda** de usuarios por nombre o correo.
- **Caché local** de datos con `AsyncStorage`.
- **Modo oscuro** sincronizado con la configuración del sistema.
- **Redux Toolkit** para manejo global del tema.
- **API** de usuarios (peticiones simuladas).
- **Navegación** entre pantallas con `Expo Router`.
- **Scroll infinito** para carga paginada (5 usuarios por página).
- **Pruebas unitarias** con `Jest` y `React Native Testing Library`.


## Estructura del proyecto

```bash
prueba_frontend
├── app/
│ ├── _layout.tsx # Stack principal (rutas y temas)
│ ├── index.tsx # Pantalla de usuarios
│ └── detalles/[id].tsx # Pantalla de detalle de usuario
│
├── components/
│ ├── barraBusqueda.tsx
│ ├── usuarioCard.tsx
│ ├── loader.tsx
│ └── mensajeError.tsx
│
├── store/
│ ├── store.ts # Configuración Redux + persistencia
│ └── temaSlice.ts # Slice de tema oscuro/claro
│
├── utils/
│ └── cache.ts # Utilidad para manejo de AsyncStorage
│
├── api/
│ └── usuariosApi.ts # Función para obtener usuarios
│
├── components/tests/ # Pruebas unitarias
│ ├── barraBusqueda.test.tsx
│ ├── loader.test.tsx
│ ├── mensajeError.test.tsx
│ └── usuarioCard.test.tsx
│
├── global.css # Estilos con Tailwind (NativeWind)
├── babel.config.js
├── jest.config.js
└── tsconfig.json

```

## Instalación y configuración

### Este proyecto usa React 19.1 + Expo 54,  Node 24+.

```bash 
npm install --legacy-peer-deps
```

```bash 
npx expo start
```