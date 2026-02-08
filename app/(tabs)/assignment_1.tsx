import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    ScrollView,
    Image,
    Button,
    Switch,
    SafeAreaView,
    Platform
} from 'react-native';
import { Plus, ReceiptText } from 'lucide-react-native';

// TypeScript Interface for our Expense object
interface Expense {
    id: string;
    title: string;
    amount: string;
}

const App: React.FC = () => {
    // State with TypeScript types
    const [description, setDescription] = useState<string>('');
    const [amount, setAmount] = useState<string>('');
    const [isBusiness, setIsBusiness] = useState<boolean>(false);

    const handleAddExpense = (): void => {
        if (!description || !amount) return;

        // Template Literal (Requirement)
        const category = isBusiness ? 'Business' : 'Personal';
        alert(`Success: ${description} ($${amount}) added to ${category}`);

        // Reset fields
        setDescription('');
        setAmount('');
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* 1. View & Text Components */}
            <View style={styles.appBar}>
                <ReceiptText color="#FFF" size={24} />
                <Text style={styles.appBarTitle}>Material Expense Tracker</Text>
                {/* 2. Image Component */}
                <Image
                    source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
                    style={styles.avatar}
                />
            </View>

            {/* 3. ScrollView Component */}
            <ScrollView contentContainerStyle={styles.content}>

                {/* Input Card with Elevation (Material Design) */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Add New Entry</Text>

                    {/* 4. TextInput Components */}
                    <TextInput
                        style={styles.androidInput}
                        placeholder="Expense Description"
                        value={description}
                        onChangeText={(text: string) => setDescription(text)}
                    />

                    <TextInput
                        style={styles.androidInput}
                        placeholder="Amount (0.00)"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={(text: string) => setAmount(text)}
                    />

                    <View style={styles.switchContainer}>
                        <Text style={styles.label}>Business Expense?</Text>
                        {/* 5. Switch Component */}
                        <Switch
                            value={isBusiness}
                            onValueChange={(value: boolean) => setIsBusiness(value)}
                            thumbColor={isBusiness ? "#6200EE" : "#f4f3f4"}
                            trackColor={{ false: "#767577", true: "#BB86FC" }}
                        />
                    </View>

                    {/* 6. Button & 7. Third-Party Icon */}
                    <View style={styles.buttonWrapper}>
                        <Button
                            title="Save Transaction"
                            onPress={handleAddExpense}
                            color="#6200EE"
                        />
                    </View>
                </View>

                <Text style={styles.historyHeader}>Recent Transactions</Text>

                {/* Static List Items */}
                <View style={styles.listItem}>
                    <Text style={styles.listText}>SaskPolytech Tuition</Text>
                    <Text style={styles.listAmount}>$1,200.00</Text>
                </View>

                <View style={styles.listItem}>
                    <Text style={styles.listText}>Grocery Store</Text>
                    <Text style={styles.listAmount}>$45.50</Text>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

// 8. StyleSheet (Requirement)
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5', // Light grey background
        paddingTop: Platform.OS === 'android' ? 25 : 0,
    },
    appBar: {
        height: 64,
        backgroundColor: '#6200EE',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        elevation: 8, // Crucial for Material Design shadow
    },
    appBarTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '500',
        marginLeft: 15,
        flex: 1,
    },
    avatar: {
        width: 35,
        height: 35,
        borderRadius: 17.5,
    },
    content: {
        padding: 16,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 4, // Material uses smaller radius than iOS
        padding: 20,
        elevation: 3,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        marginBottom: 15,
        color: '#333',
        fontWeight: 'bold',
    },
    androidInput: {
        borderBottomWidth: 1,
        borderBottomColor: '#6200EE',
        marginBottom: 20,
        fontSize: 16,
        paddingVertical: 5,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        color: '#555',
    },
    buttonWrapper: {
        marginTop: 10,
        borderRadius: 4,
        overflow: 'hidden',
    },
    historyHeader: {
        fontSize: 14,
        fontWeight: '700',
        color: '#666',
        textTransform: 'uppercase',
        marginBottom: 10,
        letterSpacing: 1,
    },
    listItem: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 4,
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        elevation: 1,
    },
    listText: { fontSize: 16 },
    listAmount: { fontSize: 16, fontWeight: 'bold', color: '#000' },
});

export default App;