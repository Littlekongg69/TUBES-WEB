/**
 * Domain Use Cases: Authentication (Frontend Demo)
 */
import { AuthUser } from "../entities/AuthUser";

export class LoginUseCase {
  validate(credentials) {
    return AuthUser.validateLogin(credentials);
  }

  execute(credentials) {
    const validation = AuthUser.validateLogin(credentials);

    if (!validation.isValid) {
      return {
        isValid: false,
        errors: validation.errors,
        user: null,
      };
    }

    const identifier = credentials.identifier.trim();
    const email = identifier.includes("@")
      ? identifier.toLowerCase()
      : `${identifier.replace(/^@/, "").toLowerCase()}@example.com`;

    const isAdmin = email === "admin@bytebase.com";

    return {
      isValid: true,
      errors: {},
      user: new AuthUser({
        id: isAdmin ? "admin-001" : 1,
        name: isAdmin
          ? "ByteBase Administrator"
          : identifier.includes("@")
            ? identifier.split("@")[0]
            : identifier,
        username: isAdmin
          ? "admin"
          : identifier.replace(/^@/, ""),
        email,
        accessRole: isAdmin ? "ADMIN" : "USER",
        role: isAdmin ? "SQL Administrator" : "SQL Novice",
      }),
    };
  }
}

export class RegisterUseCase {
  validate(payload) {
    return AuthUser.validateRegister(payload);
  }

  execute(payload) {
    const validation = AuthUser.validateRegister(payload);

    if (!validation.isValid) {
      return {
        isValid: false,
        errors: validation.errors,
        user: null,
      };
    }

    return {
      isValid: true,
      errors: {},
      user: new AuthUser({
        id: 1,
        name: payload.name.trim(),
        username: payload.username.trim().replace(/^@/, ""),
        email: payload.email.trim().toLowerCase(),
        accessRole: "USER",
      }),
    };
  }
}
