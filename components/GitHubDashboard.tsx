
import React, { useEffect, useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../contexts/LanguageContext';

const USERNAME = 'IXTIYORBEK2';
const GOLD = '#D6A84F';

type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
};

export default function GitHubDashboard() {
  const { language } = useLanguage();

  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isEnglish = language === 'en';

  const t = {
    title: isEnglish ? 'GITHUB ACTIVITY' : 'GITHUB AKTIVITÄT',
    subtitle: isEnglish
      ? 'Live developer statistics'
      : 'Aktuelle Entwicklerstatistiken',
    repositories: isEnglish ? 'Repositories' : 'Repositories',
    followers: isEnglish ? 'Followers' : 'Follower',
    following: isEnglish ? 'Following' : 'Folge ich',
    stars: isEnglish ? 'Total Stars' : 'Sterne gesamt',
    featured: isEnglish ? 'FEATURED REPOSITORIES' : 'AUSGEWÄHLTE REPOSITORIES',
    viewAll: isEnglish ? 'VIEW GITHUB PROFILE' : 'GITHUB-PROFIL ANSEHEN',
    retry: isEnglish ? 'TRY AGAIN' : 'ERNEUT VERSUCHEN',
    loading: isEnglish ? 'Loading GitHub data...' : 'GitHub-Daten werden geladen...',
    noDescription: isEnglish ? 'No description available' : 'Keine Beschreibung verfügbar',
    error: isEnglish
      ? 'Unable to load GitHub data. Please try again.'
      : 'GitHub-Daten konnten nicht geladen werden. Bitte erneut versuchen.',
  };

  async function loadGitHubData() {
    try {
      setLoading(true);
      setError('');

      const [userResponse, reposResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${USERNAME}`),
        fetch(
          `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`
        ),
      ]);

      if (!userResponse.ok || !reposResponse.ok) {
        throw new Error('GitHub API request failed');
      }

      const userData: GitHubUser = await userResponse.json();
      const reposData: GitHubRepo[] = await reposResponse.json();

      setUser(userData);
      setRepos(reposData);
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGitHubData();
  }, []);

  const totalStars = repos.reduce(
    (total, repo) => total + repo.stargazers_count,
    0
  );

  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 4);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={GOLD} />
        <Text style={styles.loadingText}>{t.loading}</Text>
      </View>
    );
  }

  if (error || !user) {
    return (
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>{t.title}</Text>
        <Text style={styles.errorText}>{error || t.error}</Text>
        <Pressable style={styles.retryButton} onPress={loadGitHubData}>
          <Text style={styles.retryText}>{t.retry}</Text>
        </Pressable>
      </View>
    );
  }

  const stats = [
    {
      icon: 'folder-open-outline' as const,
      value: user.public_repos,
      label: t.repositories,
    },
    {
      icon: 'people-outline' as const,
      value: user.followers,
      label: t.followers,
    },
    {
      icon: 'person-add-outline' as const,
      value: user.following,
      label: t.following,
    },
    {
      icon: 'star-outline' as const,
      value: totalStars,
      label: t.stars,
    },
  ];

  return (


    
    <View style={styles.container}>
      <View style={styles.heading}>
        
        <View>
          <Text style={styles.eyebrow}>IX CAPITAL / DEVELOPER</Text>
          <Text style={styles.sectionTitle}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <Ionicons name="logo-github" size={34} color={GOLD} />
      </View>

      <View style={styles.profileCard}>
        <View style={styles.profileTop}>
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="logo-github" size={30} color={GOLD} />
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>
              {user.name || user.login}
            </Text>
            <Text style={styles.username}>@{user.login}</Text>
          </View>

          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>LIVE</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statBox}>
              <Ionicons name={stat.icon} size={20} color={GOLD} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.repositoriesHeader}>
        <Text style={styles.repositoriesTitle}>{t.featured}</Text>
        <Text style={styles.repoCount}>{topRepos.length} / 4</Text>
      </View>

      {topRepos.map((repo) => (
        <Pressable
          key={repo.id}
          style={styles.repoCard}
          onPress={() => Linking.openURL(repo.html_url)}
        >
          <View style={styles.repoTop}>
            <Ionicons name="git-branch-outline" size={19} color={GOLD} />
            <Text style={styles.repoName} numberOfLines={1}>
              {repo.name}
            </Text>
            <Ionicons name="open-outline" size={16} color="#858B99" />
          </View>

          <Text style={styles.repoDescription} numberOfLines={2}>
            {repo.description || t.noDescription}
          </Text>

          <View style={styles.repoMeta}>
            {repo.language && (
              <Text style={styles.repoLanguage}>● {repo.language}</Text>
            )}
            <View style={styles.repoMetric}>
              <Ionicons name="star-outline" size={14} color={GOLD} />
              <Text style={styles.repoMetricText}>
                {repo.stargazers_count}
              </Text>
            </View>
            <View style={styles.repoMetric}>
              <Ionicons name="git-network-outline" size={14} color="#AEB5C1" />
              <Text style={styles.repoMetricText}>
                {repo.forks_count}
              </Text>
            </View>
          </View>

        </Pressable>
      ))}

      


<Pressable
  onPress={() => Linking.openURL(user.html_url)}
  style={styles.githubButton}
>
  <Text style={styles.githubButtonText}>
    EXPLORE GITHUB
  </Text>
</Pressable>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 25,
  },


  center: {
    padding: 35,
    alignItems: 'center',
    justifyContent: 'center',
 
  },
  loadingText: {
    color: '#AEB5C1',
    marginTop: 12,
    fontSize: 12,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: '800',
    marginBottom: 7,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#858B99',
    fontSize: 11,
    marginTop: 5,
  },
 profileCard: {
  backgroundColor: 'rgba(174, 210, 235, 0.10)',
  borderWidth: 1,
  borderColor: 'rgba(210, 235, 255, 0.30)',
  borderRadius: 18,
  padding: 17,
  marginBottom: 25,
  shadowColor: '#A9D8F5',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.10,
  shadowRadius: 14,
  elevation: 3,
},
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarPlaceholder: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#252D3B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#4A3D25',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 12,
  },
  profileName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  username: {
    color: '#858B99',
    fontSize: 12,
    marginTop: 4,
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202B25',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#65C98B',
    marginRight: 5,
  },
  onlineText: {
    color: '#65C98B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderTopColor: '#30384A',
    paddingTop: 16,
  },
  statBox: {
    width: '50%',
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 7,
  },
  statLabel: {
    color: '#858B99',
    fontSize: 10,
    marginTop: 4,
  },
  repositoriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  repositoriesTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  repoCount: {
    color: GOLD,
    fontSize: 11,
    fontWeight: '700',
  },
 repoCard: {
  backgroundColor: 'rgba(70, 87, 99, 0.5)',
  borderWidth: 1,
  borderColor: 'rgba(189, 222, 250, 0.1)',
  borderRadius: 14,
  padding: 15,
  marginBottom: 10,
  shadowColor: '#A9D8F5',
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 2,
},
  repoTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  repoName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    flex: 1,
  },
  repoDescription: {
    color: '#858B99',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 10,
  },
  repoMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
    gap: 15,
  },
  repoLanguage: {
    color: '#AEB5C1',
    fontSize: 10,
    flex: 1,
  },
  repoMetric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  repoMetricText: {
    color: '#AEB5C1',
    fontSize: 10,
  },


githubGradient: {
  minHeight: 64,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
  paddingHorizontal: 22,
  overflow: 'hidden',
},

snowCap: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: 13,
  backgroundColor: 'rgba(255,255,255,0.85)',
  borderBottomLeftRadius: 50,
  borderBottomRightRadius: 50,
},

snowPuff: {
  position: 'absolute',
  top: 7,
  height: 9,
  backgroundColor: '#FFFFFF',
  borderRadius: 20,
  shadowColor: '#FFFFFF',
  shadowRadius: 5,
  shadowOpacity: 0.9,
},

snowCrystal: {
  position: 'absolute',
  left: 13,
  top: 18,
  color: '#FFFFFF',
  fontSize: 15,
},

snowCrystalRight: {
  position: 'absolute',
  right: 14,
  bottom: 7,
  color: '#FFFFFF',
  fontSize: 20,
},githubButton: {
  minHeight: 58,
  paddingHorizontal: 25,
  borderRadius: 12,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 13,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  borderWidth: 1,
  borderColor: 'rgba(210, 240, 255, 0.35)',
  shadowColor: '#8BD8FF',
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.18,
  shadowRadius: 16,
  elevation: 5,
},

githubButtonPressed: {
  backgroundColor: 'rgba(160,215,245,0.20)',
  borderColor: '#C9EEFF',
  transform: [{ scale: 0.98 }],
},

githubButtonText: {
  color: '#EAF7FF',
  fontSize: 11,
  fontWeight: '800',
  letterSpacing: 2.5,
},
  errorText: {
    color: '#10283A',
    fontSize: 12,
    marginVertical: 15,
  },
  retryButton: {
  backgroundColor: '#A9D4EF',
  padding: 13,
  borderRadius: 10,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#D9F0FF',
},
  retryText: {
    color: '#11151F',
    fontWeight: '900',
    fontSize: 11,
  },
});
