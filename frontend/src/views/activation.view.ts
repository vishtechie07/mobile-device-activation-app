import { ActivationService, ActivationData } from '../services/activation.service';

interface ActivationViewOptions {
    onBack: () => void;
}

export class ActivationView {
    private container: HTMLElement;
    private options: ActivationViewOptions;
    private currentStep: number = 1;
    private formData: {
        customer: {
            firstName: string;
            lastName: string;
            email: string;
            phoneNumber: string;
            dateOfBirth: string;
        };
        device: {
            name: string;
            details: string;
            price: string;
        };
        plan: {
            name: string;
            details: string;
            price: string;
        };
    } = {
        customer: { firstName: '', lastName: '', email: '', phoneNumber: '', dateOfBirth: '' },
        device: { name: '', details: '', price: '' },
        plan: { name: '', details: '', price: '' }
    };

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

    constructor(container: HTMLElement, options: ActivationViewOptions) {
        this.container = container;
        this.options = options;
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
                                <button id="backBtn" class="btn btn-secondary">
                                    ← Back to Dashboard
                                </button>
                                <h1 class="text-3xl font-bold text-gray-900">
                                    New Phone Activation
                                </h1>
                            </div>
                        </div>
                    </div>
                </header>

                <!-- Progress Steps -->
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div class="mb-8">
                        <div class="flex items-center justify-center space-x-4">
                            <div class="flex items-center ${this.currentStep >= 1 ? 'text-primary-600' : 'text-gray-400'}">
                                <div class="rounded-full h-8 w-8 flex items-center justify-center border-2 ${this.currentStep >= 1 ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300'}">
                                    1
                                </div>
                                <span class="ml-2 font-medium">Customer Info</span>
                            </div>
                            <div class="flex-1 h-0.5 bg-gray-300"></div>
                            <div class="flex items-center ${this.currentStep >= 2 ? 'text-primary-600' : 'text-gray-400'}">
                                <div class="rounded-full h-8 w-8 flex items-center justify-center border-2 ${this.currentStep >= 2 ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300'}">
                                    2
                                </div>
                                <span class="ml-2 font-medium">Device Selection</span>
                            </div>
                            <div class="flex-1 h-0.5 bg-gray-300"></div>
                            <div class="flex items-center ${this.currentStep >= 3 ? 'text-primary-600' : 'text-gray-400'}">
                                <div class="rounded-full h-8 w-8 flex items-center justify-center border-2 ${this.currentStep >= 3 ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300'}">
                                    3
                                </div>
                                <span class="ml-2 font-medium">Plan Selection</span>
                            </div>
                            <div class="flex-1 h-0.5 bg-gray-300"></div>
                            <div class="flex items-center ${this.currentStep >= 4 ? 'text-primary-600' : 'text-gray-400'}">
                                <div class="rounded-full h-8 w-8 flex items-center justify-center border-2 ${this.currentStep >= 4 ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300'}">
                                    4
                                </div>
                                <span class="ml-2 font-medium">Review & Complete</span>
                            </div>
                        </div>
                    </div>

                    <!-- Step Content -->
                    <div class="card max-w-2xl mx-auto">
                        ${this.renderStepContent()}
                    </div>
                </div>
            </div>
        `;

        this.attachEventListeners();
    }

    private renderStepContent(): string {
        switch (this.currentStep) {
            case 1:
                return this.renderCustomerInfoStep();
            case 2:
                return this.renderDeviceSelectionStep();
            case 3:
                return this.renderPlanSelectionStep();
            case 4:
                return this.renderReviewStep();
            default:
                return this.renderCustomerInfoStep();
        }
    }

    private renderCustomerInfoStep(): string {
        return `
            <h2 class="text-xl font-semibold mb-6">Customer Information</h2>
            <form id="customerForm" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                        <input type="text" id="firstName" class="form-input" value="${this.formData.customer.firstName}" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                        <input type="text" id="lastName" class="form-input" value="${this.formData.customer.lastName}" required>
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" id="email" class="form-input" value="${this.formData.customer.email}" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" id="phoneNumber" class="form-input" value="${this.formData.customer.phoneNumber}" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input type="date" id="dateOfBirth" class="form-input" value="${this.formData.customer.dateOfBirth}" required>
                </div>
                <div class="pt-4">
                    <div class="flex justify-end">
                        <button type="submit" class="btn btn-primary">
                            Next: Device Selection →
                        </button>
                    </div>
                </div>
            </form>
        `;
    }

    private renderDeviceSelectionStep(): string {
        return `
            <h2 class="text-xl font-semibold mb-6">Choose Your New Device</h2>
            <p class="text-gray-600 mb-6">Select from our premium selection of the latest smartphones</p>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${this.devices.map(device => `
                    <div class="device-card bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                        this.formData.device?.name === device.name ? 'border-primary-500 ring-2 ring-primary-200 bg-primary-50' : 'border-gray-200'
                    }" data-device='${JSON.stringify(device)}'>
                        <div class="p-4">
                            <div class="flex justify-center mb-4">
                                <img src="${device.image}" alt="${device.name}" class="w-24 h-24 object-cover rounded-lg bg-gray-100">
                            </div>
                            <h3 class="font-bold text-lg text-gray-900 mb-2">${device.name}</h3>
                            <p class="text-sm text-gray-600 mb-2">${device.storage}, ${device.color}</p>
                            <p class="text-xs text-gray-500 mb-3">${device.features}</p>
                            <div class="flex justify-between items-center">
                                <div class="text-right">
                                    <p class="text-lg font-bold text-primary-600">${device.price}</p>
                                    <p class="text-sm text-gray-500">or ${device.monthlyPrice}/month</p>
                                </div>
                                ${this.formData.device?.name === device.name ? `
                                    <div class="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                                        <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                        </svg>
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="mt-8 flex justify-between">
                <button type="button" id="prevStepBtn" class="btn btn-secondary">
                    ← Previous
                </button>
                <button type="button" id="nextStepBtn" class="btn btn-primary" ${!this.formData.device?.name ? 'disabled' : ''}>
                    Next: Plan Selection →
                </button>
            </div>
        `;
    }

    private renderPlanSelectionStep(): string {
        return `
            <h2 class="text-xl font-semibold mb-6">Choose Your Plan</h2>
            <p class="text-gray-600 mb-6">Select the perfect plan that fits your needs and budget</p>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${this.plans.map(plan => `
                    <div class="plan-card bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                        this.formData.plan?.name === plan.name ? 'border-primary-500 ring-2 ring-primary-200 bg-primary-50' : 'border-gray-200'
                    }" data-plan='${JSON.stringify(plan)}'>
                        <div class="p-6">
                            <div class="text-center mb-4">
                                <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                                    </svg>
                                </div>
                                <h3 class="font-bold text-xl text-gray-900 mb-2">${plan.name}</h3>
                                <p class="text-3xl font-bold text-primary-600 mb-2">${plan.price}</p>
                            </div>
                            <div class="space-y-3 mb-4">
                                <div class="flex items-center text-sm">
                                    <svg class="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                    </svg>
                                    <span class="text-gray-700"><strong>${plan.data}</strong> Data</span>
                                </div>
                                <div class="flex items-center text-sm">
                                    <svg class="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                    </svg>
                                    <span class="text-gray-700"><strong>${plan.hotspot}</strong> Hotspot</span>
                                </div>
                                <div class="flex items-center text-sm">
                                    <svg class="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                    </svg>
                                    <span class="text-gray-700"><strong>${plan.international}</strong></span>
                                </div>
                                <div class="flex items-center text-sm">
                                    <svg class="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                    </svg>
                                    <span class="text-gray-700"><strong>${plan.streaming}</strong></span>
                                </div>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">${plan.description}</p>
                            <div class="bg-primary-50 rounded-lg p-3">
                                <p class="text-xs text-primary-700 font-medium">🎁 ${plan.bonus}</p>
                            </div>
                            ${this.formData.plan?.name === plan.name ? `
                                <div class="absolute top-4 right-4 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                                    <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                    </svg>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="mt-8 flex justify-between">
                <button type="button" id="prevStepBtn" class="btn btn-secondary">
                    ← Previous
                </button>
                <button type="button" id="nextStepBtn" class="btn btn-primary" ${!this.formData.plan?.name ? 'disabled' : ''}>
                    Next: Review →
                </button>
            </div>
        `;
    }

    private renderReviewStep(): string {
        return `
            <h2 class="text-xl font-semibold mb-6">Review & Complete</h2>
            <div class="space-y-4">
                <div class="bg-gray-50 rounded-lg p-4">
                    <h3 class="font-medium mb-2">Customer Information</h3>
                    <p class="text-sm text-gray-600">${this.formData.customer.firstName} ${this.formData.customer.lastName}</p>
                    <p class="text-sm text-gray-600">${this.formData.customer.email}</p>
                    <p class="text-sm text-gray-600">${this.formData.customer.phoneNumber}</p>
                </div>
                <div class="bg-gray-50 rounded-lg p-4">
                    <h3 class="font-medium mb-2">Selected Device</h3>
                    <p class="text-sm text-gray-600">${this.formData.device.name} - ${this.formData.device.details}</p>
                    <p class="text-sm text-gray-600">${this.formData.device.price}</p>
                </div>
                <div class="bg-gray-50 rounded-lg p-4">
                    <h3 class="font-medium mb-2">Selected Plan</h3>
                    <p class="text-sm text-gray-600">${this.formData.plan.name}</p>
                    <p class="text-sm text-gray-600">${this.formData.plan.price}</p>
                </div>
                <div class="pt-4 flex space-x-3">
                    <button type="button" id="prevStepBtn" class="btn btn-secondary flex-1">
                        Previous
                    </button>
                    <button type="button" id="completeBtn" class="btn btn-success flex-1">
                        Complete Activation
                    </button>
                </div>
            </div>
        `;
    }

    private attachEventListeners(): void {
        document.getElementById('backBtn')?.addEventListener('click', () => {
            this.options.onBack();
        });

        document.getElementById('customerForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.captureCustomerData();
            this.nextStep();
        });

        document.getElementById('prevStepBtn')?.addEventListener('click', () => {
            this.previousStep();
        });

        document.getElementById('nextStepBtn')?.addEventListener('click', () => {
            this.nextStep();
        });

        document.getElementById('completeBtn')?.addEventListener('click', () => {
            this.completeActivation();
        });

        // Wire up device and plan selection
        this.addDeviceSelectionListeners();
        this.addPlanSelectionListeners();
    }

    private addDeviceSelectionListeners(): void {
        const deviceCards = document.querySelectorAll('[data-device]');
        deviceCards.forEach(card => {
            card.addEventListener('click', () => {
                const device = JSON.parse(card.getAttribute('data-device') || '');
                
                this.formData.device = { name: device.name, details: device.description, price: device.price };
                this.render();
            });
        });
    }

    private addPlanSelectionListeners(): void {
        const planCards = document.querySelectorAll('[data-plan]');
        planCards.forEach(card => {
            card.addEventListener('click', () => {
                const plan = JSON.parse(card.getAttribute('data-plan') || '');
                
                this.formData.plan = { name: plan.name, details: plan.description, price: plan.price };
                this.render();
            });
        });
    }

    private captureCustomerData(): void {
        const firstName = (document.getElementById('firstName') as HTMLInputElement)?.value || '';
        const lastName = (document.getElementById('lastName') as HTMLInputElement)?.value || '';
        const email = (document.getElementById('email') as HTMLInputElement)?.value || '';
        const phoneNumber = (document.getElementById('phoneNumber') as HTMLInputElement)?.value || '';
        const dateOfBirth = (document.getElementById('dateOfBirth') as HTMLInputElement)?.value || '';
        
        this.formData.customer = { firstName, lastName, email, phoneNumber, dateOfBirth };
    }

    private nextStep(): void {
        if (this.currentStep < 4) {
            this.currentStep++;
            this.render();
        }
    }

    private previousStep(): void {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.render();
        }
    }

    private completeActivation(): void {
        const activationService = new ActivationService();
        
        // Show loading state
        const completeBtn = document.getElementById('completeBtn') as HTMLButtonElement;
        const originalText = completeBtn.textContent;
        completeBtn.textContent = 'Processing...';
        completeBtn.disabled = true;

        // Create activation data
        const activationData: ActivationData = {
            customer: this.formData.customer,
            device: this.formData.device,
            plan: this.formData.plan
        };

        // Send to backend
        activationService.createActivation(activationData)
            .then(() => {
                // Show success message
                this.showSuccessMessage();
                
                // Redirect to dashboard after a short delay
                setTimeout(() => {
                    this.options.onBack();
                }, 2000);
            })
            .catch((error) => {
                console.error('Failed to create activation:', error);
                
                // Show error message
                this.showErrorMessage('Failed to complete activation. Please try again.');
                
                // Reset button
                completeBtn.textContent = originalText;
                completeBtn.disabled = false;
            });
    }

    private showSuccessMessage(): void {
        const successDiv = document.createElement('div');
        successDiv.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        successDiv.innerHTML = `
            <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
                <div class="mx-auto h-12 w-12 bg-success-100 rounded-full flex items-center justify-center mb-4">
                    <svg class="h-6 w-6 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                </div>
                <h3 class="text-lg font-medium text-gray-900 mb-2">Activation Successful!</h3>
                <p class="text-sm text-gray-600 mb-4">Your activation has been completed successfully.</p>
                <button id="successOkBtn" class="btn btn-primary w-full">OK</button>
            </div>
        `;
        
        document.body.appendChild(successDiv);
        
        // Handle OK button click
        document.getElementById('successOkBtn')?.addEventListener('click', () => {
            document.body.removeChild(successDiv);
        });
    }

    private showErrorMessage(message: string): void {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        errorDiv.innerHTML = `
            <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
                <div class="mx-auto h-12 w-12 bg-danger-100 rounded-full flex items-center justify-center mb-4">
                    <svg class="h-6 w-6 text-danger-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </div>
                <h3 class="text-lg font-medium text-gray-900 mb-2">Activation Failed</h3>
                <p class="text-sm text-gray-600 mb-4">${message}</p>
                <button id="errorOkBtn" class="btn btn-primary w-full">OK</button>
            </div>
        `;
        
        document.body.appendChild(errorDiv);
        
        // Handle OK button click
        document.getElementById('errorOkBtn')?.addEventListener('click', () => {
            document.body.removeChild(errorDiv);
        });
    }
}
