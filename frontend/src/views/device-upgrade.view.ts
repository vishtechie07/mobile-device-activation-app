import { AuthService } from '../services/auth.service';
import { ActivationService } from '../services/activation.service';

interface DeviceUpgradeViewOptions {
    onBack: () => void;
}

export class DeviceUpgradeView {
    private container: HTMLElement;
    private authService: AuthService;
    private activationService: ActivationService;
    private options: DeviceUpgradeViewOptions;
    private currentStep: number = 1;
    private formData: any = {};
    private devices: any[] = [
        {
            name: "iPhone 15 Pro",
            image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Natural Titanium",
            storage: "256GB",
            color: "Natural Titanium",
            features: "5G, Face ID, Ceramic Shield",
            price: "$999.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "Samsung Galaxy S24",
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Phantom Black",
            storage: "256GB",
            color: "Phantom Black",
            features: "5G, Ultra-Wide Camera, S Pen",
            price: "$899.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "Google Pixel 8 Pro",
            image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Obsidian",
            storage: "256GB",
            color: "Obsidian",
            features: "5G, Hasselblad Camera, Titan M2",
            price: "$799.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "OnePlus 12",
            image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Horizon Black",
            storage: "256GB",
            color: "Horizon Black",
            features: "5G, Hasselblad Camera, 100W Warp Charge",
            price: "$699.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "Xiaomi 14 Pro",
            image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Jade Black",
            storage: "256GB",
            color: "Jade Black",
            features: "5G, 200MP Camera, 120W HyperCharge",
            price: "$599.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "Sony Xperia 1 V",
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Phantom Silver",
            storage: "256GB",
            color: "Phantom Silver",
            features: "5G, 4K HDR OLED, 360 Spatial Audio",
            price: "$499.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "LG Wing 5G",
            image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Aurora Black",
            storage: "256GB",
            color: "Aurora Black",
            features: "5G, Dual Screen, 360° Rotation",
            price: "$399.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "Motorola Edge 40 Pro",
            image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Arctic Silver",
            storage: "256GB",
            color: "Arctic Silver",
            features: "5G, 125W TurboPower, 200MP Camera",
            price: "$299.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "Nokia G60",
            image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Graphite",
            storage: "256GB",
            color: "Graphite",
            features: "5G, 5000mAh Battery, 33W Fast Charge",
            price: "$199.99",
            monthlyPrice: "$69.99"
        },
        {
            name: "BlackBerry Key2",
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=150&h=150&fit=crop&crop=center",
            description: "256GB, Carbon",
            storage: "256GB",
            color: "Carbon",
            features: "5G, 4000mAh Battery, 18W Fast Charge",
            price: "$99.99",
            monthlyPrice: "$69.99"
        }
    ];

    private plans: any[] = [
        {
            name: "Starter Plan",
            price: "$29.99",
            data: "5GB",
            hotspot: "2GB",
            international: "Canada & Mexico",
            streaming: "480p Streaming",
            description: "Perfect for light users and basic needs",
            bonus: "Free international texting"
        },
        {
            name: "Essential Plan",
            price: "$39.99",
            data: "10GB",
            hotspot: "5GB",
            international: "Canada & Mexico",
            streaming: "720p Streaming",
            description: "Great value for everyday use",
            bonus: "Free international calling to Canada & Mexico"
        },
        {
            name: "Unlimited Basic",
            price: "$59.99",
            data: "Unlimited",
            hotspot: "10GB",
            international: "Canada & Mexico",
            streaming: "1080p Streaming",
            description: "Unlimited data with premium features",
            bonus: "Free Netflix Basic subscription"
        },
        {
            name: "Unlimited Premium",
            price: "$79.99",
            data: "Unlimited",
            hotspot: "25GB",
            international: "200+ Countries",
            streaming: "4K Ultra HD Streaming",
            description: "Premium unlimited with global coverage",
            bonus: "Free Netflix Premium + Disney+ subscription"
        },
        {
            name: "5G Ultra",
            price: "$99.99",
            data: "Unlimited",
            hotspot: "50GB",
            international: "200+ Countries",
            streaming: "4K Ultra HD + Gaming",
            description: "Ultra-fast 5G with gaming optimization",
            bonus: "Free Xbox Game Pass Ultimate"
        },
        {
            name: "Business Pro",
            price: "$129.99",
            data: "Unlimited",
            hotspot: "100GB",
            international: "200+ Countries",
            streaming: "4K Ultra HD + Business Tools",
            description: "Professional plan with business features",
            bonus: "Free Microsoft 365 Business subscription"
        },
        {
            name: "Family Unlimited",
            price: "$149.99",
            data: "Unlimited (4 lines)",
            hotspot: "100GB per line",
            international: "200+ Countries",
            streaming: "4K Ultra HD + Family Sharing",
            description: "Complete family plan with premium features",
            bonus: "Free Netflix Premium + Disney+ + Hulu"
        }
    ];

    constructor(container: HTMLElement, options: DeviceUpgradeViewOptions) {
        this.container = container;
        this.authService = new AuthService();
        this.options = options;
        this.activationService = new ActivationService();
        this.render();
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
                                    Device Upgrade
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

                <!-- Progress Steps -->
                <div class="bg-white border-b">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex items-center justify-center py-4">
                            <div class="flex items-center space-x-8">
                                <div class="flex items-center ${this.currentStep >= 1 ? 'text-primary-600' : 'text-gray-400'}">
                                    <div class="w-8 h-8 rounded-full border-2 ${this.currentStep >= 1 ? 'border-primary-600 bg-primary-600' : 'border-gray-300'} flex items-center justify-center">
                                        <span class="text-sm font-medium ${this.currentStep >= 1 ? 'text-white' : 'text-gray-500'}">1</span>
                                    </div>
                                    <span class="ml-2 font-medium">Customer Verification</span>
                                </div>
                                <div class="flex items-center ${this.currentStep >= 2 ? 'text-primary-600' : 'text-gray-400'}">
                                    <div class="w-8 h-8 rounded-full border-2 ${this.currentStep >= 2 ? 'border-primary-600 bg-primary-600' : 'border-gray-300'} flex items-center justify-center">
                                        <span class="text-sm font-medium ${this.currentStep >= 2 ? 'text-white' : 'text-gray-500'}">2</span>
                                    </div>
                                    <span class="ml-2 font-medium">Device Selection</span>
                                </div>
                                <div class="flex items-center ${this.currentStep >= 3 ? 'text-primary-600' : 'text-gray-400'}">
                                    <div class="w-8 h-8 rounded-full border-2 ${this.currentStep >= 3 ? 'border-primary-600 bg-primary-600' : 'border-gray-300'} flex items-center justify-center">
                                        <span class="text-sm font-medium ${this.currentStep >= 3 ? 'text-white' : 'text-gray-500'}">3</span>
                                    </div>
                                    <span class="ml-2 font-medium">Plan Selection</span>
                                </div>
                                <div class="flex items-center ${this.currentStep >= 4 ? 'text-primary-600' : 'text-gray-400'}">
                                    <div class="w-8 h-8 rounded-full border-2 ${this.currentStep >= 4 ? 'border-primary-600 bg-primary-600' : 'border-gray-300'} flex items-center justify-center">
                                        <span class="text-sm font-medium ${this.currentStep >= 4 ? 'text-white' : 'text-gray-500'}">4</span>
                                    </div>
                                    <span class="ml-2 font-medium">Review & Complete</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Main Content -->
                <main class="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <div id="stepContent">
                        ${this.renderStep1()}
                    </div>
                </main>
            </div>
        `;

        this.attachEventListeners();
    }

    private renderStep1(): string {
        return `
            <div class="card">
                <h2 class="text-xl font-semibold text-gray-900 mb-6">Customer Verification</h2>
                <form id="customerVerificationForm">
                    <div class="space-y-4">
                        <div>
                            <label for="phoneNumber" class="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input type="tel" id="phoneNumber" name="phoneNumber" required
                                class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Enter customer's phone number">
                        </div>
                        <div>
                            <label for="email" class="block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" id="email" name="email" required
                                class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Enter customer's email">
                        </div>
                        <div class="flex justify-end">
                            <button type="submit" class="btn btn-primary">
                                Verify Customer
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        `;
    }

    private renderDeviceSelection(): void {
        const stepContent = document.getElementById('stepContent');
        if (!stepContent) return;

        stepContent.innerHTML = `
            <div class="max-w-4xl mx-auto">
                <h3 class="text-2xl font-bold text-gray-900 mb-6">Choose Your New Device</h3>
                <p class="text-gray-600 mb-8">Select from our premium selection of the latest smartphones</p>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${this.devices.map(device => `
                        <div class="device-card bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                            this.formData.device?.name === device.name ? 'border-primary-500 ring-2 ring-primary-200 bg-primary-50' : 'border-gray-200'
                        }" data-device='${JSON.stringify(device)}'>
                            <div class="p-6">
                                <div class="flex justify-center mb-4">
                                    <img src="${device.image}" alt="${device.name}" class="w-32 h-32 object-contain">
                                </div>
                                <h4 class="text-lg font-semibold text-gray-900 mb-2">${device.name}</h4>
                                <p class="text-sm text-gray-600 mb-3">${device.description}</p>
                                <div class="space-y-2 mb-4">
                                    <div class="flex items-center text-sm text-gray-500">
                                        <span class="w-2 h-2 bg-primary-400 rounded-full mr-2"></span>
                                        ${device.storage} Storage
                                    </div>
                                    <div class="flex items-center text-sm text-gray-500">
                                        <span class="w-2 h-2 bg-primary-400 rounded-full mr-2"></span>
                                        ${device.color} Color
                                    </div>
                                    <div class="flex items-center text-sm text-gray-500">
                                        <span class="w-2 h-2 bg-primary-400 rounded-full mr-2"></span>
                                        ${device.features}
                                    </div>
                                </div>
                                <div class="text-center">
                                    <div class="text-2xl font-bold text-primary-600 mb-2">${device.price}</div>
                                    <div class="text-sm text-gray-500">or ${device.monthlyPrice}/month</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="mt-8 flex justify-between">
                    <button id="prevStepBtn" class="btn btn-secondary">
                        ← Previous
                    </button>
                    <button id="nextStepBtn" class="btn btn-primary" ${!this.formData.device ? 'disabled' : ''}>
                        Next: Plan Selection →
                    </button>
                </div>
            </div>
        `;

        this.attachDeviceSelectionListeners();
    }

    private attachDeviceSelectionListeners(): void {
        // Device selection
        document.querySelectorAll('.device-card').forEach(deviceCard => {
            deviceCard.addEventListener('click', () => {
                document.querySelectorAll('.device-card').forEach(d => d.classList.remove('border-primary-500', 'ring-2', 'ring-primary-200', 'bg-primary-50'));
                deviceCard.classList.add('border-primary-500', 'ring-2', 'ring-primary-200', 'bg-primary-50');
                
                const deviceData = JSON.parse((deviceCard as HTMLElement).dataset.device || '{}');
                this.formData.device = deviceData;
                
                const nextBtn = document.getElementById('nextStepBtn');
                if (nextBtn) nextBtn.removeAttribute('disabled');
            });
        });
    }

    private renderStep3(): string {
        return `
            <div class="max-w-4xl mx-auto">
                <h3 class="text-2xl font-bold text-gray-900 mb-6">Choose Your Data Plan</h3>
                <p class="text-gray-600 mb-8">Select the perfect plan that fits your needs and budget</p>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${this.plans.map(plan => `
                        <div class="plan-card bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                            this.formData.plan?.name === plan.name ? 'border-primary-500 ring-2 ring-primary-200 bg-primary-50' : 'border-gray-200'
                        }" data-plan='${JSON.stringify(plan)}'>
                            <div class="p-6">
                                <div class="text-center mb-4">
                                    <div class="w-16 h-16 mx-auto bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mb-3">
                                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                                        </svg>
                                    </div>
                                    <h4 class="text-lg font-semibold text-gray-900">${plan.name}</h4>
                                    <div class="text-3xl font-bold text-primary-600 mt-2">${plan.price}</div>
                                    <div class="text-sm text-gray-500">per month</div>
                                </div>
                                
                                <div class="space-y-3 mb-4">
                                    <div class="flex items-center text-sm text-gray-700">
                                        <svg class="w-4 h-4 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                        </svg>
                                        ${plan.data} Data
                                    </div>
                                    <div class="flex items-center text-sm text-gray-700">
                                        <svg class="w-4 h-4 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                        </svg>
                                        ${plan.hotspot} Hotspot
                                    </div>
                                    <div class="flex items-center text-sm text-gray-700">
                                        <svg class="w-4 h-4 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                        </svg>
                                        ${plan.international}
                                    </div>
                                    <div class="flex items-center text-sm text-gray-700">
                                        <svg class="w-4 h-4 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                        </svg>
                                        ${plan.streaming}
                                    </div>
                                </div>
                                
                                <div class="text-center">
                                    <div class="text-sm text-gray-600 mb-2">${plan.description}</div>
                                    <div class="text-xs text-gray-500">${plan.bonus}</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="mt-8 flex justify-between">
                    <button id="prevStepBtn" class="btn btn-secondary">
                        ← Previous
                    </button>
                    <button id="nextStepBtn" class="btn btn-primary" ${!this.formData.plan ? 'disabled' : ''}>
                        Next: Review & Complete →
                    </button>
                </div>
            </div>
        `;
    }

    private renderStep4(): string {
        return `
            <div class="max-w-4xl mx-auto">
                <h3 class="text-2xl font-bold text-gray-900 mb-6">Review & Complete Upgrade</h3>
                <p class="text-gray-600 mb-8">Please review your selections before completing the upgrade</p>
                
                <div class="bg-white rounded-xl shadow-lg p-8 mb-8">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <!-- Customer Information -->
                        <div>
                            <h4 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                <svg class="w-5 h-5 text-primary-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                </svg>
                                Customer Information
                            </h4>
                            <div class="space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Phone Number:</span>
                                    <span class="font-medium">${this.formData.customer?.phoneNumber || 'Not provided'}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Email:</span>
                                    <span class="font-medium">${this.formData.customer?.email || 'Not provided'}</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Device Information -->
                        <div>
                            <h4 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                <svg class="w-5 h-5 text-primary-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                                </svg>
                                Device Selection
                            </h4>
                            <div class="space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Device:</span>
                                    <span class="font-medium">${this.formData.device?.name || 'Not selected'}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Storage:</span>
                                    <span class="font-medium">${this.formData.device?.storage || 'N/A'}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Color:</span>
                                    <span class="font-medium">${this.formData.device?.color || 'N/A'}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Price:</span>
                                    <span class="font-bold text-primary-600">${this.formData.device?.price || 'N/A'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Plan Information -->
                    <div class="mt-8 pt-8 border-t border-gray-200">
                        <h4 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <svg class="w-5 h-5 text-primary-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                            </svg>
                            Plan Selection
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Plan Name:</span>
                                    <span class="font-medium">${this.formData.plan?.name || 'Not selected'}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Data:</span>
                                    <span class="font-medium">${this.formData.plan?.data || 'N/A'}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Hotspot:</span>
                                    <span class="font-medium">${this.formData.plan?.hotspot || 'N/A'}</span>
                                </div>
                            </div>
                            <div class="space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">International:</span>
                                    <span class="font-medium">${this.formData.plan?.international || 'N/A'}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Streaming:</span>
                                    <span class="font-medium">${this.formData.plan?.streaming || 'N/A'}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Monthly Cost:</span>
                                    <span class="font-bold text-primary-600">${this.formData.plan?.price || 'N/A'}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-4 p-4 bg-primary-50 rounded-lg">
                            <div class="text-sm text-primary-800">
                                <strong>Bonus:</strong> ${this.formData.plan?.bonus || 'No bonus available'}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="flex justify-between">
                    <button id="prevStepBtn" class="btn btn-secondary">
                        ← Previous
                    </button>
                    <button id="completeUpgradeBtn" class="btn btn-success btn-large">
                        Complete Upgrade
                    </button>
                </div>
            </div>
        `;
    }

    private goToStep(step: number): void {
        this.currentStep = step;
        const stepContent = document.getElementById('stepContent');
        if (stepContent) {
            switch (step) {
                case 1:
                    stepContent.innerHTML = this.renderStep1();
                    break;
                case 2:
                    this.renderDeviceSelection();
                    break;
                case 3:
                    stepContent.innerHTML = this.renderStep3();
                    break;
                case 4:
                    stepContent.innerHTML = this.renderStep4();
                    break;
            }
        }
        this.attachEventListeners();
    }

    private attachEventListeners(): void {
        document.getElementById('backBtn')?.addEventListener('click', () => {
            this.options.onBack();
        });

        if (this.currentStep === 1) {
            document.getElementById('customerVerificationForm')?.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleCustomerVerification();
            });
        }

        if (this.currentStep === 2) {
            document.getElementById('prevStepBtn')?.addEventListener('click', () => this.goToStep(1));
            document.getElementById('nextStepBtn')?.addEventListener('click', () => this.goToStep(3));
            
            // Device selection
            document.querySelectorAll('.device-card').forEach(deviceCard => {
                deviceCard.addEventListener('click', () => {
                    document.querySelectorAll('.device-card').forEach(d => d.classList.remove('border-primary-500', 'ring-2', 'ring-primary-200', 'bg-primary-50'));
                    deviceCard.classList.add('border-primary-500', 'ring-2', 'ring-primary-200', 'bg-primary-50');
                    
                    const deviceData = JSON.parse((deviceCard as HTMLElement).dataset.device || '{}');
                    this.formData.device = deviceData;
                    
                    document.getElementById('nextStepBtn')?.removeAttribute('disabled');
                });
            });
        }

        if (this.currentStep === 3) {
            document.getElementById('prevStepBtn')?.addEventListener('click', () => this.goToStep(2));
            document.getElementById('nextStepBtn')?.addEventListener('click', () => this.goToStep(4));
            
            // Plan selection
            document.querySelectorAll('.plan-card').forEach(plan => {
                plan.addEventListener('click', () => {
                    document.querySelectorAll('.plan-card').forEach(p => p.classList.remove('border-primary-500', 'ring-2', 'ring-primary-200', 'bg-primary-50'));
                    plan.classList.add('border-primary-500', 'ring-2', 'ring-primary-200', 'bg-primary-50');
                    
                    const planData = JSON.parse((plan as HTMLElement).dataset.plan || '{}');
                    this.formData.plan = planData;
                    
                    document.getElementById('nextStepBtn')?.removeAttribute('disabled');
                });
            });
        }

        if (this.currentStep === 4) {
            document.getElementById('prevStepBtn')?.addEventListener('click', () => this.goToStep(3));
            document.getElementById('completeUpgradeBtn')?.addEventListener('click', () => {
                this.handleUpgradeCompletion();
            });
        }
    }

    private handleCustomerVerification(): void {
        const phoneNumber = (document.getElementById('phoneNumber') as HTMLInputElement)?.value;
        const email = (document.getElementById('email') as HTMLInputElement)?.value;
        
        if (phoneNumber && email) {
            this.formData.customer = { phoneNumber, email };
            this.goToStep(2);
        }
    }

    private async handleUpgradeCompletion(): Promise<void> {
        try {
            const upgradeData = {
                customer: {
                    email: this.formData.customer?.email,
                    phoneNumber: this.formData.customer?.phoneNumber
                },
                device: {
                    name: this.formData.device?.name,
                    details: this.formData.device?.name,
                    price: this.formData.device?.price
                },
                plan: {
                    name: this.formData.plan?.name,
                    details: this.formData.plan?.name,
                    price: this.formData.plan?.price
                }
            };

            await this.activationService.createUpgrade(upgradeData);
            
            // Show success message
            this.showSuccessMessage();
        } catch (error) {
            console.error('Error completing upgrade:', error);
            this.showErrorMessage();
        }
    }

    private showSuccessMessage(): void {
        const stepContent = document.getElementById('stepContent');
        if (stepContent) {
            stepContent.innerHTML = `
                <div class="card text-center">
                    <div class="mx-auto h-16 w-16 bg-success-100 rounded-full flex items-center justify-center mb-4">
                        <svg class="h-8 w-8 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                        </svg>
                    </div>
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Upgrade Completed!</h2>
                    <p class="text-gray-600 mb-6">The device upgrade has been successfully processed.</p>
                    <button id="backToDashboard" class="btn btn-primary">Back to Dashboard</button>
                </div>
            `;
            
            document.getElementById('backToDashboard')?.addEventListener('click', () => {
                this.options.onBack();
            });
        }
    }

    private showErrorMessage(): void {
        const stepContent = document.getElementById('stepContent');
        if (stepContent) {
            stepContent.innerHTML = `
                <div class="card text-center">
                    <div class="mx-auto h-16 w-16 bg-danger-100 rounded-full flex items-center justify-center mb-4">
                        <svg class="h-8 w-8 text-danger-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </div>
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Upgrade Failed</h2>
                    <p class="text-gray-600 mb-6">There was an error processing the upgrade. Please try again.</p>
                    <button id="tryAgain" class="btn btn-primary">Try Again</button>
                </div>
            `;
            
            document.getElementById('tryAgain')?.addEventListener('click', () => {
                this.goToStep(1);
            });
        }
    }
}
