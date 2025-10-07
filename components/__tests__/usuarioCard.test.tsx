import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import UsuarioCard from "../usuarioCard";

describe("UsuarioCard", () => {
  const user = {
    id: 1,
    name: "Juan Pérez",
    email: "juan@example.com",
  };

  it("renderiza correctamente el nombre y el email", () => {
    const { getByText } = render(<UsuarioCard user={user} onPress={() => {}} />);
    expect(getByText("Juan Pérez")).toBeTruthy();
    expect(getByText("juan@example.com")).toBeTruthy();
  });

  it("llama la función onPress al tocar", () => {
    const onPressMock = jest.fn();
    const { getByTestId } = render(<UsuarioCard user={user} onPress={onPressMock} />);
    fireEvent.press(getByTestId("user-card"));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });
});
