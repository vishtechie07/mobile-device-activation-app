import { AuthService } from '../services/auth.service';
import { ActivationService, Activation } from '../services/activation.service';

interface DashboardViewOptions {
    onLogout: () => void;
    onNewActivation: () => void;
    onDeviceUpgrade: () => void;
    onReports: () => void;
}

export class DashboardView {
    private container: HTMLElement;
    private authService: AuthService;
    private activationService: ActivationService;
    private options: DashboardViewOptions;

    constructor(container: HTMLElement, options: DashboardViewOptions) {
        this.container = container;
        this.authService = new AuthService();
        this.activationService = new ActivationService();
        this.options = options;
        this.render();
        this.loadRecentActivations();
    }

    private async loadRecentActivations(): Promise<void> {
        try {
            const activations = await this.activationService.getRecentActivations();
            this.renderRecentActivations(activations);
        } catch (error) {
            console.error('Failed to load recent activations:', error);
            this.renderRecentActivations([]);
        }
    }

    private renderRecentActivations(activations: Activation[]): void {
        const recentActivationsContainer = document.getElementById('recentActivationsContainer');
        if (!recentActivationsContainer) return;

        if (activations.length === 0) {
            recentActivationsContainer.innerHTML = `
                <div class="text-center text-gray-500 py-8">
                    <p>No recent activations to display</p>
                </div>
            `;
            return;
        }

        const activationsHtml = activations.slice(0, 5).map(activation => `
            <div class="border-b border-gray-200 py-3 last:border-b-0">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <h4 class="font-medium text-gray-900">
                            ${activation.customer.firstName} ${activation.customer.lastName}
                        </h4>
                        <p class="text-sm text-gray-600">${activation.device.name} - ${activation.plan.name}</p>
                        <p class="text-xs text-gray-500">${new Date(activation.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div class="text-right">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-100 text-success-800">
                            ${activation.status}
                        </span>
                        <p class="text-sm font-medium text-gray-900 mt-1">${activation.device.price}</p>
                    </div>
                </div>
            </div>
        `).join('');

        recentActivationsContainer.innerHTML = activationsHtml;
    }

    private render(): void {
        const user = this.authService.getUser();
        
        this.container.innerHTML = `
            <div class="min-h-screen bg-gray-50">
                <!-- Header -->
                <header class="bg-white shadow">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex justify-between items-center py-6">
                            <h1 class="text-3xl font-bold text-gray-900">
                                Mobile Activation Dashboard
                            </h1>
                            <div class="flex items-center space-x-4">
                                <span class="text-gray-700">
                                    Welcome, ${user?.firstName} ${user?.lastName}
                                </span>
                                <button id="logoutBtn" class="btn btn-nav btn-nav-secondary">
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                <!-- Main Content -->
                <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <!-- Quick Actions -->
                    <div class="px-4 py-6 sm:px-0">
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <!-- New Activation Card -->
                            <div class="card hover:shadow-lg transition-shadow cursor-pointer" id="newActivationCard">
                                <div class="text-center">
                                    <div class="mx-auto h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                                        <svg class="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                                        </svg>
                                    </div>
                                    <h3 class="mt-4 text-lg font-medium text-gray-900">New Activation</h3>
                                    <p class="mt-2 text-sm text-gray-500">
                                        Activate a new mobile line for a customer
                                    </p>
                                </div>
                            </div>

                            <!-- Device Upgrade Card -->
                            <div class="card hover:shadow-lg transition-shadow cursor-pointer" id="deviceUpgradeCard">
                                <div class="text-center">
                                    <div class="mx-auto h-12 w-12 bg-success-100 rounded-full flex items-center justify-center">
                                        <svg class="h-6 w-6 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l4-4m0 0l4-4m-4 4l-4-4m4 4l4 4"/>
                                        </svg>
                                    </div>
                                    <h3 class="mt-4 text-lg font-medium text-gray-900">Device Upgrade</h3>
                                    <p class="mt-2 text-sm text-gray-500">
                                        Upgrade customer's existing device
                                    </p>
                                </div>
                            </div>

                            <!-- Reports Card -->
                            <div class="card hover:shadow-lg transition-shadow cursor-pointer" id="reportsCard">
                                <div class="text-center">
                                    <div class="mx-auto h-12 w-12 bg-warning-100 rounded-full flex items-center justify-center">
                                        <svg class="h-6 w-6 text-warning-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                                        </svg>
                                    </div>
                                    <h3 class="mt-4 text-lg font-medium text-gray-900">Reports</h3>
                                    <p class="mt-2 text-sm text-gray-500">
                                        View sales and activation reports
                                    </p>
                                </div>
                            </div>
                        </div>

                        <!-- Recent Activations -->
                        <div class="mt-8">
                            <div class="flex justify-between items-center mb-4">
                                <h2 class="text-lg font-medium text-gray-900">Recent Activations</h2>
                                <button id="refreshActivationsBtn" class="btn btn-ghost btn-small">
                                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                                    </svg>
                                    Refresh
                                </button>
                            </div>
                            <div class="card">
                                <div id="recentActivationsContainer" class="text-center text-gray-500 py-8">
                                    <p>Loading activations...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        `;

        this.attachEventListeners();
    }

    private attachEventListeners(): void {
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            this.options.onLogout();
        });

        document.getElementById('newActivationCard')?.addEventListener('click', () => {
            this.options.onNewActivation();
        });

        document.getElementById('deviceUpgradeCard')?.addEventListener('click', () => {
            this.options.onDeviceUpgrade();
        });

        document.getElementById('reportsCard')?.addEventListener('click', () => {
            this.options.onReports();
        });

        document.getElementById('refreshActivationsBtn')?.addEventListener('click', () => {
            this.loadRecentActivations();
        });
    }
}
