// src/screens/TipsScreen.js
import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const TipsScreen = () => {
  const tip = "Make it a habit to drink water before every meal to ensure proper hydration.";
  return (
    <View style={styles.container}>
      <Text style={styles.tipTitle}>Tip of the Day</Text>
      <Text style={styles.tipText}>{tip}</Text>
      <Button title="Get New Tip" onPress={() => console.log('Get New Tip')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  tipTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  tipText: {
    fontSize: 16,
    marginBottom: 20,
  },
});

export default TipsScreen;