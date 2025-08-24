import { AuthService } from '../services/auth.service';

interface LoginViewOptions {
    onLoginSuccess: () => void;
}

export class LoginView {
    private container: HTMLElement;
    private authService: AuthService;
    private options: LoginViewOptions;

    constructor(container: HTMLElement, options: LoginViewOptions) {
        this.container = container;
        this.authService = new AuthService();
        this.options = options;
        this.render();
    }

    private render(): void {
        this.container.innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div class="max-w-md w-full space-y-8">
                    <div>
                        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
                            Mobile Activation App
                        </h2>
                        <p class="mt-2 text-center text-sm text-gray-600">
                            Sign in to your account
                        </p>
                    </div>
                    <form class="mt-8 space-y-6" id="loginForm">
                        <div class="rounded-md shadow-sm -space-y-px">
                            <div>
                                <label for="username" class="sr-only">Username</label>
                                <input id="username" name="username" type="text" required 
                                       class="form-input rounded-t-lg" placeholder="Username">
                            </div>
                            <div>
                                <label for="password" class="sr-only">Password</label>
                                <input id="password" name="password" type="password" required 
                                       class="form-input rounded-b-lg" placeholder="Password">
                            </div>
                        </div>

                        <button type="submit" class="btn btn-primary btn-large w-full">
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
                            </svg>
                            Sign In
                        </button>
                        
                        <div id="errorMessage" class="text-danger-600 text-center hidden"></div>
                    </form>
                </div>
            </div>
        `;

        this.attachEventListeners();
    }

    private attachEventListeners(): void {
        const form = document.getElementById('loginForm') as HTMLFormElement;
        form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    private async handleSubmit(e: Event): Promise<void> {
        e.preventDefault();
        
        const username = (document.getElementById('username') as HTMLInputElement).value;
        const password = (document.getElementById('password') as HTMLInputElement).value;
        const errorDiv = document.getElementById('errorMessage')!;

        try {
            errorDiv.classList.add('hidden');
            await this.authService.login({ username, password });
            this.options.onLoginSuccess();
        } catch (error) {
            errorDiv.textContent = (error as Error).message;
            errorDiv.classList.remove('hidden');
        }
    }
}
