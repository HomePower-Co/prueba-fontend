import { render } from "@testing-library/react-native";
import React from "react";
import Loader from "../Loader";

describe("Loader", () => {
  it("muestra el indicador de carga", () => {
    const { getByTestId } = render(<Loader />);
    const loader = getByTestId("loader");
    expect(loader).toBeTruthy();
  });
});
