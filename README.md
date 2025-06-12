# 🤖 Prueba Técnica - Desarrollador React Native Semi-Senior llevada a cabo por Reinaldo López 🧑🏻‍💻✅

La prueba técnica se desarrolló usando *Expo*, *Zustand*, *Axios*, *React Navigation* y *styled-components*.

---

## ▶️🌐 ¿Cómo ejecutar este proyecto?

1. Clona el repositorio
https://github.com/REY612/prueba-frontend.git

2. Cambia a la carpeta específica
cd prueba-frontend

3. Instala las dependencias (en caso de ser necesario)
npm install

4. Ejecuta el proyecto
npx expo start

  - (Puedes ver el proyecto en versión web instalando el paquete necesario y luego presionando w o puedes instalar Expo Go en un celular Android y luego escanear el QR).

--- 

## 📱 Funcionalidades

- ✅ Pantalla que consume datos de una API pública (jsonplaceholder).
- ✅ Navegación entre pantallas (modales).
- ✅ Listado de usuarios desde API pública .
- ✅ Estado global con Zustand.
- ✅ Modal de detalles con teléfono, dirección y empresa.
- ✅ Diseño responsive y limpio usando styled-components.

---

## 🧪 Extras implementados

- 🔍 Input de búsqueda que funciona en tiempo real por nombre o correo.
- 📦 Búsqueda dinámica y AsyncStorage que se encarga de guardar lo último que se escribió.
- 🌓 DarkMode funcional y AsyncStorage que se encarga de guardar el último modo.
- 🧼 Estructura modular y limpia.
- 🚀 Uso de herramientas modernas: Expo, Axios, Zustand, styled-components.
- 🧪 Pruebas unitarias con Jest + React Testing Library.
- 💳 Tarjetas estructuradas y organizadas con animaciones y efectos.
- ⏱️ Loader para carga de datos.
- ♻️ Manejo de caché con AsyncStorage.
- ℹ️ Descripción breve de en qué escenarios utilizaría Expo y en cuales React Native CLI:
    - Usaría Expo cuando quiero crear una app rápido y fácil, sin complicarme con configuraciones. Ideal si no necesito cosas muy avanzadas o que sean nativas. Por ejemplo, para prototipos, proyectos personales o apps sencillas.

    - Usaría React Native CLI cuando la app necesita funciones más avanzadas o personalizadas del dispositivo o cuando voy a usar librerías nativas que Expo no soporta o también lo usaría si trabajara en un equipo grande

---

## ⚙️ Tecnologías usadas

- [React Native (Expo)](https://expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Axios](https://axios-http.com/)
- [Zustand](https://github.com/pmndrs/zustand)
- [styled-components](https://styled-components.com/)
- [Jest](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

---

## 📂 Estructura del proyecto (carpetas/archivos manipulados)

prueba-frontend/
├── __mocks__/
│ └── @react-native-async-storage
│     └── async-storage.ts
├── __tests__/
│ └── PanelUsuarios.test.tsx
├── components/
│ └── Avatar.tsx
│ └── BotonCambiarTema.tsx
│ └── Logo.tsx
│ └── PanelUsuarios.tsx
├── store
│ └── themeStore.ts
│ └── userStore.ts
├── App.tsx
├── babel.config.js
├── index.ts
├── jest.config.ts
├── package.json
└── tsconfig.json

---

## 🤖✅ Evidencia prueba unitaria realizada
```bash
PASS  __tests__/PanelUsuarios.test.tsx
  PanelUsuarios
    ✓ Debe mostrar los nombres de los usuarios (1141 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        5.591 s
Ran all test suites.