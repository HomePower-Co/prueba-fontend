import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import BarraBusqueda from "../barraBusqueda";

describe("BarraBusqueda", () => {
  it("renderiza correctamente y ejecuta la búsqueda", () => {
    const onChangeMock = jest.fn();
    const { getByPlaceholderText } = render(
      <BarraBusqueda value="" onChangeText={onChangeMock} />
    );

    const input = getByPlaceholderText("Buscar usuario...");
    fireEvent.changeText(input, "Nicolas");

    expect(onChangeMock).toHaveBeenCalledWith("Nicolas");
  });
});
