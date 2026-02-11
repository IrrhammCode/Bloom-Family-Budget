import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { MapView, Marker, PROVIDER_DEFAULT } from "@/components/map-view"; // Platform safe import
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

const { width, height } = Dimensions.get("window");

const MOCK_STORES = [
    { id: 1, title: "Coles Supermarket", desc: "Best for pantry staples", lat: -33.8688, lon: 151.2093 },
    { id: 2, title: "Woolworths Metro", desc: "Fresh produce deals", lat: -33.8718, lon: 151.2053 },
    { id: 3, title: "Aldi", desc: "Lowest prices overall", lat: -33.8658, lon: 151.2013 },
];

export default function ActionScreen() {
    const router = useRouter();
    const colors = useColors();
    const [selectedStore, setSelectedStore] = useState<any>(null);

    return (
        <ScreenContainer edges={["top", "left", "right"]}>
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Text style={[styles.backText, { color: colors.foreground }]}>← Back to Mission</Text>
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.foreground }]}>Find Best Prices</Text>
                </View>

                {/* Map */}
                <View style={[styles.mapContainer, { borderRadius: 24, overflow: 'hidden', borderColor: colors.border, borderWidth: 1 }]}>
                    <MapView
                        style={styles.map}
                        provider={PROVIDER_DEFAULT}
                        initialRegion={{
                            latitude: -33.8688,
                            longitude: 151.2093,
                            latitudeDelta: 0.03,
                            longitudeDelta: 0.03,
                        }}
                    >
                        {MOCK_STORES.map((store) => (
                            <Marker
                                key={store.id}
                                coordinate={{ latitude: store.lat, longitude: store.lon }}
                                title={store.title}
                                description={store.desc}
                                onPress={() => setSelectedStore(store)}
                            />
                        ))}
                    </MapView>
                </View>

                {/* Bottom Sheet Action (Simulated) */}
                <View style={[styles.bottomSheet, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
                    {selectedStore ? (
                        <>
                            <Text style={[styles.storeTitle, { color: colors.foreground }]}>{selectedStore.title}</Text>
                            <Text style={[styles.storeDesc, { color: colors.muted }]}>{selectedStore.desc}</Text>
                            <TouchableOpacity
                                style={[styles.primaryButton, { backgroundColor: colors.primary }]}
                                onPress={() => router.push("/food/shopping-list")}
                            >
                                <Text style={styles.primaryButtonText}>Start Shopping Here</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <Text style={[styles.placeholderText, { color: colors.muted }]}>
                            Tap a store on the map to see details and start your grocery run.
                        </Text>
                    )}
                </View>

            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { padding: 24, paddingBottom: 12 },
    backButton: { marginBottom: 8 },
    backText: { fontSize: 16, fontWeight: '600' },
    title: { fontSize: 24, fontWeight: '800' },
    mapContainer: { flex: 1, margin: 24, marginTop: 0 },
    map: { width: '100%', height: '100%' },
    bottomSheet: { padding: 24, paddingBottom: 40, borderTopWidth: 1 },
    storeTitle: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
    storeDesc: { fontSize: 16, marginBottom: 20 },
    primaryButton: { padding: 18, borderRadius: 16, alignItems: 'center' },
    primaryButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    placeholderText: { textAlign: 'center', fontStyle: 'italic' }
});
