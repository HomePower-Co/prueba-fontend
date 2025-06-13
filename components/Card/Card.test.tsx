import { render } from "@testing-library/react-native";

import { mockUser } from "@/demo_data/user";
import { Card } from "./Card";

describe("Card Component", () => {
  it("renders correctly with user data", () => {
    const componente = render(<Card data={mockUser} />);

    expect(componente).toBeTruthy();
    expect(componente.getByText(mockUser.name)).toBeTruthy();
    expect(componente.getByText(mockUser.company.name)).toBeTruthy();
  });

  it("matches snapshot", () => {
    const { toJSON } = render(<Card data={mockUser} />);
    expect(toJSON()).toMatchSnapshot();
  });
});
