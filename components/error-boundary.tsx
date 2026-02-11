import React, { Component, ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('ErrorBoundary caught:', error, errorInfo);
    }

    handleReload = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <SafeAreaView style={styles.container}>
                    <View style={styles.content}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="leaf" size={48} color="#4E6B54" />
                        </View>
                        <Text style={styles.title}>Oops, Bloom tripped! 🌱</Text>
                        <Text style={styles.message}>
                            Something unexpected happened. Don't worry, your data is safe.
                        </Text>
                        <TouchableOpacity style={styles.button} onPress={this.handleReload}>
                            <Ionicons name="refresh-outline" size={20} color="#fff" />
                            <Text style={styles.buttonText}>Try Again</Text>
                        </TouchableOpacity>
                        {__DEV__ && this.state.error && (
                            <View style={styles.devInfo}>
                                <Text style={styles.devTitle}>Dev Info:</Text>
                                <Text style={styles.devText}>{this.state.error.message}</Text>
                            </View>
                        )}
                    </View>
                </SafeAreaView>
            );
        }

        return this.props.children;
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF8F5',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#E8F5EE',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 12,
        textAlign: 'center',
    },
    message: {
        fontSize: 15,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 32,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4E6B54',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 16,
        gap: 8,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
    devInfo: {
        marginTop: 32,
        padding: 16,
        backgroundColor: '#FEE2E2',
        borderRadius: 12,
        width: '100%',
    },
    devTitle: {
        fontSize: 12,
        fontWeight: '700',
        color: '#991B1B',
        marginBottom: 4,
    },
    devText: {
        fontSize: 11,
        color: '#7F1D1D',
        fontFamily: 'monospace',
    },
});
