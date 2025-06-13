import { get } from "./instance";
import { getUsers } from "./users";

jest.mock("./instance", () => ({
  get: jest.fn(),
}));

describe("getUsers", () => {
  it("returns a list of users", async () => {
    const mockUsers = [
      { id: 1, name: "Juan", address: { geo: { lat: "0", lng: "0" } } },
      { id: 2, name: "Ana", address: { geo: { lat: "1", lng: "1" } } },
    ];
    (get as jest.Mock).mockResolvedValueOnce(mockUsers);

    const result = await getUsers();

    expect(get).toHaveBeenCalledWith("/users");
    expect(result).toEqual(mockUsers);
  });
});
describe("getUsers error handling", () => {
  it("handles errors when calling get", async () => {
    const mockError = new Error("Network error");
    (get as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(getUsers()).rejects.toThrow("Network error");
  });
});