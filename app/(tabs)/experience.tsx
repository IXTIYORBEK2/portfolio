
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useLanguage } from '../../contexts/LanguageContext';

const GOLD = '#D6A84F';

export default function ExperienceScreen() {
  const { language } = useLanguage();
  const isEnglish = language === 'en';

  const experiences = [
    {
      role: isEnglish ? 'Network Administrator' : 'Netzwerkadministrator',
      company: 'Alfa Medical College',
      period: isEnglish ? '1 year' : '1 Jahr',
      description: isEnglish
        ? 'Worked with computer networks, IT infrastructure and technical support.'
        : 'Arbeit mit Computernetzwerken, IT-Infrastruktur und technischem Support.',
    },
    {
      role: isEnglish ? 'DTM Programming Teacher' : 'Programmierlehrer',
      company: 'Agrotechnologies Technical College',
      period: isEnglish ? '1 year' : '1 Jahr',
      description: isEnglish
        ? 'Taught programming fundamentals and helped students develop technical skills.'
        : 'Vermittlung von Programmiergrundlagen und Entwicklung technischer Fähigkeiten.',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>
        {isEnglish ? 'MY BACKGROUND' : 'MEIN WERDEGANG'}
      </Text>

      <Text style={styles.heading}>
        {isEnglish ? 'Professional' : 'Berufliche'}
      </Text>
      <Text style={styles.goldHeading}>
        {isEnglish ? 'Experience' : 'Erfahrung'}
      </Text>

      <Text style={styles.subtitle}>
        {isEnglish
          ? 'My professional journey in IT, networking and education.'
          : 'Mein beruflicher Werdegang in IT, Netzwerken und Bildung.'}
      </Text>

      <View style={styles.timeline}>
        {experiences.map((item, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.dot} />
              <Text style={styles.period}>{item.period}</Text>
            </View>

            <Text style={styles.role}>{item.role}</Text>
            <Text style={styles.company}>{item.company}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.educationCard}>
        <Text style={styles.eyebrow}>
          {isEnglish ? 'EDUCATION' : 'AUSBILDUNG'}
        </Text>
        <Text style={styles.role}>
          {isEnglish
            ? 'Bachelor of Computer Engineering'
            : 'Bachelor in Computer Engineering'}
        </Text>
        <Text style={styles.company}>
          Andijan State University
        </Text>
        <Text style={styles.description}>
          {isEnglish
            ? 'IT Service · 4 years'
            : 'IT-Service · 4 Jahre'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F17',
  },
  content: {
    padding: 24,
    paddingTop: 55,
    paddingBottom: 50,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 15,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
  },
  goldHeading: {
    color: GOLD,
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 16,
    marginBottom: 30,
  },
  timeline: {
    gap: 18,
  },
  card: {
    backgroundColor: '#141B27',
    borderWidth: 1,
    borderColor: '#283244',
    borderRadius: 18,
    padding: 20,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: GOLD,
    marginRight: 10,
  },
  period: {
    color: GOLD,
    fontSize: 12,
    fontWeight: '700',
  },
  role: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 7,
  },
  company: {
    color: GOLD,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    color: '#A6ADBA',
    fontSize: 13,
    lineHeight: 22,
  },
  educationCard: {
    backgroundColor: '#141B27',
    borderWidth: 1,
    borderColor: '#D6A84F55',
    borderRadius: 18,
    padding: 20,
    marginTop: 22,
  },
});
