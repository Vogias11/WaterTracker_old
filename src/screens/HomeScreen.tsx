// src/screens/HomeScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const HomeScreen = () => {
  const [waterIntake, setWaterIntake] = useState<number>(0);
  const goal: number = 2000; // Goal in ml

  const handleAddWater = (amount: number) => {
    setWaterIntake(waterIntake + amount);
  };

  const progress: number = (waterIntake / goal) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today</Text>
      <View style={styles.progressContainer}>
        <Text style={styles.waterText}>{`${waterIntake}ml / ${goal}ml`}</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.addButton, styles.add250]}
          onPress={() => handleAddWater(250)}
        >
          <Text style={styles.addButtonText}>+250 ml</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.addButton, styles.add500]}
          onPress={() => handleAddWater(500)}
        >
          <Text style={styles.addButtonText}>+500 ml</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  waterText: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  progressBar: {
    width: '100%',
    height: 10,
    borderRadius: 5,
    backgroundColor: '#e0e0e0',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00b894',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  addButton: {
    backgroundColor: '#00b894',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  add250: {
    marginRight: 10,
  },
  add500: {
    marginLeft: 10,
  },
});

export default HomeScreen;