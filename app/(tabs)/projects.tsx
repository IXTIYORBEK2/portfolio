
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

type Language = 'EN' | 'DE';

type Project = {
  number: string;
  title: string;
  category: string;
  description: Record<Language, string>;
  technologies: string[];
  icon: keyof typeof Ionicons.glyphMap;
  status: Record<Language, string>;
  github?: string;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'TilKurs',
    category: 'EDUCATION PLATFORM',
    description: {
      EN: 'A multilingual learning platform with English, German, Russian and Korean courses, structured lessons and language levels.',
      DE: 'Eine mehrsprachige Lernplattform mit Englisch-, Deutsch-, Russisch- und Koreanischkursen sowie strukturierten Lektionen.',
    },
    technologies: ['Next.js', 'React', 'JavaScript', 'CSS'],
    icon: 'school-outline',
    status: { EN: 'GitHub available', DE: 'GitHub verfügbar' },
    github: 'https://github.com/IXTIYORBEK2/tilkurs123',
  },
  {
    number: '02',
    title: 'VideoCreatorAI',
    category: 'AI VIDEO AUTOMATION',
    description: {
      EN: 'An AI-assisted video creation project designed to generate professional XAUUSD market analysis videos using trading data, chart visuals and voice narration.',
      DE: 'Ein KI-gestütztes Videoprojekt zur Erstellung professioneller XAUUSD-Marktanalysevideos mit Tradingdaten, Chartvisualisierungen und Sprachkommentaren.',
    },
    technologies: ['Python', 'MetaTrader 5', 'AI', 'Video Processing'],
    icon: 'videocam-outline',
    status: { EN: 'GitHub available', DE: 'GitHub verfügbar' },
    github: 'https://github.com/IXTIYORBEK2/videocreatorai',
  },
  {
    number: '03',
    title: 'IX CAPITAL MT5 Bot',
    category: 'TRADING AUTOMATION',
    description: {
      EN: 'A MetaTrader 5 automation project focused on market data, XAUUSD trading logic, ATR-based stop-loss calculations and risk management.',
      DE: 'Ein Automatisierungsprojekt für MetaTrader 5 mit Marktdaten, XAUUSD-Handelslogik, ATR-basierten Stop-Loss-Berechnungen und Risikomanagement.',
    },
    technologies: ['Python', 'MetaTrader 5', 'Pandas', 'Trading'],
    icon: 'trending-up-outline',
    status: { EN: 'Development project', DE: 'In Entwicklung' },
  },
  {
    number: '04',
    title: 'Tereder Bot',
    category: 'TELEGRAM AUTOMATION',
    description: {
      EN: 'A Telegram bot project with command handling, user interaction and automation features.',
      DE: 'Ein Telegram-Bot-Projekt mit Befehlsverarbeitung, Benutzerinteraktion und Automatisierungsfunktionen.',
    },
    technologies: ['Node.js', 'Telegram Bot API', 'JavaScript'],
    icon: 'paper-plane-outline',
    status: { EN: 'GitHub available', DE: 'GitHub verfügbar' },
    github: 'https://github.com/IXTIYORBEK2/tereder_bot',
  },
  {
    number: '05',
    title: 'Telegram Bot',
    category: 'BOT DEVELOPMENT',
    description: {
      EN: 'A bot built with user commands, ID information, activity features and administrator broadcast functionality.',
      DE: 'Ein Bot mit Benutzerbefehlen, ID-Informationen, Aktivitätsfunktionen und Administrator-Nachrichtenversand.',
    },
    technologies: ['Node.js', 'Express.js', 'Telegram API'],
    icon: 'chatbubbles-outline',
    status: { EN: 'GitHub available', DE: 'GitHub verfügbar' },
    github: 'https://github.com/IXTIYORBEK2/telegram-bot',
  },
  {
    number: '06',
    title: 'MySQL Database',
    category: 'DATABASE DEVELOPMENT',
    description: {
      EN: 'A database project focused on relational data structures, SQL queries and database operations.',
      DE: 'Ein Datenbankprojekt mit relationalen Datenstrukturen, SQL-Abfragen und Datenbankoperationen.',
    },
    technologies: ['MySQL', 'SQL', 'Database Design'],
    icon: 'server-outline',
    status: { EN: 'Repository link pending', DE: 'Repository-Link ausstehend' },
  },
  {
    number: '07',
    title: 'MySQL Admin',
    category: 'DATABASE MANAGEMENT',
    description: {
      EN: 'A database administration project focused on managing database structures and working with SQL.',
      DE: 'Ein Datenbankverwaltungsprojekt zur Verwaltung von Datenbankstrukturen und zur Arbeit mit SQL.',
    },
    technologies: ['MySQL', 'SQL', 'Administration'],
    icon: 'settings-outline',
    status: { EN: 'Repository link pending', DE: 'Repository-Link ausstehend' },
  },
  {
    number: '08',
    title: 'Expo Portfolio',
    category: 'MOBILE APPLICATION',
    description: {
      EN: 'A personal developer portfolio built with Expo and React Native, featuring a premium interface and multilingual content.',
      DE: 'Ein persönliches Entwicklerportfolio mit Expo und React Native, einer hochwertigen Benutzeroberfläche und mehrsprachigen Inhalten.',
    },
    technologies: ['Expo', 'React Native', 'TypeScript'],
    icon: 'phone-portrait-outline',
    status: { EN: 'Currently developing', DE: 'In Entwicklung' },
  },
];

const translations = {
  EN: {
    eyebrow: 'MY WORK',
    title: 'Selected Projects',
    subtitle: 'A collection of software projects, experiments and ideas built with technology.',
    total: 'PROJECTS',
    tech: 'TECH STACK',
    github: 'VIEW ON GITHUB',
    unavailable: 'REPOSITORY COMING SOON',
    contactTitle: 'Have a project in mind?',
    contactText: 'Let’s build something meaningful together.',
    contactButton: 'GET IN TOUCH',
    footer: 'DESIGNED & DEVELOPED BY IXTIYOR',
    home: 'HOME',
  },
  DE: {
    eyebrow: 'MEINE ARBEITEN',
    title: 'Ausgewählte Projekte',
    subtitle: 'Eine Sammlung von Softwareprojekten, Experimenten und Ideen.',
    total: 'PROJEKTE',
    tech: 'TECHNOLOGIEN',
    github: 'AUF GITHUB ANSEHEN',
    unavailable: 'REPOSITORY FOLGT',
    contactTitle: 'Haben Sie eine Projektidee?',
    contactText: 'Lassen Sie uns gemeinsam etwas Bedeutendes entwickeln.',
    contactButton: 'KONTAKT AUFNEHMEN',
    footer: 'ENTWICKELT VON IXTIYOR',
    home: 'STARTSEITE',
  },
};

export default function ProjectsScreen() {
  const [language, setLanguage] = useState<Language>('EN');
  const t = translations[language];

  const openGitHub = (url?: string) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  const openContact = () => {
    Linking.openURL('https://t.me/Neurorai');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080808" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.navbar}>
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>IX</Text>
            <View>
              <Text style={styles.logoName}>IXTIYOR</Text>
              <Text style={styles.logoCaption}>DEVELOPER PORTFOLIO</Text>
            </View>
          </View>

          <Pressable
            style={styles.languageButton}
            onPress={() =>
              setLanguage(language === 'EN' ? 'DE' : 'EN')
            }
          >
            <Ionicons name="globe-outline" size={16} color="#D6B56D" />
            <Text style={styles.languageText}>{language}</Text>
            <Ionicons name="chevron-down" size={14} color="#D6B56D" />
          </Pressable>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>
            <Text style={styles.eyebrowLine}>━━ </Text>
            {t.eyebrow}
          </Text>

          <Text style={styles.heroTitle}>
            {t.title.split(' ').slice(0, -1).join(' ')}{' '}
            <Text style={styles.goldText}>
              {t.title.split(' ').slice(-1)}
            </Text>
          </Text>

          <Text style={styles.heroDescription}>{t.subtitle}</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>08</Text>
              <Text style={styles.statLabel}>{t.total}</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.stat}>
              <Text style={styles.statNumber}>05+</Text>
              <Text style={styles.statLabel}>TECHNOLOGIES</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>01 / PORTFOLIO</Text>
          <View style={styles.sectionLine} />
        </View>

        {projects.map((project) => (
          <View key={project.number} style={styles.projectCard}>
            <LinearGradient
              colors={['#171717', '#101010', '#0D0D0D']}
              style={styles.cardGradient}
            >
              <View style={styles.cardTop}>
                <Text style={styles.projectNumber}>{project.number}</Text>
                <View style={styles.projectIcon}>
                  <Ionicons
                    name={project.icon}
                    size={23}
                    color="#D6B56D"
                  />
                </View>
              </View>

              <Text style={styles.category}>{project.category}</Text>
              <Text style={styles.projectTitle}>{project.title}</Text>
              <Text style={styles.projectDescription}>
                {project.description[language]}
              </Text>

              <View style={styles.techHeader}>
                <Text style={styles.techLabel}>{t.tech}</Text>
              </View>

              <View style={styles.techContainer}>
                {project.technologies.map((tech) => (
                  <View key={tech} style={styles.techTag}>
                    <Text style={styles.techText}>{tech}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.cardBottom}>
                <View style={styles.statusContainer}>
                  <View
                    style={[
                      styles.statusDot,
                      project.github
                        ? styles.statusAvailable
                        : styles.statusPending,
                    ]}
                  />
                  <Text style={styles.statusText}>
                    {project.status[language]}
                  </Text>
                </View>

                {project.github ? (
                  <Pressable
                    style={styles.githubButton}
                    onPress={() => openGitHub(project.github)}
                  >
                    <Ionicons
                      name="logo-github"
                      size={16}
                      color="#D6B56D"
                    />
                    <Text style={styles.githubButtonText}>
                      {t.github}
                    </Text>
                    <Ionicons
                      name="arrow-up-right-box"
                      size={15}
                      color="#D6B56D"
                    />
                  </Pressable>
                ) : (
                  <View style={styles.pendingButton}>
                    <Ionicons
                      name="time-outline"
                      size={15}
                      color="#777"
                    />
                    <Text style={styles.pendingText}>
                      {t.unavailable}
                    </Text>
                  </View>
                )}
              </View>
            </LinearGradient>
          </View>
        ))}

        <LinearGradient
          colors={['#211C12', '#12110E', '#101010']}
          style={styles.contactCard}
        >
          <Ionicons name="chatbox-ellipses-outline" size={30} color="#D6B56D" />
          <Text style={styles.contactTitle}>{t.contactTitle}</Text>
          <Text style={styles.contactDescription}>{t.contactText}</Text>

          <Pressable style={styles.contactButton} onPress={openContact}>
            <Text style={styles.contactButtonText}>
              {t.contactButton}
            </Text>
            <Ionicons name="arrow-forward" size={17} color="#080808" />
          </Pressable>
        </LinearGradient>

        <View style={styles.footer}>
          <Text style={styles.footerLogo}>IX.</Text>
          <Text style={styles.footerText}>{t.footer}</Text>
          <Text style={styles.footerCopyright}>© 2026</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080808',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 65,
    width: '100%',
    maxWidth: 1000,
    alignSelf: 'center',
  },
  navbar: {
    paddingTop: 22,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: -2,
  },
  logoName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },
  logoCaption: {
    color: '#777777',
    fontSize: 8,
    letterSpacing: 1.5,
    marginTop: 3,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderColor: '#303030',
    borderRadius: 30,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  languageText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  hero: {
    paddingTop: 65,
    paddingBottom: 55,
  },
  eyebrow: {
    color: '#AAAAAA',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3,
    marginBottom: 20,
  },
  eyebrowLine: {
    color: '#D6B56D',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 46,
    fontWeight: '800',
    letterSpacing: -2.5,
    lineHeight: 55,
  },
  goldText: {
    color: '#D6B56D',
  },
  heroDescription: {
    color: '#929292',
    fontSize: 14,
    lineHeight: 24,
    marginTop: 20,
    maxWidth: 430,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 38,
    gap: 28,
  },
  stat: {
    gap: 6,
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -1,
  },
  statLabel: {
    color: '#777777',
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: '700',
  },
  statDivider: {
    width: 1,
    height: 38,
    backgroundColor: '#303030',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 22,
  },
  sectionTitle: {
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
  projectCard: {
    borderWidth: 1,
    borderColor: '#292929',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 14,
    backgroundColor: '#101010',
  },
  cardGradient: {
    padding: 25,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 27,
  },
  projectNumber: {
    color: '#777777',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  projectIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#1C1C1C',
    borderWidth: 1,
    borderColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  category: {
    color: '#D6B56D',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 11,
  },
  projectTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  projectDescription: {
    color: '#929292',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 13,
    maxWidth: 650,
  },
  techHeader: {
    marginTop: 25,
    marginBottom: 12,
  },
  techLabel: {
    color: '#777777',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  techTag: {
    backgroundColor: '#181818',
    borderWidth: 1,
    borderColor: '#303030',
    borderRadius: 6,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  techText: {
    color: '#BBBBBB',
    fontSize: 10,
    fontWeight: '600',
  },
  cardBottom: {
    borderTopWidth: 1,
    borderTopColor: '#292929',
    marginTop: 23,
    paddingTop: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 13,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
  },
  statusAvailable: {
    backgroundColor: '#D6B56D',
  },
  statusPending: {
    backgroundColor: '#777777',
  },
  statusText: {
    color: '#888888',
    fontSize: 10,
  },
  githubButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderWidth: 1,
    borderColor: '#383838',
    borderRadius: 7,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  githubButtonText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  pendingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 9,
  },
  pendingText: {
    color: '#777777',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  contactCard: {
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 27,
    marginTop: 25,
    alignItems: 'flex-start',
  },
  contactTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 19,
    letterSpacing: -0.7,
  },
  contactDescription: {
    color: '#999999',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 10,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 7,
    paddingHorizontal: 17,
    paddingVertical: 13,
    marginTop: 22,
  },
  contactButtonText: {
    color: '#080808',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 45,
    gap: 9,
  },
  footerLogo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
  },
  footerText: {
    color: '#777777',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  footerCopyright: {
    color: '#555555',
    fontSize: 10,
    marginTop: 5,
  },
});
