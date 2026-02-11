import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ============================================
// TYPES
// ============================================

export type BillCategory = 'utilities' | 'insurance' | 'subscriptions' | 'loans' | 'rent' | 'transport' | 'housing' | 'other';

export interface RecurringBill {
    id: string;
    name: string;
    amount: number;
    dueDay: number;           // Day of month (1-31)
    category: BillCategory;
    provider?: string;
    isAutoPay: boolean;
    isPaid: boolean;          // For current month
    lastPaidDate?: string;
}

export interface BudgetCategory {
    id: string;
    name: string;
    budgeted: number;
    spent: number;
    icon: string;
    color: string;
}

export interface FinancialProfile {
    monthlyIncome: number;
    budgetCategories: {
        bills: number;
        groceries: number;
        transport: number;
        subscriptions: number;
        savings: number;
        investments: number;
        discretionary: number;
    };
    recurringBills: RecurringBill[];
    hasCompletedFinancialSetup: boolean;
}

export interface FinancialState {
    profile: FinancialProfile;
    isLoading: boolean;
    setupStep: number;
}

// ============================================
// INITIAL STATE
// ============================================

export interface Transaction {
    id: string;
    amount: number;
    category: 'bill' | 'food' | 'reno' | 'daily' | 'income' | 'investing' | 'other';
    description: string;
    date: string;
}

export interface GeneratedPlan {
    id: string;
    category: 'food' | 'reno' | 'daily' | 'bills' | 'investing';
    title: string;
    summary: string;
    createdAt: string;
    data: any;
    isExecuted?: boolean;
    executedAt?: string;
    isSaved?: boolean;
}

export interface FinancialProfile {
    monthlyIncome: number;
    walletBalance: number;
    transactions: Transaction[];
    budgetCategories: {
        bills: number;
        groceries: number;
        transport: number;
        subscriptions: number;
        savings: number;
        investments: number;
        discretionary: number;
    };
    recurringBills: RecurringBill[];
    dailySpendingLimit: number;
    generatedPlans: GeneratedPlan[];
    hasCompletedFinancialSetup: boolean;
}

// ============================================
// INITIAL STATE
// ============================================

const defaultFinancialProfile: FinancialProfile = {
    monthlyIncome: 0,
    walletBalance: 0,
    transactions: [],
    budgetCategories: {
        bills: 0,
        groceries: 0,
        transport: 0,
        subscriptions: 0,
        savings: 0,
        investments: 0,
        discretionary: 0,
    },
    recurringBills: [],
    dailySpendingLimit: 50,
    generatedPlans: [],
    hasCompletedFinancialSetup: false,
};

const initialState: FinancialState = {
    profile: defaultFinancialProfile,
    isLoading: true,
    setupStep: 0,
};

// ============================================
// ACTIONS
// ============================================

type FinancialAction =
    | { type: "SET_INCOME"; payload: number }
    | { type: "SET_BUDGET_CATEGORY"; payload: { key: keyof FinancialProfile['budgetCategories']; value: number } }
    | { type: "SET_ALL_BUDGETS"; payload: FinancialProfile['budgetCategories'] }
    | { type: "ADD_BILL"; payload: RecurringBill }
    | { type: "UPDATE_BILL"; payload: RecurringBill }
    | { type: "REMOVE_BILL"; payload: string }
    | { type: "MARK_BILL_PAID"; payload: { billId: string; paid: boolean } }
    | { type: "DEDUCT_FUNDS"; payload: { amount: number; category: Transaction['category']; description: string } }
    | { type: "ADD_FUNDS"; payload: { amount: number; source: string } }
    | { type: "SET_DAILY_LIMIT"; payload: number }
    | { type: "ADD_PLAN"; payload: GeneratedPlan }
    | { type: "REMOVE_PLAN"; payload: string }
    | { type: "SET_SETUP_STEP"; payload: number }
    | { type: "COMPLETE_FINANCIAL_SETUP" }
    | { type: "LOAD_STATE"; payload: Partial<FinancialState> }
    | { type: "SET_LOADING"; payload: boolean }
    | { type: "RESET_FINANCIAL" }
    | { type: "EXECUTE_PLAN"; payload: { planId: string; amount: number } };

// ============================================
// REDUCER
// ============================================

function financialReducer(state: FinancialState, action: FinancialAction): FinancialState {
    switch (action.type) {
        case "SET_INCOME":
            return {
                ...state,
                profile: { ...state.profile, monthlyIncome: action.payload }
            };
        case "SET_BUDGET_CATEGORY":
            return {
                ...state,
                profile: {
                    ...state.profile,
                    budgetCategories: {
                        ...state.profile.budgetCategories,
                        [action.payload.key]: action.payload.value,
                    },
                },
            };
        case "SET_ALL_BUDGETS":
            return {
                ...state,
                profile: { ...state.profile, budgetCategories: action.payload },
            };
        case "SET_DAILY_LIMIT":
            return {
                ...state,
                profile: { ...state.profile, dailySpendingLimit: action.payload },
            };
        case "ADD_PLAN":
            return {
                ...state,
                profile: {
                    ...state.profile,
                    generatedPlans: [action.payload, ...state.profile.generatedPlans],
                },
            };
        case "REMOVE_PLAN":
            return {
                ...state,
                profile: {
                    ...state.profile,
                    generatedPlans: state.profile.generatedPlans.filter(p => p.id !== action.payload),
                },
            };
        case "ADD_BILL":
            return {
                ...state,
                profile: {
                    ...state.profile,
                    recurringBills: [...state.profile.recurringBills, action.payload],
                },
            };
        case "UPDATE_BILL":
            return {
                ...state,
                profile: {
                    ...state.profile,
                    recurringBills: state.profile.recurringBills.map(bill =>
                        bill.id === action.payload.id ? action.payload : bill
                    ),
                },
            };
        case "REMOVE_BILL":
            return {
                ...state,
                profile: {
                    ...state.profile,
                    recurringBills: state.profile.recurringBills.filter(bill => bill.id !== action.payload),
                },
            };
        case "MARK_BILL_PAID":
            return {
                ...state,
                profile: {
                    ...state.profile,
                    recurringBills: state.profile.recurringBills.map(bill =>
                        bill.id === action.payload.billId
                            ? { ...bill, isPaid: action.payload.paid, lastPaidDate: action.payload.paid ? new Date().toISOString() : undefined }
                            : bill
                    ),
                },
            };
        case "DEDUCT_FUNDS":
            const newTransaction: Transaction = {
                id: `txn_${Date.now()}`,
                amount: action.payload.amount,
                category: action.payload.category,
                description: action.payload.description,
                date: new Date().toISOString(),
            };
            return {
                ...state,
                profile: {
                    ...state.profile,
                    walletBalance: state.profile.walletBalance - action.payload.amount,
                    transactions: [newTransaction, ...state.profile.transactions],
                },
            };
        case "ADD_FUNDS": // Simple add funds logic
            const incomeTxn: Transaction = {
                id: `txn_${Date.now()}`,
                amount: action.payload.amount,
                category: 'income',
                description: action.payload.source,
                date: new Date().toISOString(),
            };
            return {
                ...state,
                profile: {
                    ...state.profile,
                    walletBalance: state.profile.walletBalance + action.payload.amount,
                    transactions: [incomeTxn, ...state.profile.transactions],
                },
            };
        case "SET_SETUP_STEP":
            return { ...state, setupStep: action.payload };
        case "COMPLETE_FINANCIAL_SETUP":
            // Auto-deposit income into wallet for the first time
            const initialIncomeTxn: Transaction = {
                id: `txn_init_${Date.now()}`,
                amount: state.profile.monthlyIncome,
                category: 'income',
                description: 'Initial Monthly Budget',
                date: new Date().toISOString(),
            };
            return {
                ...state,
                profile: {
                    ...state.profile,
                    walletBalance: state.profile.monthlyIncome, // Set initial balance
                    transactions: [initialIncomeTxn, ...state.profile.transactions],
                    hasCompletedFinancialSetup: true
                },
                setupStep: 0,
            };
        case "LOAD_STATE":
            return { ...state, ...action.payload, isLoading: false };
        case "SET_LOADING":
            return { ...state, isLoading: action.payload };
        case "RESET_FINANCIAL":
            return { ...initialState, isLoading: false };
        case "EXECUTE_PLAN":
            // 1. Find the plan
            const planIndex = state.profile.generatedPlans.findIndex(p => p.id === action.payload.planId);
            if (planIndex === -1) return state; // Plan not found

            const plan = state.profile.generatedPlans[planIndex];
            if (plan.isExecuted) return state; // Already executed

            // 2. Create transaction
            const execTransaction: Transaction = {
                id: `txn_exec_${Date.now()}`,
                amount: action.payload.amount,
                category: plan.category === 'bills' ? 'bill' : plan.category, // Map 'bills' category
                description: `Executed Plan: ${plan.title}`,
                date: new Date().toISOString(),
            };

            // 3. Update state
            const updatedPlans = [...state.profile.generatedPlans];
            updatedPlans[planIndex] = {
                ...plan,
                isExecuted: true,
                executedAt: new Date().toISOString(),
            };

            return {
                ...state,
                profile: {
                    ...state.profile,
                    walletBalance: state.profile.walletBalance - action.payload.amount,
                    transactions: [execTransaction, ...state.profile.transactions],
                    generatedPlans: updatedPlans,
                },
            };
        default:
            return state;
    }
}

// ============================================
// CONTEXT
// ============================================

interface FinancialContextType {
    state: FinancialState;
    dispatch: React.Dispatch<FinancialAction>;
    // Helpers
    setIncome: (income: number) => void;
    setBudgetCategory: (key: keyof FinancialProfile['budgetCategories'], value: number) => void;
    setAllBudgets: (budgets: FinancialProfile['budgetCategories']) => void;
    addBill: (bill: Omit<RecurringBill, 'id' | 'isPaid'>) => void;
    updateBill: (bill: RecurringBill) => void;
    removeBill: (billId: string) => void;
    markBillPaid: (billId: string, paid: boolean) => void;
    setSetupStep: (step: number) => void;
    completeFinancialSetup: () => void;
    resetFinancial: () => void;
    // Wallet Actions
    deductFunds: (amount: number, category: Transaction['category'], description: string) => void;
    addFunds: (amount: number, source: string) => void;
    // Computed
    getTotalBudgeted: () => number;
    getRemainingBudget: () => number;
    getUpcomingBills: (daysAhead?: number) => RecurringBill[];
    getTotalBillsAmount: () => number;
    getBudgetUsagePercent: () => number;
    setDailyLimit: (limit: number) => void;
    addPlan: (plan: Omit<GeneratedPlan, 'id' | 'createdAt'>) => void;
    removePlan: (planId: string) => void;
    executePlan: (planId: string, amount: number) => void;
    getTotalSavings: () => number;
    getSavingsHistory: () => { id: string; date: string; title: string; category: string; amount: number }[];
}

const FinancialContext = createContext<FinancialContextType | undefined>(undefined);

const STORAGE_KEY = "savvy_mum_financial_v1";

// ============================================
// PROVIDER
// ============================================

export function FinancialProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(financialReducer, initialState);

    // Load state on mount
    useEffect(() => {
        loadState();
    }, []);

    // Save state when profile changes
    useEffect(() => {
        if (!state.isLoading) {
            saveState();
        }
    }, [state.profile]);

    const loadState = async () => {
        try {
            const saved = await AsyncStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                // Merge with defaults to ensure new fields (like walletBalance) exist
                // even if loading an old state from storage.
                const mergedProfile = {
                    ...defaultFinancialProfile,
                    ...parsed.profile,
                    // Ensure nested objects are merged correctly if needed
                    budgetCategories: {
                        ...defaultFinancialProfile.budgetCategories,
                        ...(parsed.profile.budgetCategories || {})
                    },
                    // FIX: Filter out old mock data AND deduplicate by ID
                    recurringBills: Array.from(new Map(
                        (parsed.profile.recurringBills || [])
                            .filter((b: any) =>
                                !(b.name === "Rent/Mortgage" && b.amount === 25) &&
                                !(b.name === "Phone" && b.amount === 50)
                            )
                            .map((b: any) => [b.id, b])
                    ).values())
                };
                dispatch({ type: "LOAD_STATE", payload: { profile: mergedProfile } });
            } else {
                dispatch({ type: "SET_LOADING", payload: false });
            }
        } catch (error) {
            console.error("Failed to load financial state:", error);
            dispatch({ type: "SET_LOADING", payload: false });
        }
    };

    const saveState = async () => {
        try {
            const toSave = { profile: state.profile };
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
        } catch (error) {
            console.error("Failed to save financial state:", error);
        }
    };

    // Helper functions
    const setIncome = (income: number) => dispatch({ type: "SET_INCOME", payload: income });

    const setBudgetCategory = (key: keyof FinancialProfile['budgetCategories'], value: number) =>
        dispatch({ type: "SET_BUDGET_CATEGORY", payload: { key, value } });

    const setAllBudgets = (budgets: FinancialProfile['budgetCategories']) =>
        dispatch({ type: "SET_ALL_BUDGETS", payload: budgets });

    const addBill = (bill: Omit<RecurringBill, 'id' | 'isPaid'>) =>
        dispatch({ type: "ADD_BILL", payload: { ...bill, id: `bill_${Date.now()}`, isPaid: false } });

    const updateBill = (bill: RecurringBill) => dispatch({ type: "UPDATE_BILL", payload: bill });

    const removeBill = (billId: string) => dispatch({ type: "REMOVE_BILL", payload: billId });

    const markBillPaid = (billId: string, paid: boolean) =>
        dispatch({ type: "MARK_BILL_PAID", payload: { billId, paid } });

    const setSetupStep = (step: number) => dispatch({ type: "SET_SETUP_STEP", payload: step });

    const completeFinancialSetup = () => dispatch({ type: "COMPLETE_FINANCIAL_SETUP" });

    const resetFinancial = async () => {
        await AsyncStorage.removeItem(STORAGE_KEY);
        dispatch({ type: "RESET_FINANCIAL" });
    };

    const deductFunds = (amount: number, category: Transaction['category'], description: string) =>
        dispatch({ type: "DEDUCT_FUNDS", payload: { amount, category, description } });

    const addFunds = (amount: number, source: string) =>
        dispatch({ type: "ADD_FUNDS", payload: { amount, source } });

    const setDailyLimit = (limit: number) =>
        dispatch({ type: "SET_DAILY_LIMIT", payload: limit });

    const addPlan = (plan: Omit<GeneratedPlan, 'id' | 'createdAt'>) =>
        dispatch({
            type: "ADD_PLAN",
            payload: {
                ...plan,
                id: `plan_${Date.now()}`,
                createdAt: new Date().toISOString(),
            },
        });

    const removePlan = (planId: string) =>
        dispatch({ type: "REMOVE_PLAN", payload: planId });

    // Computed values
    const getTotalBudgeted = () => {
        const cats = state.profile.budgetCategories;
        return cats.bills + cats.groceries + cats.transport + cats.subscriptions +
            cats.savings + cats.investments + cats.discretionary;
    };

    const getRemainingBudget = () => {
        return state.profile.monthlyIncome - getTotalBudgeted();
    };

    const getUpcomingBills = (daysAhead: number = 7) => {
        const today = new Date();
        const currentDay = today.getDate();

        return state.profile.recurringBills
            .filter(bill => {
                if (bill.isPaid) return false;

                // Calculate days until due
                let daysUntilDue = bill.dueDay - currentDay;
                if (daysUntilDue < 0) {
                    // Bill is next month
                    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
                    daysUntilDue = daysInMonth - currentDay + bill.dueDay;
                }

                return daysUntilDue <= daysAhead && daysUntilDue >= 0;
            })
            .sort((a, b) => a.dueDay - b.dueDay);
    };

    const getTotalBillsAmount = () => {
        return state.profile.recurringBills.reduce((sum, bill) => sum + bill.amount, 0);
    };

    const getBudgetUsagePercent = () => {
        const income = state.profile.monthlyIncome;
        if (income === 0) return 0;
        return Math.round((getTotalBudgeted() / income) * 100);
    };

    const getSavingsHistory = () => {
        return state.profile.generatedPlans
            .filter(p => p.isExecuted)
            .map(plan => {
                let amount = 0;
                if (plan.category === 'bills') {
                    amount = plan.data.totalSavings || 0;
                } else if (plan.category === 'reno') {
                    amount = (plan.data.total_original || 0) - (plan.data.total_found || 0);
                } else if (plan.category === 'food') {
                    // Estimated savings: Budget - Actual (if budget was provided)
                    // Legacy fallback: estimatedSavings from data, or $150 default
                    if (plan.data.budget && plan.data.total_estimated_cost) {
                        amount = Math.max(0, plan.data.budget - plan.data.total_estimated_cost);
                    } else {
                        amount = plan.data.estimatedSavings || 150;
                    }
                }

                return {
                    id: plan.id,
                    date: plan.executedAt || plan.createdAt,
                    title: plan.title,
                    category: plan.category,
                    amount: Math.max(0, amount)
                };
            })
            .filter(item => item.amount > 0)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    };

    const getTotalSavings = () => {
        return getSavingsHistory().reduce((sum, item) => sum + item.amount, 0);
    };

    const executePlan = (planId: string, amount: number) => {
        dispatch({ type: "EXECUTE_PLAN", payload: { planId, amount } });
    };

    return (
        <FinancialContext.Provider value={{
            state,
            dispatch,
            setIncome,
            setBudgetCategory,
            setAllBudgets,
            addBill,
            updateBill,
            removeBill,
            markBillPaid,
            setSetupStep,
            completeFinancialSetup,
            resetFinancial,
            getTotalBudgeted,
            getRemainingBudget,
            getUpcomingBills,
            getTotalBillsAmount,
            getBudgetUsagePercent,
            deductFunds,
            addFunds,
            setDailyLimit,
            addPlan,
            removePlan,
            executePlan,
            getTotalSavings,
            getSavingsHistory,
        }}>
            {children}
        </FinancialContext.Provider>
    );
}

// ============================================
// HOOK
// ============================================

export function useFinancial() {
    const context = useContext(FinancialContext);
    if (!context) {
        throw new Error("useFinancial must be used within a FinancialProvider");
    }
    return context;
}

// ============================================
// CONSTANTS
// ============================================

export const BILL_CATEGORIES: { id: BillCategory; label: string; icon: string; color: string }[] = [
    { id: 'utilities', label: 'Utilities', icon: 'flash-outline', color: '#F59E0B' },
    { id: 'insurance', label: 'Insurance', icon: 'shield-checkmark-outline', color: '#10B981' },
    { id: 'subscriptions', label: 'Subscriptions', icon: 'tv-outline', color: '#8B5CF6' },
    { id: 'loans', label: 'Loans', icon: 'card-outline', color: '#EF4444' },
    { id: 'rent', label: 'Rent/Mortgage', icon: 'home-outline', color: '#3B82F6' },
    { id: 'housing', label: 'Rent/Mortgage', icon: 'home-outline', color: '#3B82F6' },
    { id: 'transport', label: 'Transport', icon: 'car-outline', color: '#06B6D4' },
    { id: 'other', label: 'Other', icon: 'ellipsis-horizontal-outline', color: '#64748B' },
];

export const BUDGET_CATEGORIES = [
    { key: 'bills' as const, label: 'Bills & Utilities', icon: 'flash-outline', color: '#F59E0B' },
    { key: 'groceries' as const, label: 'Groceries', icon: 'cart-outline', color: '#22C55E' },
    { key: 'transport' as const, label: 'Transport', icon: 'car-outline', color: '#06B6D4' },
    { key: 'subscriptions' as const, label: 'Subscriptions', icon: 'tv-outline', color: '#8B5CF6' },
    { key: 'savings' as const, label: 'Savings', icon: 'wallet-outline', color: '#3B82F6' },
    { key: 'investments' as const, label: 'Investments', icon: 'trending-up-outline', color: '#C49872' },
    { key: 'discretionary' as const, label: 'Fun Money', icon: 'heart-outline', color: '#EC4899' },
];
