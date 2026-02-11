import { Stack } from "expo-router";

export default function FoodLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: "slide_from_right",
            }}
        >
            <Stack.Screen name="index" />
            <Stack.Screen name="budget-planner" />
            <Stack.Screen name="meal-plan" />
            <Stack.Screen name="meal-plan-result" />
            <Stack.Screen name="shopping-list" />
            <Stack.Screen name="price-compare-input" />
            <Stack.Screen name="price-compare-result" />
            <Stack.Screen name="action" />
            <Stack.Screen name="claim" />
        </Stack>
    );
}
