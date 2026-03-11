import { Image } from 'expo-image';
import { StyleSheet, View, Text } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#0F0C29', dark: '#0F0C29' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>

      <View style={styles.card}>
        {/* Badge Prodi */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🎓 Sistem Informasi</Text>
        </View>

        {/* Nama */}
        <Text style={styles.name}>Diki Ferdianto. S</Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* NIM */}
        <Text style={styles.label}>NIM</Text>
        <Text style={styles.nim}>243303621208</Text>
      </View>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  card: {
    backgroundColor: '#1A1A2E',
    borderRadius: 20,
    padding: 28,
    marginTop: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#7F5AF0',
    shadowColor: '#7F5AF0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  badge: {
    backgroundColor: '#7F5AF0',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFE',
    letterSpacing: 1.2,
    textAlign: 'center',
    textShadowColor: '#7F5AF0',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  divider: {
    width: 60,
    height: 3,
    backgroundColor: '#7F5AF0',
    borderRadius: 10,
    marginVertical: 16,
  },
  label: {
    fontSize: 12,
    color: '#94A1B2',
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  nim: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#2CB67D',
    letterSpacing: 4,
    marginBottom: 24,
  },
  footer: {
    fontSize: 12,
    color: '#94A1B2',
    letterSpacing: 2,
    marginTop: 8,
  },
});