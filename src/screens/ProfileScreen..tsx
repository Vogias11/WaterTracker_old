// src/screens/ProfileScreen.tsx
import React, { useState } from 'react'; // Added useState import
import { View, Text, StyleSheet, Switch, TextInput } from 'react-native';

const ProfileScreen = () => {
  const [waterGoal, setWaterGoal] = useState<number>(2000);
  const [calorieGoal, setCalorieGoal] = useState<number>(2000);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Settings</Text>
      <View style={styles.settingItem}>
        <Text>Set Daily Water Goal</Text>
        <TextInput
          value={String(waterGoal)}
          onChangeText={(text) => setWaterGoal(Number(text))}
          keyboardType="numeric"
          style={styles.input}
        />
      </View>
      <View style={styles.settingItem}>
        <Text>Set Daily Calorie Goal</Text>
        <TextInput
          value={String(calorieGoal)}
          onChangeText={(text) => setCalorieGoal(Number(text))}
          keyboardType="numeric"
          style={styles.input}
        />
      </View>
      <View style={styles.settingItem}>
        <Text>Reminder Notifications</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    width: '50%',
  },
});

export default ProfileScreen;