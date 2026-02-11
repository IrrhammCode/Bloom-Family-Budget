import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';

export interface ConfettiRef {
    start: () => void;
}

export const ConfettiCelebration = forwardRef<ConfettiRef, {}>((props, ref) => {
    const explosionRef = useRef<ConfettiCannon>(null);
    const [active, setActive] = useState(false);

    useImperativeHandle(ref, () => ({
        start: () => {
            setActive(true);
            explosionRef.current?.start();
            // Optional: reset active after some time if needed, 
            // but the cannon usually handles its own lifecycle
        }
    }));

    if (!active) return null;

    return (
        <View style={styles.container} pointerEvents="none">
            <ConfettiCannon
                ref={explosionRef}
                count={200}
                origin={{ x: -10, y: 0 }}
                autoStart={true}
                fadeOut={true}
                onAnimationEnd={() => setActive(false)}
            />
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 9999,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
});
