import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

interface PressableScaleProps extends PressableProps {
    activeScale?: number;
    haptic?: boolean;
    style?: StyleProp<ViewStyle>;
    children: React.ReactNode;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PressableScale({
    activeScale = 0.96,
    haptic = true,
    style,
    onPressIn,
    onPressOut,
    ...props
}: PressableScaleProps) {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
        scale.value = withSpring(activeScale, { damping: 10, stiffness: 300 });
        if (haptic) {
            // Light haptic for feeling the "click"
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, { damping: 10, stiffness: 300 });
    };

    return (
        <AnimatedPressable
            onPressIn={(e) => {
                handlePressIn();
                onPressIn?.(e);
            }}
            onPressOut={(e) => {
                handlePressOut();
                onPressOut?.(e);
            }}
            style={[style, animatedStyle]}
            {...props}
        >
            {props.children}
        </AnimatedPressable>
    );
}
