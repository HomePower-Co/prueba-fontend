import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import ErrorMessage from "../MensajeError";

describe("ErrorMessage", () => {
  it("muestra el mensaje y ejecuta retry al presionar el botón", () => {
    const retryMock = jest.fn();
    const { getByText } = render(
      <ErrorMessage message="Ocurrió un error" onRetry={retryMock} />
    );

    expect(getByText("Ocurrió un error")).toBeTruthy();
    fireEvent.press(getByText("Reintentar"));
    expect(retryMock).toHaveBeenCalledTimes(1);
  });
});
