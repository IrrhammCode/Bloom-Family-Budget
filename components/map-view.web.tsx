import { View, Text, StyleSheet } from "react-native";

export const MapView = (props: any) => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Maps are only available on mobile devices.</Text>
            {props.children}
        </View>
    );
};

export const Marker = (props: any) => null;

export const PROVIDER_DEFAULT = null;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
    },
    text: {
        color: "#666",
    },
});
