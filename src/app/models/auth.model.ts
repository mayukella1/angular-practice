export interface LoginRequest {
   email: string;
   password: string
}

export interface LoginResponseData {
   token: string;
   refreshToken: string;
   fullName: string;
   userType: string;
   profilePic: null;
}

export interface LoginResponse {
   message: string;
   data: LoginResponseData
}
