import {
  MIN_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
  VALIDATION_MESSAGES,
} from "../../../../../shared/constants/validation-messages";
import { schema } from "../schema";

const VALID_DATA = {
  email: "test@test.com",
  name: "Bruno Lisboa",
  password: "12345678",
  confirmPassword: "12345678",
};

const findPath = (path: string, resultado: any) =>
  resultado?.error?.issues.find((i: any) => i.path[0] === path)?.message;

describe("Register schema", () => {
  describe("Datos válidos", () => {
    test("El formulario es valido", () => {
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

  describe("Campo name", () => {
    test("Rechazar un name con longitud invalida", () => {
      const resultado = schema.safeParse({ ...VALID_DATA, name: "OL" });
      expect(resultado.success).toBe(false);
      const nameError = findPath("name", resultado);
      expect(nameError).toBe(VALIDATION_MESSAGES.minLength(MIN_NAME_LENGTH));
    });

    test("Rechazar un name vacio", () => {
      const resultado = schema.safeParse({ ...VALID_DATA, name: "" });
      expect(resultado.success).toBe(false);
      const nameError = findPath("name", resultado);
      expect(nameError).toBe(VALIDATION_MESSAGES.minLength(MIN_NAME_LENGTH));
    });
  });

  describe("Campo password", () => {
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

  describe("Campo confirmPassword", () => {
    test("Rechazar un confirmPassword que no matchea", () => {
      const resultado = schema.safeParse({
        ...VALID_DATA,
        confirmPassword: "12345679123",
      });
      expect(resultado.success).toBe(false);
      const passwordError = findPath("confirmPassword", resultado);
      expect(passwordError).toBe(VALIDATION_MESSAGES.PASSWORD_DONT_MATCH);
    });
  });
});
