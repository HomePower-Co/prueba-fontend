# Home Power - Prueba Frontend

Esta aplicación muestra una lista de usuarios obtenidos de la API JSONPlaceholder y permite ver información detallada de cada uno.

## 📱 Características implementadas

- **Pantalla de lista de usuarios**: Muestra nombre, email y avatar de cada usuario
- **Pantalla de detalles**: Muestra información completa del usuario seleccionado
- **Búsqueda**: Permite filtrar usuarios por nombre o email en tiempo real
- **Paginación**: Carga usuarios en grupos con botón "Cargar más"
- **Modo oscuro**: Permite cambiar entre tema claro y oscuro
- **Manejo de errores**: Muestra mensajes de error y opción para reintentar
- **Animaciones**: Transiciones suaves entre pantallas y elementos
- **Persistencia de datos**: Guarda información con AsyncStorage y Redux Persist

## 🛠️ Tecnologías utilizadas

- React Native con Expo
- TypeScript para mayor seguridad en el código
- Redux Toolkit para manejo del estado global
- Redux Persist para guardar datos offline
- React Navigation para la navegación entre pantallas
- AsyncStorage para almacenamiento local
- Jest y React Testing Library para pruebas

## 📂 Estructura del proyecto

\`\`\`
src/
├── components/ # Componentes reutilizables
├── context/ # Contextos de React
├── navigation/ # Configuración de navegación
├── screens/ # Pantallas principales
├── store/ # Configuración de Redux y slices
├── types/ # Definiciones de tipos TypeScript
└── utils/ # Funciones de utilidad
\`\`\`

## 🚀 Instalación y ejecución

### Requisitos previos

- Node.js
- Yarn
- Expo CLI (`npm install -g expo-cli`)

### Pasos para instalar

1. Instalar dependencias con Yarn
   \`\`\`
   cd home-power-prueba-fontend
   yarn install
   \`\`\`

2. Iniciar el servidor de desarrollo
   \`\`\`
   yarn start
   \`\`\`

3. Escanear el código QR con la app Expo Go en tu dispositivo o usar un emulador

## 🧪 Pruebas

He implementado pruebas unitarias para los componentes principales y el estado de Redux. Para ejecutarlas:

\`\`\`
yarn test
\`\`\`

Para la parte de pruebas, recibí apoyo de IA (Claude IA) para estructurar mejor los tests y resolver algunos problemas con los mocks de React Native, especialmente para componentes complejos como las pantallas principales.

## 📝 Expo vs React Native CLI

### Cuándo usar Expo:

- **Desarrollo rápido**: Expo facilita empezar rápido sin configuraciones complicadas
- **Pruebas en dispositivo**: Permite probar en dispositivos físicos fácilmente con Expo Go
- **Proyectos pequeños/medianos**: Ideal para apps que no necesitan muchas funciones nativas

### Cuándo usar React Native CLI:

- **Acceso nativo**: Cuando necesitas acceder a código nativo o usar módulos no soportados por Expo
- **Personalización**: Si necesitas configuraciones específicas a nivel nativo
- **Rendimiento**: Para apps que requieren optimizaciones de rendimiento avanzadas
- **Integraciones complejas**: Cuando trabajas con servicios externos que requieren código nativo

Para este proyecto, elegí Expo porque permite un desarrollo más rápido y facilita las pruebas, además de que las funcionalidades requeridas están bien cubiertas por las APIs que ofrece Expo y es una prueba realmente pequeña que pienso que necesitaba la configuración extensa que requiere React Native CLI, pero estoy en la capacidad de desarollarlo de cualquiera de las dos formas.
