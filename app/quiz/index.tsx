import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

type Answer = {
  text: string;
  faculty: string;
};

type Question = {
  id: number;
  question: string;
  answers: Answer[];
};

const questions: Question[] = [
  {
    id: 1,
    question: 'What do you enjoy the most?',
    answers: [
      { text: 'Designing & drawing', faculty: 'art_design' },
      { text: 'Working with numbers & money', faculty: 'business' },
      { text: 'Building machines & systems', faculty: 'engineering' },
      { text: 'Programming & computers', faculty: 'ict' },
      { text: 'Media, film & photography', faculty: 'media' },
    ],
  },
  {
    id: 2,
    question: 'Which activity sounds more fun?',
    answers: [
      { text: 'Creating digital designs', faculty: 'art_design' },
      { text: 'Starting a business', faculty: 'business' },
      { text: 'Fixing technical problems', faculty: 'engineering' },
      { text: 'Developing apps', faculty: 'ict' },
      { text: 'Editing videos', faculty: 'media' },
    ],
  },
  {
    id: 3,
    question: 'What is your strongest skill?',
    answers: [
      { text: 'Creativity', faculty: 'art_design' },
      { text: 'Leadership', faculty: 'business' },
      { text: 'Problem-solving', faculty: 'engineering' },
      { text: 'Logical thinking', faculty: 'ict' },
      { text: 'Communication', faculty: 'media' },
    ],
  },
];

export default function QuizScreen() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});

  const handleAnswer = (facultyId: string) => {
    setScores((prev) => ({
      ...prev,
      [facultyId]: (prev[facultyId] || 0) + 1,
    }));

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const bestFaculty = Object.entries(scores)
        .sort((a, b) => b[1] - a[1])[0]?.[0];

      if (bestFaculty) {
        router.push(`/faculty/${bestFaculty}`);
      }
    }
  };

  const q = questions[currentQuestion];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Career Guide Quiz</Text>

      <Text style={styles.question}>{q.question}</Text>

      {q.answers.map((ans, index) => (
        <TouchableOpacity
          key={index}
          style={styles.answerBtn}
          onPress={() => handleAnswer(ans.faculty)}
        >
          <Text style={styles.answerText}>{ans.text}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.progress}>
        Question {currentQuestion + 1} of {questions.length}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#e0f7fa', // light turquoise background
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#00796b', // deep teal
  },
  question: {
    fontSize: 20,
    marginBottom: 25,
    textAlign: 'center',
    color: '#004d40', // darker teal
  },
  answerBtn: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    // Gradient-like colors using backgroundColor for simplicity
    backgroundColor: '#ff8a65', // vibrant coral
    shadowColor: '#ff7043', // shadow orange
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  answerText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#fff',
    fontWeight: '600',
  },
  progress: {
    marginTop: 25,
    textAlign: 'center',
    color: '#00796b',
    fontSize: 16,
  },
});