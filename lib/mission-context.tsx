import React, { createContext, useContext, useReducer, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Types
export type MissionType = "food" | "reno" | "investing" | "bills" | "daily";
export type MissionStatus = "idle" | "planning" | "action" | "completed";

export interface ActiveMission {
    type: MissionType;
    step: number; // 1: Input, 2: Plan, 3: Action, 4: Complete
    data: any; // Flexible data storage for mission-specifics
}

interface MissionState {
    totalSavings: number;
    activeMission: ActiveMission | null;
    history: {
        id: string;
        type: MissionType;
        date: string;
        savings: number;
    }[];
}

type MissionAction =
    | { type: "START_MISSION"; payload: { type: MissionType; data?: any } }
    | { type: "UPDATE_STEP"; payload: number }
    | { type: "UPDATE_DATA"; payload: any }
    | { type: "COMPLETE_MISSION"; payload: { savings: number } }
    | { type: "LOAD_STATE"; payload: MissionState }
    | { type: "RESET_MISSION" };

// Initial State
const initialState: MissionState = {
    totalSavings: 0,
    activeMission: null,
    history: [],
};

// Reducer
function missionReducer(state: MissionState, action: MissionAction): MissionState {
    switch (action.type) {
        case "START_MISSION":
            return {
                ...state,
                activeMission: {
                    type: action.payload.type,
                    step: 1,
                    data: action.payload.data || {},
                },
            };
        case "UPDATE_STEP":
            if (!state.activeMission) return state;
            return {
                ...state,
                activeMission: {
                    ...state.activeMission,
                    step: action.payload,
                },
            };
        case "UPDATE_DATA":
            if (!state.activeMission) return state;
            return {
                ...state,
                activeMission: {
                    ...state.activeMission,
                    data: { ...state.activeMission.data, ...action.payload },
                },
            };
        case "COMPLETE_MISSION":
            if (!state.activeMission) return state;
            return {
                ...state,
                totalSavings: state.totalSavings + action.payload.savings,
                history: [
                    {
                        id: Date.now().toString(),
                        type: state.activeMission.type,
                        date: new Date().toISOString(),
                        savings: action.payload.savings,
                    },
                    ...state.history,
                ],
                activeMission: null,
            };
        case "RESET_MISSION":
            return {
                ...state,
                activeMission: null
            }
        case "LOAD_STATE":
            return action.payload;
        default:
            return state;
    }
}

// Context
const MissionContext = createContext<{
    state: MissionState;
    startMission: (type: MissionType, initialData?: any) => void;
    updateMissionStep: (step: number) => void;
    updateMissionData: (data: any) => void;
    completeMission: (savings: number) => void;
    cancelMission: () => void;
} | undefined>(undefined);

// Provider
export function MissionProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(missionReducer, initialState);

    // Load state on mount
    useEffect(() => {
        const loadState = async () => {
            try {
                const saved = await AsyncStorage.getItem("savvy-mission-state");
                if (saved) {
                    dispatch({ type: "LOAD_STATE", payload: JSON.parse(saved) });
                }
            } catch (e) {
                console.error("Failed to load mission state", e);
            }
        };
        loadState();
    }, []);

    // Save state on change
    useEffect(() => {
        const saveState = async () => {
            try {
                await AsyncStorage.setItem("savvy-mission-state", JSON.stringify(state));
            } catch (e) {
                console.error("Failed to save mission state", e);
            }
        };
        saveState();
    }, [state]);

    const startMission = (type: MissionType, initialData?: any) => {
        dispatch({ type: "START_MISSION", payload: { type, data: initialData } });
    };

    const updateMissionStep = (step: number) => {
        dispatch({ type: "UPDATE_STEP", payload: step });
    };

    const updateMissionData = (data: any) => {
        dispatch({ type: "UPDATE_DATA", payload: data });
    };

    const completeMission = (savings: number) => {
        dispatch({ type: "COMPLETE_MISSION", payload: { savings } });
    };

    const cancelMission = () => {
        dispatch({ type: "RESET_MISSION" });
    }

    return (
        <MissionContext.Provider
            value={{
                state,
                startMission,
                updateMissionStep,
                updateMissionData,
                completeMission,
                cancelMission
            }}
        >
            {children}
        </MissionContext.Provider>
    );
}

// Hook
export function useMission() {
    const context = useContext(MissionContext);
    if (!context) {
        throw new Error("useMission must be used within a MissionProvider");
    }
    return context;
}
