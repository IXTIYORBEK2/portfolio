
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
      period: isEnglish ? ' year' : '1 Jahr',
      description: isEnglish
        ? 'Worked with computer networks, IT infrastructure and technical support.'
        : 'Arbeit mit Computernetzwerken, IT-Infrastruktur und technischem Support.',
      number: '01',
    },
    {
      role: isEnglish ? 'DTM Programming Teacher' : 'Programmierlehrer',
      company: 'Agrotechnologies Technical College',
      period: isEnglish ? '1 year' : '1 Jahr',
      description: isEnglish
        ? 'Taught programming fundamentals and helped students develop technical skills.'
        : 'Vermittlung von Programmiergrundlagen und Entwicklung technischer Fähigkeiten.',
      number: '02',
    },
    {
  role: isEnglish
    ? 'Freelance Frontend Developer'
    : 'Freiberuflicher Frontend-Entwickler',
  company: 'Freelance / Independent',
  period: isEnglish ? '3 years' : '3 Jahre',
  description: isEnglish
    ? 'Worked independently on frontend development projects, building responsive web interfaces using React, Next.js, JavaScript and modern web technologies.'
    : 'Selbstständige Arbeit an Frontend-Projekten mit responsiven Weboberflächen unter Verwendung von React, Next.js, JavaScript und modernen Webtechnologien.',
  number: '03',
},
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>
        {isEnglish ? 'MY BACKGROUND' : 'MEIN WERDEGANG'}
      </Text>

      <Text style={styles.heading}>
        {isEnglish ? 'Professional' : 'Berufliche'}
      </Text>

      <Text style={styles.goldHeading}>
        {isEnglish ? 'Experience.' : 'Erfahrung.'}
      </Text>

      <Text style={styles.subtitle}>
        {isEnglish
          ? 'My professional journey in IT, networking and education.'
          : 'Mein beruflicher Werdegang in IT, Netzwerken und Bildung.'}
      </Text>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionLabel}>
          {isEnglish ? '01 / EXPERIENCE' : '01 / ERFAHRUNG'}
        </Text>
        <View style={styles.sectionLine} />
      </View>

      <View style={styles.timeline}>
        {experiences.map((item) => (
          <View key={item.number} style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.number}>{item.number}</Text>
              <View style={styles.periodBadge}>
                <View style={styles.dot} />
                <Text style={styles.period}>{item.period}</Text>
              </View>
            </View>

            <Text style={styles.role}>{item.role}</Text>
            <Text style={styles.company}>{item.company}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionLabel}>
          {isEnglish ? '02 / EDUCATION' : '02 / AUSBILDUNG'}
        </Text>
        <View style={styles.sectionLine} />
      </View>

      <View style={styles.educationCard}>
        <Text style={styles.number}>01</Text>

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

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {isEnglish
            ? 'CONTINUOUSLY LEARNING. ALWAYS BUILDING.'
            : 'STÄNDIGES LERNEN. IMMER WEITERENTWICKELN.'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   backgroundColor: 'transparent',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 65,
    paddingBottom: 65,
    width: '100%',
    maxWidth: 1000,
    alignSelf: 'center',
  },
  eyebrow: {
    color: '#999999',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3,
    marginBottom: 20,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 43,
    fontWeight: '800',
    letterSpacing: -2,
  },
  goldHeading: {
    color: GOLD,
    fontSize: 43,
    fontWeight: '800',
    letterSpacing: -2,
  },
  subtitle: {
    color: '#929292',
    fontSize: 14,
    lineHeight: 24,
    marginTop: 19,
    marginBottom: 48,
    maxWidth: 450,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 20,
    marginTop: 10,
  },
  sectionLabel: {
    color: '#AAAAAA',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#292929',
  },
  timeline: {
    gap: 14,
    marginBottom: 45,
  },
  card: {
    backgroundColor: '#101010',
    borderWidth: 1,
    borderColor: '#292929',
    borderRadius: 12,
    padding: 24,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 27,
  },
  number: {
    color: '#666666',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 18,
  },
  periodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: GOLD,
  },
  period: {
    color: '#BBBBBB',
    fontSize: 10,
    fontWeight: '600',
  },
  role: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 9,
  },
  company: {
    color: GOLD,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 13,
  },
  description: {
    color: '#929292',
    fontSize: 13,
    lineHeight: 22,
  },
  educationCard: {
    backgroundColor: '#101010',
    borderWidth: 1,
    borderColor: '#292929',
    borderRadius: 12,
    padding: 24,
  },
  footer: {
    alignItems: 'center',
    marginTop: 55,
  },
  footerText: {
    color: '#666666',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
});
