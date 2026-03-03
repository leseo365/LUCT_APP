import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { faculties } from '../../data/faculties';

// Add your banner image here
const bannerImage = require('../../assets/images/image.jpeg');
export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Banner Image (separate from faculties) */}
      <Image
        source={bannerImage}
        style={styles.banner}
        resizeMode="cover"
      />

      <Text style={styles.title}>WELCOME TO LIMKOKWING UNIVERSITY PROSPECTUS</Text>

      {/* List of Faculties */}
      {faculties.map((faculty) => (
        <TouchableOpacity
          key={faculty.id}
          style={styles.facultyCard}
          onPress={() => router.push(`/faculty/${faculty.id}`)}
        >
          {/* Faculty Image */}
          {faculty.image && (
            <Image
              source={faculty.image}
              style={styles.image}
              resizeMode="cover"
            />
          )}

          <View style={styles.info}>
            <Text style={styles.facultyName}>{faculty.name}</Text>
            <Text style={styles.facultyDesc}>{faculty.description}</Text>
          </View>
        </TouchableOpacity>
      ))}

      {/* Career Guide Quiz */}
      <TouchableOpacity
        style={styles.quizButton}
        onPress={() => router.push('/quiz')}
      >
        <Text style={styles.quizButtonText}>Take Career Guide Quiz</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 20, 
    backgroundColor: '#9dc1c9ff',
  },

  banner: {
    height: 300,
    width:'100%',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },

  quizButton: {
    backgroundColor: '#12dcdcff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#41c0ceff',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },

  quizButtonText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold', 
    letterSpacing: 1,
  },

  title: { 
    fontSize: 24,
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center', 
    color: '#333',
  },

  facultyCard: {
    marginBottom: 20,
    backgroundColor: '#daf50cff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },

  image: {
    width: '100%',
    height: 150,
  },

  info: { 
    padding: 12,
  },

  facultyName: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: '#1a1a1a',
  },

  facultyDesc: { 
    fontSize: 15, 
    marginTop: 6, 
    color: '#666', 
    lineHeight: 20,
  },
});