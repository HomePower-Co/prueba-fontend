import { render, fireEvent } from "@testing-library/react-native";
import ErrorDisplay from "../src/components/ErrorDisplay";

// Mock the theme context
jest.mock("../src/context/ThemeContext", () => ({
  useTheme: () => ({
    theme: {
      colors: {
        background: "#FFFFFF",
        text: "#000000",
        error: "#FF0000",
        primary: "#5C7CFA",
      },
    },
  }),
}));

// Mock the icons
jest.mock("react-native-feather", () => ({
  AlertTriangle: () => null,
  RefreshCw: () => null,
}));

describe("ErrorDisplay", () => {
  it("renders the error message", () => {
    const errorMessage = "Connection error";
    const onRetry = jest.fn();

    const { getByText } = render(
      <ErrorDisplay error={errorMessage} onRetry={onRetry} />
    );

    // Verify that the error message is displayed
    expect(getByText("Something went wrong")).toBeTruthy();
    expect(getByText(errorMessage)).toBeTruthy();
  });

  it("calls onRetry when the button is pressed", () => {
    const onRetry = jest.fn();

    const { getByText } = render(
      <ErrorDisplay error="Error" onRetry={onRetry} />
    );

    // Press the retry button
    fireEvent.press(getByText("Try Again"));

    // Verify that onRetry was called
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("shows a default message when error is null", () => {
    const { getByText } = render(
      <ErrorDisplay error={null} onRetry={() => {}} />
    );

    // Verify that the default message is displayed
    expect(getByText("Failed to load data. Please try again.")).toBeTruthy();
  });
});
