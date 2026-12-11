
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
        colors={['#151515', '#0B0B0B', '#080808']}
        style={styles.header}
      >
        <View style={styles.topRow}>
          <Text style={styles.logo}>IX.</Text>
          <Text style={styles.topLabel}>NEURORAI.ONE</Text>
        </View>

        <View style={styles.headerIconBox}>
          <Ionicons
            name="chatbubbles-outline"
            size={34}
            color={GOLD}
          />
        </View>

        <Text style={styles.label}>LET'S CONNECT</Text>

        <Text style={styles.heading}>
          Get in touch<Text style={styles.goldDot}>.</Text>
        </Text>

        <Text style={styles.subtitle}>
          Yangi g'oyalar, loyihalar va hamkorlik
          uchun men bilan bog'laning.
        </Text>

        <View style={styles.headerLine} />
      </LinearGradient>

      <View style={styles.body}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Bog'lanish
          </Text>
          <Text style={styles.sectionNumber}>01 / CONTACT</Text>
        </View>

        {contacts.map((item, index) => (
          <Pressable
            key={item.title}
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            onPress={() => Linking.openURL(item.url)}
          >
            <View style={styles.iconBox}>
              <Ionicons
                name={item.icon}
                size={23}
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

            <View style={styles.arrowBox}>
              <Ionicons
                name="arrow-up-outline"
                size={19}
                color="#FFFFFF"
              />
            </View>
          </Pressable>
        ))}

        <LinearGradient
          colors={['#171717', '#0D0D0D']}
          style={styles.quote}
        >
          <View style={styles.quoteLine} />

          <Text style={styles.quoteLabel}>
            OPEN FOR OPPORTUNITIES
          </Text>

          <Text style={styles.quoteTitle}>
            LET'S BUILD SOMETHING GREAT.
          </Text>

          <Text style={styles.quoteText}>
            Har bir katta natija kichik qadamlardan boshlanadi.
            Keling, birgalikda yangi imkoniyatlar yaratamiz.
          </Text>
        </LinearGradient>

        <View style={styles.footer}>
          <Text style={styles.footerLogo}>IX.</Text>

          <Text style={styles.footerText}>
            Researcher | Developer | AI
          </Text>

          <View style={styles.footerDivider} />

          <Text style={styles.copyright}>
            © 2026 Ixtiyor Tolipov
          </Text>

          <Text style={styles.website}>
            NEURORAI.ONE
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080808',
  },

  content: {
    paddingBottom: 35,
  },

  header: {
    paddingTop: 65,
    paddingHorizontal: 25,
    paddingBottom: 38,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: -1,
  },

  topLabel: {
    color: '#777777',
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: '600',
  },

  headerIconBox: {
    width: 65,
    height: 65,
    borderRadius: 18,
    backgroundColor: '#191919',
    borderWidth: 1,
    borderColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 55,
  },

  label: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
    fontWeight: '700',
    marginTop: 27,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 39,
    fontWeight: '800',
    letterSpacing: -1.5,
    marginTop: 10,
  },

  goldDot: {
    color: GOLD,
  },

  subtitle: {
    color: '#999999',
    fontSize: 14,
    lineHeight: 24,
    marginTop: 13,
    maxWidth: 310,
  },

  headerLine: {
    height: 1,
    backgroundColor: '#292929',
    marginTop: 35,
  },

  body: {
    paddingHorizontal: 20,
    paddingTop: 32,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
    letterSpacing: -0.5,
  },

  sectionNumber: {
    color: '#666666',
    fontSize: 9,
    letterSpacing: 1.5,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#101010',
    borderWidth: 1,
    borderColor: '#262626',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },

  cardPressed: {
    backgroundColor: '#1A1A1A',
    borderColor: '#555555',
  },

  iconBox: {
    width: 47,
    height: 47,
    backgroundColor: '#1B1B1B',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#303030',
    justifyContent: 'center',
    alignItems: 'center',
  },

  contactInfo: {
    flex: 1,
    marginLeft: 14,
  },

  contactTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },

  contactDetail: {
    color: '#888888',
    fontSize: 12,
    marginTop: 5,
  },

  arrowBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#222222',
    justifyContent: 'center',
    alignItems: 'center',
  },

  quote: {
    borderRadius: 17,
    padding: 22,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#292929',
  },

  quoteLine: {
    width: 35,
    height: 2,
    backgroundColor: GOLD,
    marginBottom: 20,
  },

  quoteLabel: {
    color: GOLD,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
  },

  quoteTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.3,
    marginTop: 13,
  },

  quoteText: {
    color: '#999999',
    fontSize: 13,
    lineHeight: 23,
    marginTop: 12,
  },

  footer: {
    alignItems: 'center',
    marginTop: 48,
    gap: 11,
  },

  footerLogo: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
  },

  footerText: {
    color: '#888888',
    fontSize: 12,
  },

  footerDivider: {
    width: 45,
    height: 1,
    backgroundColor: '#333333',
    marginVertical: 8,
  },

  copyright: {
    color: '#666666',
    fontSize: 11,
  },

  website: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: '700',
    marginTop: 4,
  },
});
