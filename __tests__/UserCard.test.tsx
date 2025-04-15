import { render } from "@testing-library/react-native";
import UserCard from "../src/components/UserCard";

// Mock the theme context
jest.mock("../src/context/ThemeContext", () => ({
  useTheme: () => ({
    theme: {
      colors: {
        card: "#FFFFFF",
        text: "#000000",
      },
    },
  }),
}));

// Mock of UserAvatar
jest.mock("../src/components/UserAvatar", () => {
  return function MockUserAvatar() {
    return null;
  };
});

// Mock of react-native-feather
jest.mock("react-native-feather", () => ({
  Mail: () => null,
}));

// Simplified mock of Animated
// jest.mock("react-native/Libraries/Animated/NativeAnimatedHelper");
// jest.mock("react-native-reanimated/mock");
jest.mock("react-native/src/private/animated/NativeAnimatedHelper");

// Mock of Animated
jest.mock("react-native", () => {
  const mockComponent = (name) => {
    const component = ({ children, ...props }) => children;
    component.displayName = name;
    return component;
  };

  return {
    View: mockComponent("View"),
    Text: mockComponent("Text"),
    TouchableOpacity: mockComponent("TouchableOpacity"),
    StyleSheet: {
      create: (styles) => styles,
    },
    Animated: {
      View: mockComponent("Animated.View"),
      Value: jest.fn(() => ({
        interpolate: jest.fn(),
      })),
      timing: jest.fn(() => ({
        start: jest.fn(),
      })),
      spring: jest.fn(() => ({
        start: jest.fn(),
      })),
      parallel: jest.fn(() => ({
        start: jest.fn(),
      })),
    },
  };
});

describe("UserCard", () => {
  const mockUser = {
    id: 1,
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
    address: {
      street: "Main St",
      suite: "Apt 123",
      city: "Anytown",
      zipcode: "12345",
      geo: {
        lat: "0",
        lng: "0",
      },
    },
    phone: "123-456-7890",
    website: "example.com",
    company: {
      name: "Example Inc",
      catchPhrase: "Making examples since 2023",
      bs: "innovative examples",
    },
  };

  it("renders the user's name and email", () => {
    const { getByText } = render(
      <UserCard user={mockUser} onPress={() => {}} />
    );

    // Verify that the basic information is displayed
    expect(getByText("John Doe")).toBeTruthy();
    expect(getByText("john@example.com")).toBeTruthy();
  });
});
