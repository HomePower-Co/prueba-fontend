import { mockUser } from "@/demo_data/user";
import { render } from "@testing-library/react-native";
import { Map } from "./Map";

describe("Map Component", () => {
  it("renders correctly with user data", () => {
    const componente = render(<Map data={mockUser} />);

    expect(componente).toBeTruthy();
  });

  it("matches snapshot", () => {
    const { toJSON } = render(<Map data={mockUser} />);
    expect(toJSON()).toMatchSnapshot();
  });
});
