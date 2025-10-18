import React from 'react';
import { Image, StyleSheet, View, Text, SafeAreaView, ScrollView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={{flex:1, backgroundColor: '#f6f7fb'}}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Image
            source={require('./assets/emsi.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.schoolName}>EMSI MAARIF</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.label}>Nom : <Text style={styles.value}>NOUA</Text></Text>
          <Text style={styles.label}>Prénom : <Text style={styles.value}>MOHAMED SAAD</Text></Text>
          <Text style={styles.label}>Année universitaire : <Text style={styles.value}>2025 / 2026</Text></Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  header: {
    width: '100%',
    flexDirection: 'row',           // logo et texte sur la même ligne
    alignItems: 'center',
    justifyContent: 'center',       // centré horizontalement
    gap: 16,
    marginBottom: 30,
  },
  logo: {
    width: 100,
    height: 100,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
  },
  info: {
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
