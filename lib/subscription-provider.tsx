import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { PurchasesOffering, PurchasesPackage } from 'react-native-purchases';
import { RevenueCat } from './revenue-cat';

interface SubscriptionContextType {
    isPremium: boolean;
    customerInfo: any | null; // using any to avoid type complexity for now, or import CustomerInfo
    offerings: PurchasesOffering | null;
    isLoading: boolean;
    purchasePackage: (pack: PurchasesPackage) => Promise<boolean>;
    restorePurchases: () => Promise<boolean>;
    resetSubscription: () => Promise<boolean>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
    const [isPremium, setIsPremium] = useState(false); // Default to false
    const [customerInfo, setCustomerInfo] = useState<any | null>(null);
    const [offerings, setOfferings] = useState<PurchasesOffering | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const init = async () => {
            try {
                await RevenueCat.configure();

                // Fetch info with individual error handling to ensure we reach the mock logic
                const customerInfo = await RevenueCat.getCustomerInfo().catch(e => {
                    console.warn("Failed to get customer info:", e);
                    return null;
                });

                let currentOfferings = null;
                try {
                    currentOfferings = await RevenueCat.getOfferings();
                } catch (e) {
                    console.warn("Failed to get offerings (Normal in Simulator):", e);
                }

                if (customerInfo) {
                    setCustomerInfo(customerInfo);
                    setIsPremium(RevenueCat.isEntitled(customerInfo));
                }

                // FORCE MOCK DATA IN DEV for USD Demo
                if (__DEV__) {
                    console.log("DEV MODE: Forcing USD Mock Offerings");
                    setOfferings({
                        identifier: 'default',
                        serverDescription: 'Default Offering',
                        metadata: {},
                        availablePackages: [
                            {
                                identifier: 'monthly',
                                packageType: 'MONTHLY',
                                product: {
                                    identifier: 'bloom.budget.monthly',
                                    priceString: '$9.99',
                                    title: 'Bloom Monthly',
                                    description: 'Full Access',
                                    price: 9.99,
                                    currencyCode: 'USD'
                                }
                            } as any,
                            {
                                identifier: 'Annual',
                                packageType: 'ANNUAL',
                                product: {
                                    identifier: 'bloom.budget.yearly',
                                    priceString: '$69.99',
                                    title: 'Bloom Yearly',
                                    description: 'Best Value',
                                    price: 69.99,
                                    currencyCode: 'USD'
                                }
                            } as any,
                            {
                                identifier: 'Lifetime',
                                packageType: 'LIFETIME',
                                product: {
                                    identifier: 'bloom.budget.lifetime',
                                    priceString: '$199.99',
                                    title: 'Bloom Lifetime',
                                    description: 'One Time Payment',
                                    price: 199.99,
                                    currencyCode: 'USD'
                                }
                            } as any
                        ],
                        lifetime: null,
                        annual: null,
                        sixMonth: null,
                        threeMonth: null,
                        twoMonth: null,
                        monthly: null,
                        weekly: null,
                    });
                } else if (currentOfferings && currentOfferings.availablePackages.length > 0) {
                    setOfferings(currentOfferings);
                }
            } catch (error) {
                console.error("Subscription init error:", error);
            } finally {
                setIsLoading(false);
            }
        };

        init();
    }, []);

    const purchasePackage = async (pack: PurchasesPackage) => {
        setIsLoading(true);
        let success = await RevenueCat.purchasePackage(pack);

        // Refresh info
        const info = await RevenueCat.getCustomerInfo().catch(() => null);
        if (info) setCustomerInfo(info);

        setIsPremium(success);
        setIsLoading(false);
        return success;
    };

    const restorePurchases = async () => {
        setIsLoading(true);
        const success = await RevenueCat.restorePurchases();

        // Refresh info
        const info = await RevenueCat.getCustomerInfo().catch(() => null);
        if (info) setCustomerInfo(info);

        setIsPremium(success);
        setIsLoading(false);
        return success;
    };

    const resetSubscription = async () => {
        setIsPremium(false);
        return true;
    };

    return (
        <SubscriptionContext.Provider
            value={{
                isPremium,
                customerInfo,
                offerings,
                isLoading,
                purchasePackage,
                restorePurchases,
                resetSubscription,
            }}
        >
            {children}
        </SubscriptionContext.Provider>
    );
}

export function useSubscription() {
    const context = useContext(SubscriptionContext);
    if (context === undefined) {
        throw new Error('useSubscription must be used within a SubscriptionProvider');
    }
    return context;
}
