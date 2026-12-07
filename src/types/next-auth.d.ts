import type { DefaultSession } from "next-auth";
import { Role } from "@/lib/auth/roles";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: Role;
      sessionId?: string;
    };
    // Başka bir cihazdan giriş yapıldığında oturumu sonlandırmak için kullanılır.
    error?: "SESSION_EXPIRED_OTHER_DEVICE";
  }

  interface User {
    id: string;
    role: Role;
    sessionId?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: Role;
    sessionId?: string;
    invalidSession?: boolean;
  }
}
