
import { TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";

interface BackButtonProps {
    style?: ViewStyle;
    iconColor?: string;
    onPress?: () => void;
}

export function BackButton({ style, iconColor, onPress }: BackButtonProps) {
    const router = useRouter();
    const colors = useColors();

    const handlePress = () => {
        if (onPress) {
            onPress();
        } else {
            router.back();
        }
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            style={[styles.button, style]}
            activeOpacity={0.7}
        >
            <Ionicons
                name="arrow-back"
                size={24}
                color={iconColor || colors.primary}
            />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15, // Increased from 0.1
        shadowRadius: 6,     // Increased from 4
        elevation: 4,        // Increased from 2
        zIndex: 50,
    }
});
