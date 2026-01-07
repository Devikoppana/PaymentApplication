// Copy this whole code
import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text } from 'react-native';

const Login = () => {
  const [phone, setPhone] = useState('');

  const handleLogin = () => {
    if (phone.length === 10) {
      Alert.alert('Success', `Logged in with number: ${phone}`);
    } else {
      Alert.alert('Error', 'Please enter a valid 10-digit number');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter your 10-digit number:</Text>
      <TextInput
        style={styles.input}
        placeholder="1234567890"
        keyboardType="number-pad"
        maxLength={10}
        value={phone}
        onChangeText={setPhone}
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  label: {
    marginBottom: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Login;
