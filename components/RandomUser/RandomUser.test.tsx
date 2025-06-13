import { mockUser } from "@/demo_data/user";
import { render } from "@testing-library/react-native";
import { RandomUser } from "./RandomUser";

describe("RandomUser Component", () => {
  it("renders correctly with user data", () => {
    const componente = render(<RandomUser data={mockUser} />);

    expect(componente).toBeTruthy();
    expect(componente.getByText(mockUser.name)).toBeTruthy();
    expect(componente.getByText(mockUser.company.name)).toBeTruthy();
    expect(componente.getByText(mockUser.email)).toBeTruthy();
  });

  it("matches snapshot", () => {
    const { toJSON } = render(<RandomUser data={mockUser} />);
    expect(toJSON()).toMatchSnapshot();
  });
});
