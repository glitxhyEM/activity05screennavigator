import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import NavigationCard from '../components/NavigationCard';

export default function HomeScreen({ navigation }) {
  // Sample data for navigation cards
  const items = [
    {
      id: 1,
      name: 'First Item',
      description: 'This is the first item with detailed information',
    },
    {
      id: 2,
      name: 'Second Item',
      description: 'This is the second item with more details',
    },
    {
      id: 3,
      name: 'Third Item',
      description: 'This is the third item with additional information',
    },
  ];

  const goToDetail = (item) => {
    // TODO #2A: Navigate with params
    navigation.navigate('Detail', { item });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to Screen Navigator!</Text>
        <Text style={styles.subtitle}>
          Learn how to navigate between screens and pass data
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Navigation Examples</Text>
          <Text style={styles.sectionDescription}>
            Tap any card below to navigate to the Detail screen
          </Text>

          {items.map((item) => (
            <NavigationCard
              key={item.id}
              title={item.name}
              description={item.description}
              onPress={() => goToDetail(item)}
            />
          ))}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>💡 What's Happening?</Text>
          <Text style={styles.infoText}>
            • Each card passes different data to the Detail screen
          </Text>
          <Text style={styles.infoText}>
            • The Detail screen receives this data via route.params
          </Text>
          <Text style={styles.infoText}>
            • Use the back button to return to this screen
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    lineHeight: 22,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    marginTop: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
    lineHeight: 20,
  },
});
