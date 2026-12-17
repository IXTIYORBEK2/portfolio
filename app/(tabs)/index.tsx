import WinterForestBackground from '../../components/WinterForestBackground';
import Snowfall from '../../components/Snowfall';
import FrostBottom from '../../components/FrostBottom';
import LiquidMercury from '../../components/LiquidMercury';
import { useRouter } from 'expo-router';
import { useFocusEffect } from 'expo-router';
const scrollRef = useRef<ScrollView>(null);
import { useCallback, useRef } from 'react';
const router = useRouter();
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';


import GitHubDashboard from '../../components/GitHubDashboard';
import { useLanguage } from '../../contexts/LanguageContext';

const BG = '#050505';
const WHITE = '#F5F5F5';
const MUTED = '#929292';

const content = {
  EN: {
    available: 'AVAILABLE FOR OPPORTUNITIES',
    greeting: 'INDEPENDENT DEVELOPER',
    line1: 'Technology.',
    line2: 'Beyond limits.',
    description:
      'Ixtiyor Tolipov вЂ” Frontend Developer creating digital experiences with React, Next.js and emerging technologies.',
    explore: 'EXPLORE MY WORK',
    aboutLabel: '01 / ABOUT',
    aboutTitle: 'Ideas into reality.',
    about:
      'I build elegant, functional and user-focused digital products. My interests extend into AI, backend engineering, scientific research and financial technology.',
    skillsLabel: '02 / EXPERTISE',
    skillsTitle: 'Tools of creation.',
    projectsLabel: '03 / SELECTED WORK',
    projectsTitle: 'Selected projects.',
    projectName: 'Language Learning Platform',
    projectDescription:
      'A multilingual learning platform designed for structured language education.',
    projectButton: 'DISCOVER PROJECTS',
    expertiseLabel: '04 / BEYOND DEVELOPMENT',
    expertiseTitle: 'Explore other worlds.',
    contactLabel: '05 / CONTACT',
    contactTitle: 'Have an idea?',
    contactDescription:
      "Let's build something meaningful together.",
    contactButton: 'GET IN TOUCH',
    footer: 'DESIGNED & DEVELOPED BY IXTiyor',
    name: 'NAME',
    specialty: 'SPECIALITY',
    focus: 'FOCUS',
    location: 'LOCATION',
    web: 'Web & Mobile',
    uzbekistan: 'Uzbekistan',
  },
  DE: {
    available: 'OFFEN FГњR NEUE MГ–GLICHKEITEN',
    greeting: 'UNABHГ„NGIGER ENTWICKLER',
    line1: 'Technologie.',
    line2: 'Ohne Grenzen.',
    description:
      'Ixtiyor Tolipov вЂ” Frontend-Entwickler fГјr digitale Erlebnisse mit React, Next.js und innovativen Technologien.',
    explore: 'MEINE PROJEKTE',
    aboutLabel: '01 / ГњBER MICH',
    aboutTitle: 'Ideen werden RealitГ¤t.',
    about:
      'Ich entwickle elegante, funktionale und benutzerorientierte digitale Produkte. Meine Interessen umfassen KI, Backend-Entwicklung, Forschung und Finanztechnologie.',
    skillsLabel: '02 / KOMPETENZEN',
    skillsTitle: 'Werkzeuge der Entwicklung.',
    projectsLabel: '03 / AUSGEWГ„HLTE ARBEITEN',
    projectsTitle: 'Projekte.',
    projectName: 'Sprachlernplattform',
    projectDescription:
      'Eine mehrsprachige Plattform fГјr strukturiertes Sprachenlernen.',
    projectButton: 'PROJEKTE ENTDECKEN',
    expertiseLabel: '04 / WEITERE BEREICHE',
    expertiseTitle: 'Neue Welten entdecken.',
    contactLabel: '05 / KONTAKT',
    contactTitle: 'Haben Sie eine Idee?',
    contactDescription:
      'Lassen Sie uns gemeinsam etwas Bedeutendes schaffen.',
    contactButton: 'KONTAKT AUFNEHMEN',
    footer: 'DESIGNED & DEVELOPED BY IXTiyor',
    name: 'NAME',
    specialty: 'FACHGEBIET',
    focus: 'FOKUS',
    location: 'STANDORT',
    web: 'Web & Mobile',
    uzbekistan: 'Usbekistan',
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
  const { width } = useWindowDimensions();

  const isWide = width > 760;
  const isSmall = width < 380;

  const activeLanguage = language === 'en' ? 'EN' : 'DE';
  const t = content[activeLanguage];

  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(35)).current;
  const rotation = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;

 useFocusEffect(
  useCallback(() => {
    fade.setValue(0);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    rise.setValue(35);
    rotation.setValue(0);
    float.setValue(0);

    const intro = Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 1100,
        useNativeDriver: false,
      }),
      Animated.timing(rise, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]);

    const spin = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 18000,
        useNativeDriver: true,
      })
    );

    const floating = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -12,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 12,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    );

    intro.start();
    spin.start();
    floating.start();

    return () => {
      intro.stop();
      spin.stop();
      floating.stop();
    };
  }, [fade, rise, rotation, float])
);

    const spin = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 18000,
        useNativeDriver: true,
      })
    );

    const floating = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -12,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 12,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    );
useFocusEffect(
  useCallback(() => {
    fade.setValue(0);
    rise.setValue(35);
    rotation.setValue(0);
    float.setValue(0);

    const intro = Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 1100,
        useNativeDriver: false,
      }),
      Animated.timing(rise, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]);

    const spin = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 18000,
        useNativeDriver: true,
      })
    );

    const floating = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -12,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 12,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    );

    intro.start();
    spin.start();
    floating.start();

    return () => {
      intro.stop();
      spin.stop();
      floating.stop();
    };
  }, [fade, rise, rotation, float])
);

const spinValue = rotation.interpolate({
  inputRange: [0, 1],
  outputRange: ['0deg', '360deg'],
});

const reverseSpin = rotation.interpolate({
  inputRange: [0, 1],
  outputRange: ['360deg', '0deg'],
});

  const expertise = [
    {
      icon: 'server-outline' as const,
      number: '01',
      title: 'Node.js Development',
      description:
        'Backend systems, Express.js, REST APIs and Telegram Bots.',
      route: '/nodejs',
    },
    {
      icon: 'flask-outline' as const,
      number: '02',
      title: 'Scientific Research',
      description:
        'Scientific publications, research projects and innovation.',
      route: '/research',
    },
    {
      icon: 'trending-up-outline' as const,
      number: '03',
      title: 'Trading & Financial Markets',
      description:
        'XAUUSD, BTC, ETH, market analysis and risk management.',
      route: '/trading',
    },
  ];

  return (
    
  <View style={styles.root}>
    {/* Faqat Home sahifasining qishki foni */}
    <WinterForestBackground />

    <StatusBar barStyle="light-content" backgroundColor={BG} />

    <ScrollView
      ref={scrollRef}
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* NAVIGATION */}

      <View style={[styles.navbar, isWide && styles.navbarWide]}>
        <Pressable onPress={() => window.location.assign('/')}>
          <Text style={styles.logo}>
            NEURORAI<Text style={styles.logoDot}>.</Text>
          </Text>
        </Pressable>


  <View style={styles.navLinks}>
  <Pressable onPress={() => router.navigate('/(tabs)')}>
    <Text style={styles.navLink}>Home</Text>
  </Pressable>

  <Pressable onPress={() => router.navigate('/experience')}>
    <Text style={styles.navLink}>EXPERIENCE</Text>
  </Pressable>

  <Pressable onPress={() => router.navigate('/explore')}>
    <Text style={styles.navLink}>CONTACT</Text>
  </Pressable>
</View>
<Pressable onPress={() => router.navigate('/explore')}>
            <Ionicons name="globe-outline" size={15} color={WHITE} />
            <Text style={styles.languageText}>
              {language.toUpperCase()}
            </Text>
          </Pressable>
        </View>

        {/* HERO */}

        <Animated.View
          style={[
            styles.hero,
            isWide && styles.heroWide,
            {
              opacity: fade,
              transform: [{ translateY: rise }],
            },
          ]} />
          <View style={[styles.heroText, isWide && styles.heroTextWide]}>
            <View style={styles.availability}>
              <View style={styles.statusDot} />
              <Text style={styles.availabilityText}>
                {t.available}
              </Text>
            </View>

            <Text style={styles.eyebrow}>{t.greeting}</Text>

            <Text
              style={[
                styles.heroTitle,
                isSmall && styles.heroTitleSmall,
                isWide && styles.heroTitleWide,
              ]}
            >
              {t.line1}
            </Text>

            <Text
              style={[
                styles.heroTitleItalic,
                isSmall && styles.heroTitleSmall,
                isWide && styles.heroTitleWide,
              ]}
            >
              {t.line2}
            </Text>

            <Text style={styles.heroDescription}>
              {t.description}
            </Text>

            <Pressable
              style={styles.mainButton}
              onPress={() => router.navigate('/projects')}
            >
              <Text style={styles.mainButtonText}>{t.explore}</Text>
             
            </Pressable>

            <Text style={styles.heroMeta}>
              REACT В· NEXT.JS В· AI В· TECHNOLOGY
            </Text>
          </View>

          {/* LIQUID CHROME OBJECT */}

{/* LIQUID CHROME OBJECT */}
<View style={styles.orbStage}>
  <LiquidMercury />
</View>
        {/* ABOUT */}

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t.aboutLabel}</Text>
          <Text style={styles.sectionTitle}>{t.aboutTitle}</Text>
          <Text style={styles.paragraph}>{t.about}</Text>

          <View style={styles.divider} />

          {[
            [t.name, 'Ixtiyor Tolipov'],
            [t.specialty, 'Frontend Development'],
            [t.focus, t.web],
            [t.location, t.uzbekistan],
          ].map(([label, value]) => (
            <View style={styles.infoRow} key={label}>
              <Text style={styles.infoLabel}>{label}</Text>
              <Text style={styles.infoValue}>{value}</Text>
            </View>
          ))}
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
                  size={25}
                  color="#B9DDF5"
                />
                <Text style={styles.skillName}>{skill.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* GITHUB */}

        <View style={styles.githubSection}>
          <GitHubDashboard />
        </View>

        {/* PROJECTS */}

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t.projectsLabel}</Text>
          <Text style={styles.sectionTitle}>{t.projectsTitle}</Text>

          <View style={styles.projectCard}>
            <View style={styles.projectIcon}>
              <Ionicons
                name="layers-outline"
                size={29}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.projectName}>{t.projectName}</Text>

            <Text style={styles.projectTech}>
              NEXT.JS В· REACT В· WEB
            </Text>

            <Text style={styles.projectDescription}>
              {t.projectDescription}
            </Text>

            <Pressable
              style={styles.projectLink}
              onPress={() => router.navigate('/projects')}
            >
              <Text style={styles.projectLinkText}>
                {t.projectButton}
              </Text>
             
            </Pressable>
          </View>
        </View>

        {/* PROFESSIONAL EXPERTISE */}

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t.expertiseLabel}</Text>
          <Text style={styles.sectionTitle}>{t.expertiseTitle}</Text>

          {expertise.map((item) => (
            <Pressable
              key={item.number}
              style={styles.expertiseCard}
              onPress={() => 	router.navigate(item.route as any)}
            >
              <View style={styles.expertiseTop}>
                <Ionicons
                  name={item.icon}
                  size={25}
                  color="#DADADA"
                />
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
                  EXPLORE MORE
                </Text>
               
              </View>
            </Pressable>
          ))}
        </View>

        {/* CONTACT */}

        <View style={styles.contactCard}>
          <Text style={styles.sectionLabel}>{t.contactLabel}</Text>
          <Text style={styles.contactTitle}>{t.contactTitle}</Text>
          <Text style={styles.contactDescription}>
            {t.contactDescription}
          </Text>

          <Pressable
            style={styles.contactButton}
            onPress={() => 	router.navigate('/explore')}
          >
            <Text style={styles.contactButtonText}>
              {t.contactButton}
            </Text>
           
          </Pressable>
        </View>

        {/* FOOTER */}

        <View style={styles.footer}>
          <Text style={styles.footerLogo}>NEURORAI.</Text>
          <Text style={styles.footerText}>{t.footer}</Text>
          <Text style={styles.copyright}>
            В© 2026 Ixtiyor Tolipov. All rights reserved.
          </Text>
        </View>
        </ScrollView>

      <Snowfall />
      <FrostBottom />
    </View>
  );
}

const styles = StyleSheet.create({
 root: {
  flex: 1,
    backgroundColor: 'transparent',
},
  container: {
    flex: 1,
    
  },
  content: {
    paddingBottom: 45,
  },

  /* NAVIGATION */

  navbar: {
    minHeight: 76,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#1B1B1B',
  
  },
  navbarWide: {
    paddingHorizontal: 55,
  },
  logo: {
    color: WHITE,
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: -1,
  },
  logoDot: {
    color: '#888888',
  },
  navLinks: {
    display: 'none',
    flexDirection: 'row',
    gap: 27,
    alignItems: 'center',
  },
  navLink: {
    color: '#999999',
    fontSize: 9,
    letterSpacing: 1.3,
    fontWeight: '600',
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 30,
  },
  languageText: {
    color: WHITE,
    fontSize: 10,
    fontWeight: '700',
  },

  /* HERO */

  hero: {
    paddingTop: 30,
    paddingHorizontal: 20,
  },
  heroWide: {
    maxWidth: 1250,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 55,
    paddingTop: 60,
    paddingBottom: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 570,
  },
  heroText: {
    width: '100%',
    padding:10,
    backgroundColor: 'rgba(13, 13, 14, 0.5)',
    
  },
  heroTextWide: {
    width: '49%',
    maxWidth: 570,
   
  },
  availability: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 35,
    
   
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: '#B8D9BE',
  },
  availabilityText: {
    color: '#A5A5A5',
    fontSize: 9,
    letterSpacing: 1.4,
  },
  eyebrow: {
    color: '#929292',
    fontSize: 10,
    letterSpacing: 2.5,
    fontWeight: '600',
    marginBottom: 15,
  },
  heroTitle: {
    color: WHITE,
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: -2.5,
    lineHeight: 55,
  },
  heroTitleItalic: {
    color: '#A5A5A5',
    fontSize: 46,
    fontWeight: '300',
    fontStyle: 'italic',
    letterSpacing: -2.5,
    lineHeight: 55,
  },
  heroTitleSmall: {
    fontSize: 39,
    lineHeight: 47,
  },
  heroTitleWide: {
    fontSize: 66,
    lineHeight: 75,
  },
  heroDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 24,
    marginTop: 24,
    maxWidth: 440,
  },
  mainButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 23,
    paddingVertical: 15,
    paddingHorizontal: 18,
   backgroundColor: 'rgba(7, 10, 12, 0.5)',
    borderWidth: 1,
    borderColor: '#414141',
    borderRadius: 3,
    marginTop: 28,
  },
  mainButtonText: {
    color: WHITE,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  heroMeta: {
    color: '#686868',
    fontSize: 8,
    letterSpacing: 1.5,
    marginTop: 35,
  },

  /* LIQUID CHROME */

  orbStage: {
    height: 330,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    overflow: 'hidden',
  },
  orbStageWide: {
    width: '48%',
    height: 460,
    marginTop: 0,
  },
  orbGlow: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 150,
    backgroundColor: '#777777',
    opacity: 0.09,
    shadowColor: '#FFFFFF',
    shadowOpacity: 0.8,
    shadowRadius: 80,
    elevation: 15,
  },
  orbit: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(220,225,230,0.38)',
    borderRadius: 300,
  },
  orbitOne: {
    width: 270,
    height: 105,
    transform: [{ rotate: '-35deg' }],
  },
  orbitTwo: {
    width: 290,
    height: 120,
    borderColor: 'rgba(255,255,255,0.18)',
    transform: [{ rotate: '55deg' }],
  },
  orbitThree: {
    width: 220,
    height: 300,
    borderColor: 'rgba(190,200,210,0.18)',
    transform: [{ rotate: '35deg' }],
  },
 
  orbCaption: {
    position: 'absolute',
    bottom: 10,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  orbCaptionText: {
    color: '#626262',
    fontSize: 8,
    letterSpacing: 1.5,
  },

  /* SECTIONS */

  section: {
    width: '100%',
    maxWidth: 1050,
    alignSelf: 'center',
    paddingHorizontal: 23,
    marginTop: 85,
     backgroundColor: 'rgba(0, 0, 0, 0.3)',

  },
  sectionLabel: {
    color: '#858585',
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: '700',
  },
  sectionTitle: {
    color: WHITE,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -1.3,
    marginTop: 17,
    marginBottom: 20,
  },
  paragraph: {
    color: '#A0A0A0',
    fontSize: 14,
    lineHeight: 27,
    maxWidth: 720,
  },
  divider: {
    height: 1,
    backgroundColor: '#272727',
    marginVertical: 28,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#202020',
  },
  infoLabel: {
    color: '#727272',
    fontSize: 9,
    letterSpacing: 1.5,
  },
  infoValue: {
    color: '#E0E0E0',
    fontSize: 11,
    fontWeight: '600',
  },


liquidSculpture: {
  width: 250,
  height: 250,
  alignItems: 'center',
  justifyContent: 'center',
  transform: [{ rotate: '-18deg' }],
  shadowColor: '#DDE8F2',
  shadowOpacity: 0.45,
  shadowRadius: 40,
  elevation: 22,
},

liquidMetal: {
  position: 'absolute',
  width: 175,
  height: 210,
  borderRadius: 75,
  backgroundColor: '#AEB7C0',
  borderWidth: 2,
  borderColor: '#F5F7F9',
  transform: [
    { rotate: '32deg' },
    { scaleX: 1.15 },
    { scaleY: 0.85 },
  ],
  shadowColor: '#FFFFFF',
  shadowOpacity: 0.8,
  shadowRadius: 24,
  elevation: 18,
},

liquidHole: {
  position: 'absolute',
  width: 0,
  height: 0,
  opacity: 0,
},

liquidFold: {
  position: 'absolute',
  width: 155,
  height: 70,
  borderRadius: 55,
  left: 48,
  top: 92,
  backgroundColor: '#68727C',
  borderWidth: 2,
  borderColor: '#F4F7FA',
  transform: [
    { rotate: '-38deg' },
    { scaleX: 1.15 },
  ],
  shadowColor: '#FFFFFF',
  shadowOpacity: 0.7,
  shadowRadius: 15,
},

liquidReflection: {
  position: 'absolute',
  width: 125,
  height: 13,
  borderRadius: 20,
  backgroundColor: '#FFFFFF',
  opacity: 0.95,
  top: 48,
  left: 48,
  transform: [{ rotate: '-32deg' }],
},

liquidDarkReflection: {
  position: 'absolute',
  width: 110,
  height: 25,
  borderRadius: 30,
  backgroundColor: '#20262D',
  opacity: 0.9,
  bottom: 48,
  right: 30,
  transform: [{ rotate: '-28deg' }],
},

  /* SKILLS */

  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
skillCard: {
  width: '48%',
  minHeight: 120,
  flexGrow: 1,
  backgroundColor: 'rgba(11, 28, 41, 0.5)',
  borderWidth: 1,
  borderColor: 'rgba(210, 235, 255, 0.35)',
  borderRadius: 8,
  padding: 16,
  justifyContent: 'space-between',
  shadowColor: '#A9D8F5',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 12,
  elevation: 3,
},
  skillNumber: {
    color: '#A8C9DF',
    fontSize: 9,
  },
  skillName: {
    color: WHITE,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 10,
  },

  /* GITHUB */

  githubSection: {
    width: '100%',
    maxWidth: 1050,
    alignSelf: 'center',
    paddingHorizontal: 23,
    marginTop: 75,
  },

  /* PROJECTS */

projectCard: {
  backgroundColor: 'rgba(6, 9, 12, 0.5)',
  borderWidth: 1,
  borderColor: 'rgba(215, 240, 255, 0.25)',
  borderRadius: 18,
  padding: 22,
  marginTop: 20,

  shadowColor: '#8BD8FF',
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.12,
  shadowRadius: 18,
  elevation: 3,
},
  
projectIcon: {
  width: 58,
  height: 58,
  borderRadius: 16,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'rgba(185, 225, 250, 0.13)',
  borderWidth: 1,
  borderColor: 'rgba(225, 245, 255, 0.32)',
},
  projectName: {
    color: WHITE,
    fontSize: 21,
    fontWeight: '700',
    marginTop: 25,
  },
  projectTech: {
    color: '#9A9A9A',
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 12,
  },
  projectDescription: {
    color: '#929292',
    fontSize: 13,
    lineHeight: 23,
    marginTop: 15,
  },
  projectLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#292929',
    marginTop: 25,
    paddingTop: 18,
  },
  projectLinkText: {
    color: WHITE,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.3,
  },

  /* EXPERTISE */

  expertiseCard: {
    backgroundColor: '#0A0A0A',
    borderWidth: 1,
    borderColor: '#292929',
    borderRadius: 4,
    padding: 20,
    marginTop: 13,
  },
  expertiseTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expertiseNumber: {
    color: '#777777',
    fontSize: 9,
    letterSpacing: 1.5,
  },
  expertiseTitle: {
    color: WHITE,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 23,
  },
  expertiseDescription: {
    color: '#999999',
    fontSize: 12,
    lineHeight: 22,
    marginTop: 10,
  },
  expertiseLink: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#292929',
    marginTop: 20,
    paddingTop: 16,
  },
  expertiseLinkText: {
    color: '#D0D0D0',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.3,
  },

  /* CONTACT */

  contactCard: {
    width: '100%',
    maxWidth: 1000,
    alignSelf: 'center',
    marginTop: 90,
    padding: 25,
    backgroundColor: '#101010',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 5,
  },
  contactTitle: {
    color: WHITE,
    fontSize: 35,
    fontWeight: '700',
    letterSpacing: -1.5,
    marginTop: 20,
  },
  contactDescription: {
    color: '#A0A0A0',
    fontSize: 13,
    marginTop: 12,
  },
  contactButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#E6E6E6',
    borderRadius: 3,
    paddingHorizontal: 18,
    paddingVertical: 15,
    marginTop: 25,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 25,
  },
  contactButtonText: {
    color: '#050505',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },

  /* FOOTER */

  footer: {
    alignItems: 'center',
    marginTop: 55,
    paddingTop: 28,
    borderTopWidth: 1,
    borderTopColor: '#242424',
    marginHorizontal: 22,
    gap: 11,
  },
  footerLogo: {
    color: WHITE,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -1,
  },
  footerText: {
    color: '#888888',
    fontSize: 8,
    letterSpacing: 1.5,
  },
  copyright: {
    color: '#626262',
    fontSize: 9,
    marginTop: 5,
    textAlign: 'center',
  },
});






