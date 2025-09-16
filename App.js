import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  const [activity, setActivity] = useState('');
  const [activities, setActivities] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState('');

  const addActivity = () => {
    if (activity.trim() !== '') {
      setActivities([...activities, activity]);
      setActivity('');
    }
  };

  const pickRandomActivity = () => {
    if (activities.length > 0) {
      const randomIndex = Math.floor(Math.random() * activities.length);
      setSelectedActivity(activities[randomIndex]);
    }
  };

  const clearList = () => {
    setActivities([]);
    setSelectedActivity('');
  };

  return (
    <LinearGradient
      colors={['#FFDEE9', '#B5FFFC']}
      style={styles.container}
    >
      <Text style={styles.header}>Boredom Buster 🎲</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new activity..."
          placeholderTextColor="#666"
          value={activity}
          onChangeText={setActivity}
        />
        <TouchableOpacity style={styles.addButton} onPress={addActivity}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.list}>
        {activities.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <Text style={styles.listText}>{item}</Text>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.decisionButton} onPress={pickRandomActivity}>
        <LinearGradient
          colors={['#FF6F61', '#DE1D8D']}
          style={styles.decisionGradient}
        >
          <Text style={styles.decisionText}>What should I do?</Text>
        </LinearGradient>
      </TouchableOpacity>

      {selectedActivity !== '' && (
        <Text style={styles.result}>🎉 {selectedActivity} 🎉</Text>
      )}

      {activities.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={clearList}>
          <Text style={styles.clearText}>Clear List</Text>
        </TouchableOpacity>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 25,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    borderRadius: 12,
    fontSize: 16,
    color: '#333',
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: '#FF6F61',
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  list: {
    marginVertical: 15,
    maxHeight: 200,
  },
  listItem: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  listText: {
    fontSize: 16,
    color: '#444',
  },
  decisionButton: {
    marginTop: 15,
    borderRadius: 20,
    overflow: 'hidden',
  },
  decisionGradient: {
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
  },
  decisionText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  result: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333',
  },
  clearButton: {
    alignSelf: 'center',
    marginTop: 10,
  },
  clearText: {
    color: '#DE1D8D',
    fontSize: 14,
    fontWeight: '600',
  },
});
