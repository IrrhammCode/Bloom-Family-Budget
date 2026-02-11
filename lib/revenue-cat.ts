import { Platform } from 'react-native';
import Purchases, { CustomerInfo, PurchasesOffering } from 'react-native-purchases';

// TODO: Replace with your actual RevenueCat API keys
const API_KEYS = {
  apple: process.env.EXPO_PUBLIC_RC_APPLE || 'appl_placeholder',
  google: process.env.EXPO_PUBLIC_RC_GOOGLE || 'goog_placeholder',
};

const ENTITLEMENT_ID = 'premium'; // Ensure this matches your RevenueCat Entitlement ID

class RevenueCatManager {
  private static instance: RevenueCatManager;
  private isConfigured = false;

  private constructor() { }

  static getInstance(): RevenueCatManager {
    if (!RevenueCatManager.instance) {
      RevenueCatManager.instance = new RevenueCatManager();
    }
    return RevenueCatManager.instance;
  }

  async configure() {
    if (this.isConfigured) return;

    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      try {
        const apiKey = Platform.OS === 'ios' ? API_KEYS.apple : API_KEYS.google;
        await Purchases.configure({ apiKey });
        this.isConfigured = true;
        console.log('RevenueCat configured successfully');
      } catch (error) {
        console.error('Failed to configure RevenueCat:', error);
      }
    }
  }

  async getOfferings(): Promise<PurchasesOffering | null> {
    try {
      const offerings = await Purchases.getOfferings();
      return offerings.current;
    } catch (error) {
      console.error('Error fetching offerings:', error);
      return null;
    }
  }

  async getCustomerInfo(): Promise<CustomerInfo | null> {
    try {
      return await Purchases.getCustomerInfo();
    } catch (error) {
      console.error('Error getting customer info:', error);
      return null;
    }
  }

  async purchasePackage(pack: any): Promise<boolean> {
    try {
      const { customerInfo } = await Purchases.purchasePackage(pack);
      return this.isEntitled(customerInfo);
    } catch (error: any) {
      if (!error.userCancelled) {
        if (__DEV__) {
          console.warn('[Mock Mode] Purchase failed as expected (Simulator). Fallback active.');
        } else {
          console.error('Error purchasing package:', error);
          console.error('Package object:', JSON.stringify(pack, null, 2));
        }
      }
      return false;
    }
  }

  async restorePurchases(): Promise<boolean> {
    try {
      const customerInfo = await Purchases.restorePurchases();
      return this.isEntitled(customerInfo);
    } catch (error) {
      console.error('Error restoring purchases:', error);
      return false;
    }
  }

  isEntitled(customerInfo: CustomerInfo | null): boolean {
    if (!customerInfo) return false;
    return customerInfo.entitlements.active[ENTITLEMENT_ID] !== undefined;
  }
}

export const RevenueCat = RevenueCatManager.getInstance();
