import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const Calculator: React.FC = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState<number | string>('null');

  const calculate = (operation: string) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) return;

    switch (operation) {
      case '+': setResult(a + b); break;
      case '-': setResult(a - b); break;
      case '*': setResult(a * b); break;
      case '/': setResult(b !== 0 ? a / b : 'Error'); break;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧮 Simple Calculator</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
        placeholder="First number"
        placeholderTextColor="#999"
      />

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
        placeholder="Second number"
        placeholderTextColor="#999"
      />

      <View style={styles.buttons}>
        {['+', '-', '*', '/'].map((op) => (
          <TouchableOpacity 
            key={op} 
            style={styles.calcButton} 
            onPress={() => calculate(op)}
          >
            <Text style={styles.buttonText}>{op}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.resultText}>Result: {result}</Text>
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#1a4d2e',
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
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  calcButton: {
    flex: 1,
    backgroundColor: '#1a4d2e',
    paddingVertical: 16,
    marginHorizontal: 5,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#a51f35',
    fontSize: 20,
    fontWeight: 'bold',
  },
  resultText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a4d2e',
    backgroundColor: '#e6f7ef',
    padding: 12,
    borderRadius: 12,
    marginTop: 20,
    textAlign: 'center',
  },
});

export default Calculator;
