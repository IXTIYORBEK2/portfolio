
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { View } from 'react-native';

import Snowfall from '../../components/Snowfall';
import FrostBottom from '../../components/FrostBottom';
import WinterForestBackground from '../../components/WinterForestBackground';

export default function TabLayout() {
  const { language } = useLanguage();

  const translations = {
    en: {
      home: 'Home',
      projects: 'Projects',
      experience: 'Experience',
      resume: 'Resume',
      contact: 'Contact',
    },
    de: {
      home: 'Startseite',
      projects: 'Projekte',
      experience: 'Erfahrung',
      resume: 'Lebenslauf',
      contact: 'Kontakt',
    },
  };

  const t = translations[language];

  return (
    <View
      style={{
        flex: 1,
        position: 'relative',
        backgroundColor: '#050505',
      }}
    >
      {/* Qishki o'rmon foni */}
      <WinterForestBackground />

      {/* Asosiy sahifalar */}
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: {
            backgroundColor: 'transparent',
          },
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: '#686868',
          tabBarStyle: {
            backgroundColor: 'rgba(5, 5, 5, 0.88)',
            borderTopColor: 'rgba(255,255,255,0.12)',
            borderTopWidth: 1,
            height: 66,
            paddingTop: 9,
            paddingBottom: 8,
            elevation: 0,
          },
          tabBarLabelStyle: {
            fontSize: 9,
            fontWeight: '500',
            letterSpacing: 0.5,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t.home,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="projects"
          options={{
            title: t.projects,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="grid-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="experience"
          options={{
            title: t.experience,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="briefcase-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="resume"
          options={{
            title: t.resume,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="document-text-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="explore"
          options={{
            title: t.contact,
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={size}
                color={color}
              />
            ),
          }}
        />
      </Tabs>

      {/* Qor yog'ishi */}
      <Snowfall />

      {/* Pastki qor uyumi */}
      <FrostBottom />
    </View>
  );
}
