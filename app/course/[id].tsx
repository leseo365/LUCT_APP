import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Video, ResizeMode } from 'expo-av';
import { faculties, Course } from '../../data/faculties';

export default function CourseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // KEEPING YOUR LOGIC
  let initialCourse: Course | undefined;
  for (const faculty of faculties) {
    const found = faculty.courses.find((c) => c.id === id);
    if (found) {
      initialCourse = found;
      break;
    }
  }

  const [course, setCourse] = useState<Course | undefined>(initialCourse);

  if (!course) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Course not found</Text>
      </View>
    );
  }

  const handleRate = () => {
    if (!course) return;
    setCourse({
      ...course,
      rating: Math.min(course.rating + 1, 6),
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{course.name}</Text>

      {/* IMAGE */}
      <Image
        source={course.image}
        style={styles.image}
        resizeMode="cover"
      />

      <Text style={styles.description}>{course.description}</Text>

      {/* VIDEO */}
      {Platform.OS === 'web' ? (
        <video
          src={course.video}
          controls
          style={styles.webVideo}
        />
      ) : (
        <Video
          source={course.video}
          style={styles.video}
          useNativeControls
          resizeMode={ResizeMode.CONTAIN}
          isLooping
        />
      )}

      <View style={styles.ratingContainer}>
        <Text style={styles.ratingText}>
          Rating: {course.rating} / 6
        </Text>

        <View style={styles.ratingBar}>
          <View
            style={[
              styles.ratingFill,
              { width: `${(course.rating / 6) * 100}%` },
            ]}
          />
        </View>

        <TouchableOpacity style={styles.rateButton} onPress={handleRate}>
          <Text style={styles.rateButtonText}>Rate This Course</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  },
  video: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  },
  webVideo: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  } as any,
  description: {
    fontSize: 16,
    marginBottom: 16,
    color: '#444',
  },
  ratingContainer: {
    marginTop: 16,
  },
  ratingText: {
    fontSize: 16,
    marginBottom: 8,
  },
  ratingBar: {
    height: 10,
    width: '100%',
    backgroundColor: '#eee',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 12,
  },
  ratingFill: {
    height: '100%',
    backgroundColor: '#4caf50',
  },
  rateButton: {
    backgroundColor: '#4caf50',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  rateButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});