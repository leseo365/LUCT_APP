import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';

interface CourseCardProps {
  name: string;
  description: string;
  image?: any;      // optional placeholder image
  video?: any;      // optional placeholder video
  initialRating?: number;
}

export default function CourseCard({
  name,
  description,
  image,
  video,
  initialRating = 0,
}: CourseCardProps) {
  const [rating, setRating] = useState(initialRating);

  const handleRate = () => {
    if (rating < 6) {
      setRating(r => r + 1);
      Alert.alert('Rated!', `${name} rating is now ${rating + 1}`);
    } else {
      Alert.alert('Maximum rating reached', `You cannot rate ${name} higher than 6.`);
    }
  };

  return (
    <View style={styles.card}>
      <Image
        source={image || require('../assets/images/techn.jpeg')}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description}>{description}</Text>

        {/* Video placeholder */}
        <View style={styles.videoPlaceholder}>
          <Text style={{ color: '#fff' }}>Video Placeholder</Text>
        </View>

        {/* Rating */}
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>Rating: {rating}</Text>
          <TouchableOpacity style={styles.rateButton} onPress={handleRate}>
            <Text style={styles.rateButtonText}>Rate +1</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  image: { width: '100%', height: 150 },
  info: { padding: 15 },
  name: { fontSize: 18, fontWeight: '600', marginBottom: 5 },
  description: { fontSize: 14, color: '#555', marginBottom: 10 },
  videoPlaceholder: {
    backgroundColor: '#999',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderRadius: 8,
  },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ratingText: { fontSize: 16, fontWeight: '500' },
  rateButton: { backgroundColor: '#FF6B6B', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 8 },
  rateButtonText: { color: '#fff', fontWeight: '600' },
});