import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const SimpleTextEditor: React.FC = () => {
  const [text, setText] = useState<string>('');
  const [savedText, setSavedText] = useState<string>('');

  const saveText = () => {
    if (text.trim()) setSavedText(text);
  };

  const clearText = () => {
    setText('');
    setSavedText('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 16, backgroundColor: '#f0f2f5' }}>
        <View style={styles.container}>
          <TextInput
            style={styles.input}
            multiline
            value={text}
            onChangeText={setText}
            placeholder="Type your text here..."
            placeholderTextColor="#999"
          />

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.saveButton} onPress={saveText}>
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.clearButton} onPress={clearText}>
              <Text style={styles.buttonText}>Clear</Text>
            </TouchableOpacity>
          </View>

          {savedText ? (
            <Text style={styles.resultText}>Saved Text: {savedText}</Text>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  input: {
    minHeight: 100,
    borderColor: '#b0b0b0',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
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
  saveButton: {
    flex: 1,
    backgroundColor: '#1a4d2e',  // green
    paddingVertical: 14,
    borderRadius: 10,
    marginRight: 10,
    alignItems: 'center',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#d9534f',  // red
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a4d2e',
    backgroundColor: '#e6f7ef',
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
    textAlign: 'center',
  },
});

export default SimpleTextEditor;
