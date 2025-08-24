import { AuthService } from './services/auth.service';
import { LoginView } from './views/login.view';
import { DashboardView } from './views/dashboard.view';
import { ActivationView } from './views/activation.view';
import { DeviceUpgradeView } from './views/device-upgrade.view';
import { ReportsView } from './views/reports.view';

export class App {
    private authService: AuthService;
    private appContainer: HTMLElement;

    constructor() {
        this.authService = new AuthService();
        this.appContainer = document.getElementById('app')!;
        this.init();
    }

    private init(): void {
        this.checkAuthAndRender();
    }

    private checkAuthAndRender(): void {
        if (this.authService.isAuthenticated()) {
            this.showDashboard();
        } else {
            this.showLogin();
        }
    }

    private showLogin(): void {
        new LoginView(this.appContainer, {
            onLoginSuccess: () => this.showDashboard()
        });
    }

    private showDashboard(): void {
        new DashboardView(this.appContainer, {
            onLogout: () => this.showLogin(),
            onNewActivation: () => this.showActivation(),
            onDeviceUpgrade: () => this.showDeviceUpgrade(),
            onReports: () => this.showReports()
        });
    }

    private showActivation(): void {
        new ActivationView(this.appContainer, {
            onBack: () => this.showDashboard()
        });
    }

    private showDeviceUpgrade(): void {
        new DeviceUpgradeView(this.appContainer, {
            onBack: () => this.showDashboard()
        });
    }

    private showReports(): void {
        new ReportsView(this.appContainer, {
            onBack: () => this.showDashboard()
        });
    }
}
