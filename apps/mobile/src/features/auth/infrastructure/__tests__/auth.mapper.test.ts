import { toDomain } from "../auth.mapper";

const VALID_DATA = {
  id: "123456789",
  email: "test@email.com",
  name: "test",
  avatarUrl: "avatarUrl",
  createdAt: "123-123-123",
};

describe("Mapper de login", () => {
  test("Mapper exitoso", () => {
    const resultado = toDomain(VALID_DATA);
    expect(Object.keys(resultado)).toEqual([
      "id",
      "email",
      "name",
      "avatarUrl",
      "createdAt",
    ]);
  });

  test("Los valores se mapean correctamente", () => {
    const resultado = toDomain(VALID_DATA);
    expect(resultado).toEqual({
      id: "123456789",
      email: "test@email.com",
      name: "test",
      avatarUrl: "avatarUrl",
      createdAt: "123-123-123",
    });
  });
});
