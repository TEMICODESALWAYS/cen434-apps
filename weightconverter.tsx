import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const WeightConverter: React.FC = () => {
  const [kg, setKg] = useState<string>('');
  const pounds = !isNaN(parseFloat(kg)) ? (parseFloat(kg) * 2.20462).toFixed(2) : '';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚖️ Weight Converter</Text>

      <Text style={styles.label}>Enter weight in Kg:</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={kg}
        onChangeText={setKg}
        placeholder="e.g. 70"
        placeholderTextColor="#999"
      />

      {pounds ? (
        <Text style={styles.resultText}>Weight in Pounds: {pounds} lbs</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1a4d2e',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2a2a2a',
    marginBottom: 12,
  },
  input: {
    height: 50,
    borderColor: '#b0b0b0',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 17,
    marginBottom: 18,
    backgroundColor: '#fafbfc',
    color: '#333',
  },
  resultText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a4d2e',
    backgroundColor: '#e6f7ef',
    padding: 12,
    borderRadius: 12,
    textAlign: 'center',
    marginTop: 10,
  },
});

export default WeightConverter;
