import { AuthService } from '../services/auth.service';
import { ActivationService, Activation } from '../services/activation.service';

interface ReportsViewOptions {
    onBack: () => void;
}

export class ReportsView {
    private container: HTMLElement;
    private authService: AuthService;
    private activationService: ActivationService;
    private options: ReportsViewOptions;
    private activations: Activation[] = [];

    constructor(container: HTMLElement, options: ReportsViewOptions) {
        this.container = container;
        this.authService = new AuthService();
        this.options = options;
        this.activationService = new ActivationService();
        this.render();
        this.loadData();
    }

    private async loadData(): Promise<void> {
        try {
            this.activations = await this.activationService.getAllActivations();
            this.renderReports();
        } catch (error) {
            console.error('Failed to load activations for reports:', error);
            this.renderReports();
        }
    }

    private render(): void {
        this.container.innerHTML = `
            <div class="min-h-screen bg-gray-50">
                <!-- Header -->
                <header class="bg-white shadow">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex justify-between items-center py-6">
                            <div class="flex items-center space-x-4">
                                <button id="backBtn" class="btn btn-nav btn-nav-secondary">
                                    ← Back to Dashboard
                                </button>
                                <h1 class="text-3xl font-bold text-gray-900">
                                    Reports & Analytics
                                </h1>
                            </div>
                            <div class="flex items-center space-x-4">
                                <span class="text-gray-700">
                                    Welcome, ${this.authService.getUser()?.firstName} ${this.authService.getUser()?.lastName}
                                </span>
                            </div>
                        </div>
                    </div>
                </header>

                <!-- Main Content -->
                <main class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <!-- Summary Cards -->
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div class="card">
                            <div class="text-center">
                                <div class="text-2xl font-bold text-primary-600" id="totalActivations">-</div>
                                <div class="text-sm text-gray-500">Total Activations</div>
                            </div>
                        </div>
                        <div class="card">
                            <div class="text-center">
                                <div class="text-2xl font-bold text-success-600" id="completedActivations">-</div>
                                <div class="text-sm text-gray-500">Completed</div>
                            </div>
                        </div>
                        <div class="card">
                            <div class="text-center">
                                <div class="text-2xl font-bold text-warning-600" id="pendingActivations">-</div>
                                <div class="text-sm text-gray-500">Pending</div>
                            </div>
                        </div>
                        <div class="card">
                            <div class="text-center">
                                <div class="text-2xl font-bold text-danger-600" id="failedActivations">-</div>
                                <div class="text-sm text-gray-500">Failed</div>
                            </div>
                        </div>
                    </div>

                    <!-- Charts and Reports -->
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        <!-- Activation Status Chart -->
                        <div class="card">
                            <h3 class="text-lg font-medium text-gray-900 mb-4">Activation Status Distribution</h3>
                            <div class="space-y-3" id="statusChart">
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-600">Completed</span>
                                    <div class="flex items-center space-x-2">
                                        <div class="w-32 bg-gray-200 rounded-full h-2">
                                            <div class="bg-success-600 h-2 rounded-full" style="width: 0%"></div>
                                        </div>
                                        <span class="text-sm font-medium text-gray-900">0%</span>
                                    </div>
                                </div>
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-600">Pending</span>
                                    <div class="flex items-center space-x-2">
                                        <div class="w-32 bg-gray-200 rounded-full h-2">
                                            <div class="bg-warning-600 h-2 rounded-full" style="width: 0%"></div>
                                        </div>
                                        <span class="text-sm font-medium text-gray-900">0%</span>
                                    </div>
                                </div>
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-600">Failed</span>
                                    <div class="flex items-center space-x-2">
                                        <div class="w-32 bg-gray-200 rounded-full h-2">
                                            <div class="bg-danger-600 h-2 rounded-full" style="width: 0%"></div>
                                        </div>
                                        <span class="text-sm font-medium text-gray-900">0%</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Device Popularity -->
                        <div class="card">
                            <h3 class="text-lg font-medium text-gray-900 mb-4">Device Popularity</h3>
                            <div class="space-y-3" id="deviceChart">
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-600">iPhone</span>
                                    <div class="flex items-center space-x-2">
                                        <div class="w-32 bg-gray-200 rounded-full h-2">
                                            <div class="bg-primary-600 h-2 rounded-full" style="width: 0%"></div>
                                        </div>
                                        <span class="text-sm font-medium text-gray-900">0</span>
                                    </div>
                                </div>
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-600">Samsung</span>
                                    <div class="flex items-center space-x-2">
                                        <div class="w-32 bg-gray-200 rounded-full h-2">
                                            <div class="bg-success-600 h-2 rounded-full" style="width: 0%"></div>
                                        </div>
                                        <span class="text-sm font-medium text-gray-900">0</span>
                                    </div>
                                </div>
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-600">Other</span>
                                    <div class="flex items-center space-x-2">
                                        <div class="w-32 bg-gray-200 rounded-full h-2">
                                            <div class="bg-warning-600 h-2 rounded-full" style="width: 0%"></div>
                                        </div>
                                        <span class="text-sm font-medium text-gray-900">0</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Recent Activations Table -->
                    <div class="card">
                        <div class="flex justify-between items-center mb-4">
                            <h3 class="text-lg font-medium text-gray-900">Recent Activations</h3>
                            <button id="refreshReportsBtn" class="btn btn-ghost btn-small">
                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                                </svg>
                                Refresh
                            </button>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Customer
                                        </th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Device
                                        </th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Plan
                                        </th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Date
                                        </th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Price
                                        </th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200" id="reportsTableBody">
                                    <tr>
                                        <td colspan="8" class="px-6 py-4 text-center text-gray-500">
                                            Loading...
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        `;

        this.attachEventListeners();
    }

    private renderReports(): void {
        this.updateSummaryCards();
        this.updateStatusChart();
        this.updateDeviceChart();
        this.updateReportsTable();
    }

    private updateSummaryCards(): void {
        const total = this.activations.length;
        const completed = this.activations.filter(a => a.status === 'COMPLETED').length;
        const pending = this.activations.filter(a => a.status === 'PENDING').length;
        const failed = this.activations.filter(a => a.status === 'FAILED').length;

        document.getElementById('totalActivations')!.textContent = total.toString();
        document.getElementById('completedActivations')!.textContent = completed.toString();
        document.getElementById('pendingActivations')!.textContent = pending.toString();
        document.getElementById('failedActivations')!.textContent = failed.toString();
    }

    private updateStatusChart(): void {
        const total = this.activations.length;
        if (total === 0) return;

        const completed = this.activations.filter(a => a.status === 'COMPLETED').length;
        const pending = this.activations.filter(a => a.status === 'PENDING').length;
        const failed = this.activations.filter(a => a.status === 'FAILED').length;

        const completedPercent = Math.round((completed / total) * 100);
        const pendingPercent = Math.round((pending / total) * 100);
        const failedPercent = Math.round((failed / total) * 100);

        const statusChart = document.getElementById('statusChart');
        if (statusChart) {
            statusChart.innerHTML = `
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Completed</span>
                    <div class="flex items-center space-x-2">
                        <div class="w-32 bg-gray-200 rounded-full h-2">
                            <div class="bg-success-600 h-2 rounded-full" style="width: ${completedPercent}%"></div>
                        </div>
                        <span class="text-sm font-medium text-gray-900">${completedPercent}%</span>
                    </div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Pending</span>
                    <div class="flex items-center space-x-2">
                        <div class="w-32 bg-gray-200 rounded-full h-2">
                            <div class="bg-warning-600 h-2 rounded-full" style="width: ${pendingPercent}%"></div>
                        </div>
                        <span class="text-sm font-medium text-gray-900">${pendingPercent}%</span>
                    </div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Failed</span>
                    <div class="flex items-center space-x-2">
                        <div class="w-32 bg-gray-200 rounded-full h-2">
                            <div class="bg-danger-600 h-2 rounded-full" style="width: ${failedPercent}%"></div>
                        </div>
                        <span class="text-sm font-medium text-gray-900">${failedPercent}%</span>
                    </div>
                </div>
            `;
        }
    }

    private updateDeviceChart(): void {
        const total = this.activations.length;
        if (total === 0) return;

        const iphoneCount = this.activations.filter(a => 
            a.device.name.toLowerCase().includes('iphone')).length;
        const samsungCount = this.activations.filter(a => 
            a.device.name.toLowerCase().includes('samsung')).length;
        const otherCount = total - iphoneCount - samsungCount;

        const deviceChart = document.getElementById('deviceChart');
        if (deviceChart) {
            deviceChart.innerHTML = `
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">iPhone</span>
                    <div class="flex items-center space-x-2">
                        <div class="w-32 bg-gray-200 rounded-full h-2">
                            <div class="bg-primary-600 h-2 rounded-full" style="width: ${Math.round((iphoneCount / total) * 100)}%"></div>
                        </div>
                        <span class="text-sm font-medium text-gray-900">${iphoneCount}</span>
                    </div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Samsung</span>
                    <div class="flex items-center space-x-2">
                        <div class="w-32 bg-gray-200 rounded-full h-2">
                            <div class="bg-success-600 h-2 rounded-full" style="width: ${Math.round((samsungCount / total) * 100)}%"></div>
                        </div>
                        <span class="text-sm font-medium text-gray-900">${samsungCount}</span>
                    </div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Other</span>
                    <div class="flex items-center space-x-2">
                        <div class="w-32 bg-gray-200 rounded-full h-2">
                            <div class="bg-warning-600 h-2 rounded-full" style="width: ${Math.round((otherCount / total) * 100)}%"></div>
                        </div>
                        <span class="text-sm font-medium text-gray-900">${otherCount}</span>
                    </div>
                </div>
            `;
        }
    }

    private updateReportsTable(): void {
        const tableBody = document.getElementById('reportsTableBody');
        if (!tableBody) return;

        if (this.activations.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="8" class="px-6 py-4 text-center text-gray-500">
                        No activations found
                    </td>
                </tr>
            `;
            return;
        }

        const rows = this.activations.slice(0, 10).map((activation) => `
            <tr>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">
                        ${activation.customer.firstName} ${activation.customer.lastName}
                    </div>
                    <div class="text-sm text-gray-500">${activation.customer.email}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${activation.customer.phoneNumber}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${activation.device.name}</div>
                    <div class="text-sm text-gray-500">${activation.device.details}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${activation.plan.name}</div>
                    <div class="text-sm text-gray-500">${activation.plan.price}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        activation.status === 'COMPLETED' ? 'bg-success-100 text-success-800' :
                        activation.status === 'PENDING' ? 'bg-warning-100 text-warning-800' :
                        'bg-danger-100 text-danger-800'
                    }">
                        ${activation.status}
                    </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${new Date(activation.createdAt).toLocaleDateString()}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${activation.device.price}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${activation.status === 'PENDING' ? `
                        <button id="confirmBtn_${activation.id}" class="btn btn-action btn-action-success">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                            </svg>
                            Confirm
                        </button>
                    ` : activation.status === 'COMPLETED' ? `
                        <span class="text-success-600 text-xs font-medium">✓ Confirmed</span>
                    ` : ''}
                </td>
            </tr>
        `).join('');

        tableBody.innerHTML = rows;
        
        // Wire up confirm buttons
        this.activations.slice(0, 10).forEach(activation => {
            if (activation.status === 'PENDING') {
                const confirmBtn = document.getElementById(`confirmBtn_${activation.id}`);
                if (confirmBtn) {
                    confirmBtn.addEventListener('click', () => this.confirmActivation(activation.id));
                }
            }
        });
    }

    private async confirmActivation(activationId: string): Promise<void> {
        try {
            await this.activationService.confirmActivation(activationId);
            this.loadData(); // Reload data to update status
            alert('Activation confirmed successfully!');
        } catch (error) {
            console.error('Failed to confirm activation:', error);
            alert('Failed to confirm activation. Please try again.');
        }
    }

    private attachEventListeners(): void {
        document.getElementById('backBtn')?.addEventListener('click', () => {
            this.options.onBack();
        });

        document.getElementById('refreshReportsBtn')?.addEventListener('click', () => {
            this.loadData();
        });
    }
}
