import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { faculties as initialFaculties, Course } from '../../data/faculties';

export default function FacultyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Find the faculty by id
  const initialFaculty = initialFaculties.find((f) => f.id === id);
  const [faculty, setFaculty] = useState(initialFaculty);

  if (!faculty) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Faculty not found</Text>
      </View>
    );
  }

  // Handler to rate a course
  const handleRateCourse = (courseId: string) => {
    if (!faculty) return;
    setFaculty({
      ...faculty,
      courses: faculty.courses.map((course) =>
        course.id === courseId
          ? { ...course, rating: Math.min(course.rating + 1, 6) }
          : course
      ),
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{faculty.name}</Text>
      <Text style={styles.description}>{faculty.description}</Text>

      {/* Courses */}
      {faculty.courses.map((course: Course) => (
        <View key={course.id} style={styles.courseCard}>
          <Text style={styles.courseName}>{course.name}</Text>
          <Text style={styles.courseDesc}>{course.description}</Text>
          <Text style={styles.ratingText}>Rating: {course.rating} / 6</Text>
          <View style={styles.ratingBar}>
            <View style={[styles.ratingFill, { width: `${(course.rating / 6) * 100}%` }]} />
          </View>
          <TouchableOpacity
            style={styles.rateButton}
            onPress={() => handleRateCourse(course.id)}
          >
            <Text style={styles.rateButtonText}>Rate This Course</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  description: { fontSize: 16, marginBottom: 16, color: '#444' },
  courseCard: { marginBottom: 12, padding: 8, backgroundColor: '#e6f2ff', borderRadius: 8 },
  courseName: { fontSize: 16, fontWeight: 'bold' },
  courseDesc: { fontSize: 14, color: '#444', marginBottom: 4 },
  ratingText: { fontSize: 14, marginBottom: 4 },
  ratingBar: { height: 8, width: '100%', backgroundColor: '#eee', borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  ratingFill: { height: '100%', backgroundColor: '#4caf50' },
  rateButton: { backgroundColor: '#4caf50', padding: 8, borderRadius: 6, alignItems: 'center' },
  rateButtonText: { color: '#fff', fontWeight: 'bold' },
});