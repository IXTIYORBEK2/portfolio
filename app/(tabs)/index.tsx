
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import GitHubDashboard from '../../components/GitHubDashboard';
import { useLanguage } from '../../contexts/LanguageContext';

const GOLD = '#D9B36C';
const BG = '#090B10';

const content = {
  EN: {
    available: 'AVAILABLE FOR OPPORTUNITIES',
    greeting: "HELLO, I'M",
    role: 'Frontend Developer',
    description:
      'I build modern digital experiences through clean code, thoughtful design and innovative technology.',
    projects: 'Explore My Work',
    aboutLabel: '01 — INTRODUCTION',
    aboutTitle: 'About Me',
    about:
      "I'm Ixtiyor Tolipov, a developer passionate about building elegant, functional and user-focused digital products. I believe great technology begins with great ideas.",
    skillsLabel: '02 — EXPERTISE',
    skillsTitle: 'My Tech Stack',
    projectsLabel: '03 — SELECTED WORK',
    projectsTitle: 'Featured Projects',
    projectButton: 'View All Projects',
    contactLabel: '04 — LET’S CONNECT',
    contactTitle: 'Have a project in mind?',
    contactDescription:
      "Let's turn your idea into something extraordinary.",
    contactButton: 'Get In Touch',
    footer: 'DESIGNED & DEVELOPED BY IXTiyor',
  },
  DE: {
    available: 'OFFEN FÜR NEUE MÖGLICHKEITEN',
    greeting: 'HALLO, ICH BIN',
    role: 'Frontend-Entwickler',
    description:
      'Ich entwickle moderne digitale Erlebnisse mit sauberem Code, durchdachtem Design und innovativer Technologie.',
    projects: 'Meine Projekte',
    aboutLabel: '01 — VORSTELLUNG',
    aboutTitle: 'Über mich',
    about:
      'Ich bin Ixtiyor Tolipov. Meine Leidenschaft ist die Entwicklung eleganter, funktionaler und benutzerfreundlicher digitaler Produkte. Gute Technologie beginnt mit guten Ideen.',
    skillsLabel: '02 — KOMPETENZEN',
    skillsTitle: 'Meine Technologien',
    projectsLabel: '03 — AUSGEWÄHLTE ARBEITEN',
    projectsTitle: 'Meine Projekte',
    projectButton: 'Alle Projekte ansehen',
    contactLabel: '04 — KONTAKT',
    contactTitle: 'Haben Sie ein Projekt?',
    contactDescription:
      'Lassen Sie uns Ihre Idee gemeinsam verwirklichen.',
    contactButton: 'Kontakt aufnehmen',
    footer: 'DESIGNED & DEVELOPED BY IXTiyor',
  },
};

const skills = [
  { name: 'React', icon: 'logo-react' as const },
  { name: 'Next.js', icon: 'code-slash-outline' as const },
  { name: 'JavaScript', icon: 'logo-javascript' as const },
  { name: 'TypeScript', icon: 'code-outline' as const },
  { name: 'HTML & CSS', icon: 'logo-html5' as const },
  { name: 'Tailwind CSS', icon: 'color-palette-outline' as const },
  { name: 'Git', icon: 'git-branch-outline' as const },
  { name: 'React Native', icon: 'phone-portrait-outline' as const },
];

export default function HomeScreen() {
  const { language, setLanguage } = useLanguage();

  const activeLanguage = language === 'en' ? 'EN' : 'DE';
  const t = content[activeLanguage];

  const fade = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(35)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 1100,
        useNativeDriver: true,
      }),
      Animated.timing(translate, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, translate]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* NAVBAR */}

        <View style={styles.navbar}>
          <Text style={styles.logo}>
            IX<Text style={styles.logoDot}>.</Text>
          </Text>

          <Pressable
            style={styles.languageButton}
            onPress={() =>
              setLanguage(language === 'en' ? 'de' : 'en')
            }
          >
            <Ionicons name="globe-outline" size={16} color={GOLD} />
            <Text style={styles.languageText}>
              {language.toUpperCase()} / {language === 'en' ? 'DE' : 'EN'}
            </Text>
            <Ionicons name="chevron-down" size={13} color="#A4A8B3" />
          </Pressable>
        </View>

        {/* HERO */}

        <Animated.View
          style={{
            opacity: fade,
            transform: [{ translateY: translate }],
          }}
        >
          <LinearGradient
            colors={['#202637', '#111620', '#090B10']}
            style={styles.hero}
          >
            <View style={styles.heroTop}>
              <View style={styles.availability}>
                <View style={styles.dot} />
                <Text style={styles.availabilityText}>
                  {t.available}
                </Text>
              </View>
              <Text style={styles.heroNumber}>01 / 04</Text>
            </View>

            <View style={styles.avatar}>
              <LinearGradient
                colors={['#E5C58A', '#98713B']}
                style={styles.avatarGradient}
              >
                <Text style={styles.avatarText}>IX</Text>
              </LinearGradient>
            </View>

            <Text style={styles.eyebrow}>{t.greeting}</Text>

            <Text style={styles.name}>
              Ixtiyor{' '}
              <Text style={styles.nameGold}>Tolipov.</Text>
            </Text>

            <Text style={styles.role}>{t.role}</Text>

            <Text style={styles.heroDescription}>
              {t.description}
            </Text>

            <Pressable
              style={styles.mainButton}
              onPress={() => router.push('/projects')}
            >
              <Text style={styles.mainButtonText}>
                {t.projects}
              </Text>
              <Ionicons
                name="arrow-up-right-box"
                size={20}
                color="#101010"
              />
            </Pressable>

            <View style={styles.heroBottom}>
              <Text style={styles.heroBottomText}>
                BASED IN UZBEKISTAN
              </Text>
              <Text style={styles.heroBottomText}>
                OPEN TO THE WORLD ↗
              </Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* ABOUT */}

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t.aboutLabel}</Text>
          <Text style={styles.sectionTitle}>{t.aboutTitle}</Text>
          <Text style={styles.paragraph}>{t.about}</Text>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>NAME</Text>
            <Text style={styles.infoValue}>Ixtiyor Tolipov</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>SPECIALITY</Text>
            <Text style={styles.infoValue}>Frontend Development</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>FOCUS</Text>
            <Text style={styles.infoValue}>Web & Mobile</Text>
          </View>
        </View>

        {/* SKILLS */}

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t.skillsLabel}</Text>
          <Text style={styles.sectionTitle}>{t.skillsTitle}</Text>

          <View style={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <View key={skill.name} style={styles.skillCard}>
                <Text style={styles.skillNumber}>
                  0{index + 1}
                </Text>

                <Ionicons
                  name={skill.icon}
                  size={26}
                  color={GOLD}
                />

                <Text style={styles.skillName}>{skill.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* GITHUB DASHBOARD */}

        <View style={{ paddingHorizontal: 23 }}>
          <GitHubDashboard />
        </View>

        {/* PROJECTS */}

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t.projectsLabel}</Text>
          <Text style={styles.sectionTitle}>{t.projectsTitle}</Text>

          <LinearGradient
            colors={['#252C3B', '#151A25']}
            style={styles.projectCard}
          >
            <Ionicons name="layers-outline" size={34} color={GOLD} />

            <Text style={styles.projectName}>
              Language Learning Platform
            </Text>

            <Text style={styles.projectTech}>
              NEXT.JS · REACT · WEB
            </Text>

            <Text style={styles.projectDescription}>
              A multilingual learning platform designed
              for structured language education.
            </Text>

            <Pressable
              onPress={() => router.push('/projects')}
              style={styles.projectLink}
            >
              <Text style={styles.projectLinkText}>
                {t.projectButton}
              </Text>
              <Ionicons name="arrow-forward" size={18} color={GOLD} />
            </Pressable>
          </LinearGradient>

          <Pressable
            style={styles.secondaryButton}
            onPress={() => router.push('/projects')}
          >
            <Text style={styles.secondaryButtonText}>
              {t.projectButton}
            </Text>
            <Ionicons name="open-outline" size={18} color={GOLD} />
          </Pressable>
        </View>
                  
{/* PROFESSIONAL EXPERTISE */}

<View style={styles.section}>
  <Text style={styles.sectionLabel}>
    03 — {language === 'en'
      ? 'PROFESSIONAL EXPERTISE'
      : 'PROFESSIONELLE EXPERTISE'}
  </Text>

  <Text style={styles.sectionTitle}>
    {language === 'en'
      ? 'Beyond Development'
      : 'Mehr als Entwicklung'}
  </Text>

  <Text style={styles.paragraph}>
    {language === 'en'
      ? 'My interests extend beyond frontend development into backend engineering, scientific research and financial markets.'
      : 'Meine Interessen gehen über Frontend-Entwicklung hinaus und umfassen Backend-Engineering, wissenschaftliche Forschung und Finanzmärkte.'}
  </Text>

  {[
    {
      icon: 'server-outline' as const,
      number: '01',
      title: 'Node.js Development',
      description: language === 'en'
        ? 'Backend systems, Express.js, REST APIs and Telegram Bots.'
        : 'Backend-Systeme, Express.js, REST-APIs und Telegram-Bots.',
      route: '/nodejs',
    },
    {
      icon: 'flask-outline' as const,
      number: '02',
      title: 'Scientific Research',
      description: language === 'en'
        ? 'Scientific publications, research projects and innovation.'
        : 'Wissenschaftliche Publikationen, Forschungsprojekte und Innovation.',
      route: '/research',
    },
    {
      icon: 'trending-up-outline' as const,
      number: '03',
      title: 'Trading & Financial Markets',
      description: language === 'en'
        ? 'XAUUSD, BTC, ETH, market analysis and risk management.'
        : 'XAUUSD, BTC, ETH, Marktanalyse und Risikomanagement.',
      route: '/trading',
    },
  ].map((item) => (
    <Pressable
      key={item.number}
      style={styles.expertiseCard}
      onPress={() => router.push(item.route as any)}
    >
      <View style={styles.expertiseTop}>
        <Ionicons name={item.icon} size={28} color={GOLD} />
        <Text style={styles.expertiseNumber}>
          {item.number} / 03
        </Text>
      </View>

      <Text style={styles.expertiseTitle}>
        {item.title}
      </Text>

      <Text style={styles.expertiseDescription}>
        {item.description}
      </Text>

      <View style={styles.expertiseLink}>
        <Text style={styles.expertiseLinkText}>
          {language === 'en' ? 'EXPLORE MORE' : 'MEHR ERFAHREN'}
        </Text>
        <Ionicons name="arrow-forward" size={18} color={GOLD} />
      </View>
    </Pressable>
  ))}
</View>


            

        {/* CONTACT */}

        <LinearGradient
          colors={['#D9B36C', '#A77B3E']}
          style={styles.contactCard}
        >
          <Text style={styles.contactLabel}>{t.contactLabel}</Text>
          <Text style={styles.contactTitle}>{t.contactTitle}</Text>

          <Text style={styles.contactDescription}>
            {t.contactDescription}
          </Text>

          <Pressable
            style={styles.contactButton}
            onPress={() => router.push('/explore')}
          >
            <Text style={styles.contactButtonText}>
              {t.contactButton}
            </Text>
            <Ionicons
              name="open-outline"
              size={19}
              color="#111111"
            />
          </Pressable>
        </LinearGradient>

        {/* FOOTER */}

        <View style={styles.footer}>
          <Text style={styles.footerLogo}>IX.</Text>
          <Text style={styles.footerText}>{t.footer}</Text>

          <Text style={styles.copyright}>
            © 2026 Ixtiyor Tolipov. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({


expertiseCard: {
  backgroundColor: '#151A24',
  borderWidth: 1,
  borderColor: '#303746',
  borderRadius: 16,
  padding: 20,
  marginTop: 15,
},
expertiseTop: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},
expertiseNumber: {
  color: '#737F91',
  fontSize: 10,
  letterSpacing: 2,
},
expertiseTitle: {
  color: '#FFFFFF',
  fontSize: 18,
  fontWeight: '800',
  marginTop: 23,
},
expertiseDescription: {
  color: '#A8B0BF',
  fontSize: 12,
  lineHeight: 22,
  marginTop: 10,
},
expertiseLink: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderTopWidth: 1,
  borderTopColor: '#303746',
  marginTop: 19,
  paddingTop: 15,
},
expertiseLinkText: {
  color: GOLD,
  fontSize: 10,
  fontWeight: '800',
  letterSpacing: 1,
},




  root: {
    flex: 1,
    backgroundColor: BG,
  },
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 35,
  },
  navbar: {
    height: 76,
    paddingHorizontal: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -2,
  },
  logoDot: {
    color: GOLD,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#171C27',
    borderWidth: 1,
    borderColor: '#30394A',
    borderRadius: 30,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  languageText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  hero: {
    marginHorizontal: 13,
    padding: 24,
    paddingTop: 27,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#343D4E',
    overflow: 'hidden',
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  availability: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#61CF91',
  },
  availabilityText: {
    color: '#B9C0CD',
    fontSize: 9,
    letterSpacing: 1,
  },
  heroNumber: {
    color: '#727E91',
    fontSize: 10,
  },
  avatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    padding: 3,
    borderWidth: 1,
    borderColor: GOLD,
    marginTop: 48,
    marginBottom: 27,
  },
  avatarGradient: {
    flex: 1,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#17130D',
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: -2,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '700',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 37,
    fontWeight: '900',
    marginTop: 12,
    letterSpacing: -1.5,
  },
  nameGold: {
    color: GOLD,
  },
  role: {
    color: '#D5D9E1',
    fontSize: 17,
    marginTop: 10,
  },
  heroDescription: {
    color: '#A7B0BF',
    fontSize: 14,
    lineHeight: 24,
    marginTop: 21,
  },
  mainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    gap: 15,
    backgroundColor: GOLD,
    paddingHorizontal: 18,
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 26,
  },
  mainButtonText: {
    color: '#101010',
    fontSize: 13,
    fontWeight: '800',
  },
  heroBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#3A4353',
    marginTop: 36,
    paddingTop: 18,
  },
  heroBottomText: {
    color: '#818B9D',
    fontSize: 8,
    letterSpacing: 1,
  },
  section: {
    marginTop: 49,
    paddingHorizontal: 23,
  },
  sectionLabel: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '800',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: -0.8,
    marginTop: 13,
    marginBottom: 17,
  },
  paragraph: {
    color: '#A8B0BF',
    fontSize: 14,
    lineHeight: 26,
  },
  divider: {
    height: 1,
    backgroundColor: '#303746',
    marginVertical: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 17,
  },
  infoLabel: {
    color: '#747F91',
    fontSize: 9,
    letterSpacing: 1,
  },
  infoValue: {
    color: '#E4E7EC',
    fontSize: 11,
    fontWeight: '600',
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 11,
  },
  skillCard: {
    width: '48%',
    minHeight: 116,
    backgroundColor: '#151A24',
    borderWidth: 1,
    borderColor: '#303746',
    borderRadius: 13,
    padding: 14,
    justifyContent: 'space-between',
  },
  skillNumber: {
    color: '#727D8F',
    fontSize: 9,
  },
  skillName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 10,
  },
  projectCard: {
    padding: 23,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#3B4559',
  },
  projectName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 22,
  },
  projectTech: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 12,
  },
  projectDescription: {
    color: '#AAB2C0',
    fontSize: 13,
    lineHeight: 23,
    marginTop: 14,
  },
  projectLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#40495A',
    marginTop: 24,
    paddingTop: 18,
  },
  projectLinkText: {
    color: GOLD,
    fontSize: 12,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: GOLD,
    borderRadius: 10,
    padding: 16,
    marginTop: 14,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  contactCard: {
    marginHorizontal: 16,
    marginTop: 53,
    borderRadius: 19,
    padding: 24,
  },
  contactLabel: {
    color: '#302311',
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '900',
  },
  contactTitle: {
    color: '#15110A',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 18,
  },
  contactDescription: {
    color: '#352A1C',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 12,
  },
  contactButton: {
    backgroundColor: '#151515',
    borderRadius: 10,
    padding: 15,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    marginTop: 43,
    paddingTop: 25,
    borderTopWidth: 1,
    borderTopColor: '#29303C',
    marginHorizontal: 22,
    gap: 10,
  },
  footerLogo: {
    color: GOLD,
    fontSize: 31,
    fontWeight: '900',
  },
  footerText: {
    color: '#AEB5C1',
    fontSize: 9,
    letterSpacing: 1.2,
  },
  copyright: {
    color: '#697386',
    fontSize: 10,
    marginTop: 5,
    textAlign: 'center',
  },
});
