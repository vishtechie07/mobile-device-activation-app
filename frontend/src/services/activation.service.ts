export interface ActivationData {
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
}

export interface UpgradeData {
    customer: {
        phoneNumber: string;
        email: string;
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
}

export interface Activation {
    id: string;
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
    status: string;
    createdAt: string;
    employeeId: string;
}

export class ActivationService {
    private baseUrl = 'http://localhost:8080/api';

    async createActivation(activationData: ActivationData): Promise<Activation> {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${this.baseUrl}/activations`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(activationData)
            });

            if (!response.ok) {
                throw new Error(`Failed to create activation: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error creating activation:', error);
            throw error;
        }
    }

    async createUpgrade(upgradeData: UpgradeData): Promise<Activation> {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${this.baseUrl}/activations/upgrade`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    customer: {
                        email: upgradeData.customer.email,
                        phoneNumber: upgradeData.customer.phoneNumber
                    },
                    device: {
                        name: upgradeData.device.name,
                        details: upgradeData.device.details,
                        price: upgradeData.device.price
                    },
                    plan: {
                        name: upgradeData.plan.name,
                        details: upgradeData.plan.details,
                        price: upgradeData.plan.price
                    }
                })
            });

            if (!response.ok) {
                throw new Error(`Failed to create upgrade: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error creating upgrade:', error);
            throw error;
        }
    }

    async confirmActivation(activationId: string): Promise<void> {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${this.baseUrl}/activations/${activationId}/confirm`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error(`Failed to confirm activation: ${response.statusText}`);
            }
        } catch (error) {
            console.error('Error confirming activation:', error);
            throw error;
        }
    }

    async getRecentActivations(): Promise<Activation[]> {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${this.baseUrl}/activations/recent`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch activations: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching activations:', error);
            // Return empty array if backend is not available
            return [];
        }
    }

    async getAllActivations(): Promise<Activation[]> {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${this.baseUrl}/activations`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch activations: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching activations:', error);
            // Return empty array if backend is not available
            return [];
        }
    }
}
