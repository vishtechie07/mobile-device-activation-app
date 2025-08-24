interface LoginRequest {
    username: string;
    password: string;
}

interface LoginResponse {
    token: string;
    username: string;
    firstName: string;
    lastName: string;
    roles: string[];
    message: string;
}

export class AuthService {
    private readonly API_BASE = 'http://localhost:8080/api';
    private token: string | null = null;
    private user: any = null;

    constructor() {
        this.token = localStorage.getItem('auth_token');
        const userStr = localStorage.getItem('user');
        if (userStr) {
            this.user = JSON.parse(userStr);
        }
    }

    async login(credentials: LoginRequest): Promise<LoginResponse> {
        try {
            const response = await fetch(`${this.API_BASE}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials),
            });

            if (!response.ok) {
                throw new Error('Login failed');
            }

            const data: LoginResponse = await response.json();
            
            if (data.token) {
                this.token = data.token;
                this.user = {
                    username: data.username,
                    firstName: data.firstName,
                    lastName: data.lastName,
                    roles: data.roles
                };
                
                localStorage.setItem('auth_token', this.token);
                localStorage.setItem('user', JSON.stringify(this.user));
            }

            return data;
        } catch (error) {
            throw new Error('Login failed: ' + (error as Error).message);
        }
    }

    logout(): void {
        this.token = null;
        this.user = null;
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    }

    isAuthenticated(): boolean {
        return this.token !== null;
    }

    getToken(): string | null {
        return this.token;
    }

    getUser(): any {
        return this.user;
    }

    hasRole(role: string): boolean {
        return this.user?.roles?.includes(role) || false;
    }
}
