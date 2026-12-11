
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../contexts/LanguageContext';

const GOLD = '#D6A84F';

export default function ResumeScreen() {
  const { language } = useLanguage();
  const isEnglish = language === 'en';

  const openEmail = async () => {
    const url = 'mailto:ixtiyortolipov003@gmail.com';

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        isEnglish ? 'Error' : 'Fehler',
        isEnglish ? 'Could not open email app.' : 'E-Mail-App konnte nicht geöffnet werden.'
      );
    }
  };

  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Git',
    'Node.js',
    'Telegram Bots',
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>
        {isEnglish ? 'CURRICULUM VITAE' : 'LEBENSLAUF'}
      </Text>

      <Text style={styles.heading}>
        {isEnglish ? 'My' : 'Mein'}
      </Text>
      <Text style={styles.goldHeading}>Resume</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>IT</Text>
        </View>

        <Text style={styles.name}>Ixtiyor Tolipov</Text>
        <Text style={styles.position}>Frontend Developer</Text>

        <Text style={styles.bio}>
          {isEnglish
            ? 'Frontend developer focused on React and Next.js, building modern and responsive web applications.'
            : 'Frontend-Entwickler mit Schwerpunkt auf React und Next.js. Entwicklung moderner und responsiver Webanwendungen.'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {isEnglish ? 'Technical Skills' : 'Technische Fähigkeiten'}
        </Text>

        <View style={styles.skills}>
          {skills.map((skill) => (
            <View key={skill} style={styles.skill}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>
<View style={styles.section}>
  <Text style={styles.sectionTitle}>
    {isEnglish ? 'Professional Experience' : 'Berufserfahrung'}
  </Text>

  <View style={styles.experienceItem}>
    <Text style={styles.itemTitle}>Freelance Frontend Developer</Text>
    <Text style={styles.experiencePeriod}>3 years</Text>
    <Text style={styles.itemDescription}>
      {isEnglish
        ? 'Independent frontend development using React, Next.js and modern web technologies.'
        : 'Selbstständige Frontend-Entwicklung mit React, Next.js und modernen Webtechnologien.'}
    </Text>
  </View>

  <View style={styles.experienceItem}>
    <Text style={styles.itemTitle}>Network Administrator</Text>
    <Text style={styles.experiencePeriod}>Alfa Medical College · year</Text>
  </View>

  <View style={styles.experienceItem}>
    <Text style={styles.itemTitle}>DTM Programming Teacher</Text>
    <Text style={styles.experiencePeriod}>Agrotechnologies Technical College · 1 year</Text>
  </View>
</View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {isEnglish ? 'Education' : 'Ausbildung'}
        </Text>
        <Text style={styles.itemTitle}>Andijan State University</Text>
        <Text style={styles.itemDescription}>
          {isEnglish
            ? 'Bachelor · Computer Engineering (IT Service)'
            : 'Bachelor · Computer Engineering (IT-Service)'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {isEnglish ? 'Languages' : 'Sprachen'}
        </Text>
        <Text style={styles.itemDescription}>
          English · {isEnglish ? 'Intermediate' : 'Mittelstufe'}
        </Text>
        <Text style={styles.itemDescription}>
          Deutsch · A2
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {isEnglish ? 'Contact Information' : 'Kontaktinformationen'}
        </Text>

        <Text style={styles.itemDescription}>
          ixtiyortolipov003@gmail.com
        </Text>
        <Text style={styles.itemDescription}>
          Telegram: @Neurorai
        </Text>
        <Text style={styles.itemDescription}>
          github.com/IXTIYORBEK2
        </Text>
      </View>

      <Pressable style={styles.button} onPress={openEmail}>
        <Ionicons name="mail-outline" size={19} color="#0B0F17" />
        <Text style={styles.buttonText}>
          {isEnglish ? 'Contact Me' : 'Kontakt aufnehmen'}
        </Text>
      </Pressable>

      <Text style={styles.note}>
        {isEnglish
          ? 'PDF versions in English and German will be added in the next stage.'
          : 'PDF-Versionen auf Englisch und Deutsch werden im nächsten Schritt hinzugefügt.'}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080808',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 60,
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
    marginBottom: 32,
  },
  profileCard: {
    backgroundColor: '#101010',
    borderColor: '#292929',
    borderWidth: 1,
    borderRadius: 12,
    padding: 27,
    alignItems: 'flex-start',
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: '#1B1B1B',
    borderWidth: 1,
    borderColor: '#444444',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  position: {
    color: GOLD,
    fontSize: 13,
    marginTop: 8,
    fontWeight: '700',
  },
  bio: {
    color: '#999999',
    fontSize: 13,
    lineHeight: 23,
    marginTop: 17,
    textAlign: 'left',
  },
  section: {
    marginTop: 38,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginBottom: 19,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  skill: {
    backgroundColor: '#151515',
    borderWidth: 1,
    borderColor: '#303030',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 6,
  },
  skillText: {
    color: '#CCCCCC',
    fontSize: 11,
    fontWeight: '600',
  },
  experienceItem: {
    backgroundColor: '#101010',
    borderWidth: 1,
    borderColor: '#292929',
    borderRadius: 10,
    padding: 20,
    marginBottom: 12,
  },
  experiencePeriod: {
    color: GOLD,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 10,
  },
  itemTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  itemDescription: {
    color: '#999999',
    fontSize: 13,
    lineHeight: 23,
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: 7,
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#080808',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  note: {
    color: '#666666',
    fontSize: 11,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 16,
  },
});
