export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: string;
  phone?: string;
  department?: string;
  organizationId?: string;
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    organizationId?: string;
  };
  token: string;
  refreshToken: string;
  expiresIn: string;
}

export interface SSOVerifyRequest {
  token: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

