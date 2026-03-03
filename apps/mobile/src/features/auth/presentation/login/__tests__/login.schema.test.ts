import {
  MIN_PASSWORD_LENGTH,
  VALIDATION_MESSAGES,
} from "../../../../../shared/constants/validation-messages";
import { schema } from "../schema";

const VALID_DATA = { email: "test@test.com", password: "12345678" };

const findPath = (path: string, resultado: any) =>
  resultado?.error?.issues.find((i: any) => i.path[0] === path)?.message;

describe("Login schema", () => {
  describe("Datos válidos", () => {
    test("Email y password correctos", () => {
      const resultado = schema.safeParse(VALID_DATA);
      expect(resultado.success).toBe(true);
    });
  });

  describe("Campo email", () => {
    test("Rechazar un email con formato invalido", () => {
      const resultado = schema.safeParse({ ...VALID_DATA, email: "invalido" });
      expect(resultado.success).toBe(false);
      const emailError = findPath("email", resultado);
      expect(emailError).toBe(VALIDATION_MESSAGES.INVALID_EMAIL);
    });

    test("Rechazar un email vacio", () => {
      const resultado = schema.safeParse({ ...VALID_DATA, email: "" });
      expect(resultado.success).toBe(false);
      const emailError = findPath("email", resultado);
      expect(emailError).toBe(VALIDATION_MESSAGES.INVALID_EMAIL);
    });
  });

  describe("Campo password", () => {
    test("Acepta un password con la longitud minima", () => {
      const resultado = schema.safeParse({
        ...VALID_DATA,
        password: "12345679",
      });
      expect(resultado.success).toBe(true);
    });

    test("Rechazar un password con longitud invalida", () => {
      const resultado = schema.safeParse({
        ...VALID_DATA,
        password: "1234567",
      });
      expect(resultado.success).toBe(false);
      const passwordError = findPath("password", resultado);
      expect(passwordError).toBe(
        VALIDATION_MESSAGES.minLength(MIN_PASSWORD_LENGTH),
      );
    });

    test("Rechazar un password vacio", () => {
      const resultado = schema.safeParse({ ...VALID_DATA, password: "" });
      expect(resultado.success).toBe(false);
      const passwordError = findPath("password", resultado);
      expect(passwordError).toBe(
        VALIDATION_MESSAGES.minLength(MIN_PASSWORD_LENGTH),
      );
    });
  });
});
