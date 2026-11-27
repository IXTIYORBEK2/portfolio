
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
    marginBottom: 28,
  },
  profileCard: {
    backgroundColor: '#141B27',
    borderColor: '#30384A',
    borderWidth: 1,
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#D6A84F22',
    borderWidth: 1,
    borderColor: GOLD,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  avatarText: {
    color: GOLD,
    fontSize: 25,
    fontWeight: '900',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
  },
  position: {
    color: GOLD,
    fontSize: 14,
    marginTop: 7,
    fontWeight: '700',
  },
  bio: {
    color: '#A6ADBA',
    fontSize: 13,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 18,
  },
  section: {
    marginTop: 28,
  },
  sectionTitle: {
    color: GOLD,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 15,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  skill: {
    backgroundColor: '#141B27',
    borderWidth: 1,
    borderColor: '#30384A',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 9,
  },
  skillText: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '600',
  },
  itemTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 7,
  },
  itemDescription: {
    color: '#A6ADBA',
    fontSize: 13,
    lineHeight: 23,
  },
  button: {
    backgroundColor: GOLD,
    borderRadius: 12,
    padding: 16,
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#0B0F17',
    fontSize: 14,
    fontWeight: '900',
  },
  note: {
    color: '#777F8E',
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 16,
  },
});
