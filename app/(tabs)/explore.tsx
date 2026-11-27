
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Linking,
} from 'react-native';

const GOLD = '#D6A84F';

const contacts = [
  {
    title: 'Telegram',
    detail: '@Neurorai',
    icon: 'paper-plane-outline' as const,
    url: 'https://t.me/Neurorai',
  },
  {
    title: 'Email',
    detail: 'ixtiyortolipov003@gmail.com',
    icon: 'mail-outline' as const,
    url: 'mailto:ixtiyortolipov003@gmail.com',
  },
  {
    title: 'GitHub',
    detail: 'IXTIYORBEK2',
    icon: 'logo-github' as const,
    url: 'https://github.com/IXTIYORBEK2',
  },
];

export default function ContactScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={['#242B3B', '#171C29', '#10131C']}
        style={styles.header}
      >
        <Text style={styles.logo}>IX.</Text>

        <Ionicons
          name="chatbubbles-outline"
          size={48}
          color={GOLD}
          style={styles.headerIcon}
        />

        <Text style={styles.label}>LET'S CONNECT</Text>
        <Text style={styles.heading}>Aloqa.</Text>

        <Text style={styles.subtitle}>
          Yangi g'oyalar va hamkorlik uchun
          men bilan bog'laning.
        </Text>
      </LinearGradient>

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>
          Bog'lanish usullari
        </Text>

        {contacts.map((item) => (
          <Pressable
            key={item.title}
            style={styles.card}
            onPress={() => Linking.openURL(item.url)}
          >
            <View style={styles.iconBox}>
              <Ionicons
                name={item.icon}
                size={25}
                color={GOLD}
              />
            </View>

            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>
                {item.title}
              </Text>

              <Text style={styles.contactDetail}>
                {item.detail}
              </Text>
            </View>

            <Ionicons
              name="arrow-up-outline"
              size={21}
              color={GOLD}
            />
          </Pressable>
        ))}

        <View style={styles.quote}>
          <Text style={styles.quoteTitle}>
            LET'S BUILD SOMETHING GREAT.
          </Text>

          <Text style={styles.quoteText}>
            Har bir katta natija kichik qadamlardan boshlanadi.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerLogo}>IX.</Text>

          <Text style={styles.footerText}>
            Thank you for visiting.
          </Text>

          <Text style={styles.copyright}>
            © 2026 Ixtiyor Tolipov
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10131C',
  },
  content: {
    paddingBottom: 30,
  },
  header: {
    paddingTop: 65,
    paddingHorizontal: 25,
    paddingBottom: 42,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  logo: {
    color: GOLD,
    fontSize: 29,
    fontWeight: '900',
  },
  headerIcon: {
    marginTop: 35,
  },
  label: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 3,
    marginTop: 22,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
    marginTop: 10,
  },
  subtitle: {
    color: '#AEB6C5',
    fontSize: 14,
    lineHeight: 24,
    marginTop: 12,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 35,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A2030',
    borderWidth: 1,
    borderColor: '#30384A',
    padding: 16,
    borderRadius: 16,
    marginBottom: 13,
  },
  iconBox: {
    width: 48,
    height: 48,
    backgroundColor: '#30303A',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
    marginLeft: 14,
  },
  contactTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  contactDetail: {
    color: '#AEB6C5',
    fontSize: 12,
    marginTop: 5,
  },
  quote: {
    backgroundColor: '#202737',
    borderRadius: 18,
    padding: 22,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#30384A',
  },
  quoteTitle: {
    color: GOLD,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  quoteText: {
    color: '#E2E5EC',
    fontSize: 16,
    lineHeight: 25,
    marginTop: 14,
  },
  footer: {
    alignItems: 'center',
    marginTop: 45,
    gap: 10,
  },
  footerLogo: {
    color: GOLD,
    fontSize: 30,
    fontWeight: '900',
  },
  footerText: {
    color: '#E2E5EC',
    fontSize: 14,
  },
  copyright: {
    color: '#777F90',
    fontSize: 11,
  },
});
