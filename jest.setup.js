// Mock AsyncStorage
jest.mock("@react-native-async-storage/async-storage", () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
}));

// Mock Animated
jest.mock("react-native", () => {
  const RN = jest.requireActual("react-native");
  RN.Animated = {
    Value: jest.fn(() => ({
      interpolate: jest.fn(),
    })),
    View: RN.View,
    Text: RN.Text,
    ScrollView: RN.ScrollView,
    Image: RN.Image,
    timing: jest.fn(() => ({ start: jest.fn() })),
    spring: jest.fn(() => ({ start: jest.fn() })),
    parallel: jest.fn(() => ({ start: jest.fn() })),
  };

  // Mock Linking
  RN.Linking = {
    ...RN.Linking,
    openURL: jest.fn().mockResolvedValue(true),
  };

  return RN;
});

// Mock react-native-feather - incluir TODOS los iconos usados en la aplicación
jest.mock("react-native-feather", () => {
  // Crear una función de fábrica para los iconos
  const createIconMock = (name) => {
    const IconComponent = () => null;
    IconComponent.displayName = name;
    return IconComponent;
  };

  return {
    Mail: createIconMock("Mail"),
    Phone: createIconMock("Phone"),
    MapPin: createIconMock("MapPin"),
    Briefcase: createIconMock("Briefcase"),
    Globe: createIconMock("Globe"),
    ArrowLeft: createIconMock("ArrowLeft"),
    Search: createIconMock("Search"),
    Moon: createIconMock("Moon"),
    Sun: createIconMock("Sun"),
    Plus: createIconMock("Plus"),
    Send: createIconMock("Send"),
    Trash: createIconMock("Trash"),
    Check: createIconMock("Check"),
    AlertTriangle: createIconMock("AlertTriangle"),
    RefreshCw: createIconMock("RefreshCw"),
    ChevronsUpDown: createIconMock("ChevronsUpDown"),
    // Añadir cualquier otro icono que pueda estar siendo usado
  };
});

// Silenciar advertencias
const originalConsoleError = console.error;
console.error = (...args) => {
  if (
    args[0] &&
    typeof args[0] === "string" &&
    (args[0].includes("useNativeDriver") ||
      args[0].includes("Animated") ||
      args[0].includes("AsyncStorage") ||
      args[0].includes("React.jsx: type is invalid"))
  ) {
    return;
  }
  originalConsoleError(...args);
};
