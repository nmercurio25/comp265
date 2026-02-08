import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
    const [unit, setUnit] = useState('C');
    const [selectedCity, setSelectedCity] = useState('Saskatoon');

    const weatherData = [
        { city: 'Saskatoon', temperatureC: 22, condition: 'Sunny', color: '#FFF9C4' },
        { city: 'Regina', temperatureC: 19, condition: 'Cloudy', color: '#E1F5FE' },
        { city: 'Prince Albert', temperatureC: 16, condition: 'Rainy', color: '#E8EAF6' },
    ];

    const toggleUnit = () => setUnit(unit === 'C' ? 'F' : 'C');

    const convertTemperature = (tempC = 0) => {
        return unit === 'C' ? tempC : Math.round((tempC * 9) / 5 + 32);
    };

    const selectedWeather = weatherData.find((data) => data.city === selectedCity);

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.header}>Forecast</Text>
                    <TouchableOpacity style={styles.unitToggle} onPress={toggleUnit}>
                        <Text style={styles.unitToggleText}>
                            Show in °{unit === 'C' ? 'F' : 'C'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Weather Display Card */}
                {selectedWeather && (
                    <View style={[styles.weatherCard, { backgroundColor: selectedWeather.color }]}>
                        <Text style={styles.conditionTag}>{selectedWeather.condition.toUpperCase()}</Text>
                        <Text style={styles.cityTitle}>{selectedWeather.city}</Text>
                        <Text style={styles.tempText}>
                            {convertTemperature(selectedWeather.temperatureC)}°
                        </Text>
                    </View>
                )}

                {/* City Selector */}
                <View style={styles.selectionArea}>
                    <Text style={styles.label}>Switch City</Text>
                    <View style={styles.chipContainer}>
                        {weatherData.map((data) => (
                            <TouchableOpacity
                                key={data.city}
                                activeOpacity={0.7}
                                style={[
                                    styles.chip,
                                    selectedCity === data.city && styles.activeChip
                                ]}
                                onPress={() => setSelectedCity(data.city)}
                            >
                                <Text style={[
                                    styles.chipText,
                                    selectedCity === data.city && styles.activeChipText
                                ]}>
                                    {data.city}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FBFBFF',
    },
    container: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },
    headerSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40,
    },
    header: {
        fontSize: 34,
        fontWeight: '800',
        color: '#1A1A1A',
        letterSpacing: -0.5,
    },
    unitToggle: {
        backgroundColor: '#EEEEEE',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
    },
    unitToggleText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },
    weatherCard: {
        borderRadius: 30,
        padding: 40,
        alignItems: 'center',
        marginBottom: 40,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        // Elevation for Android
        elevation: 5,
    },
    conditionTag: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        color: 'rgba(0,0,0,0.4)',
        marginBottom: 10,
    },
    cityTitle: {
        fontSize: 28,
        fontWeight: '300',
        color: '#333',
    },
    tempText: {
        fontSize: 80,
        fontWeight: '200',
        color: '#000',
    },
    selectionArea: {
        marginTop: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#999',
        marginBottom: 15,
        marginLeft: 5,
    },
    chipContainer: {
        flexDirection: 'row',
        gap: 10,
    },
    chip: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 15,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#EFEFEF',
    },
    activeChip: {
        backgroundColor: '#1A1A1A',
        borderColor: '#1A1A1A',
    },
    chipText: {
        color: '#666',
        fontWeight: '500',
    },
    activeChipText: {
        color: '#FFF',
        fontWeight: '600',
    },
});