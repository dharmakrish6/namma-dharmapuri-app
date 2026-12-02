// Privacy policy page for mydharmapuri.com (Expo Router).
// Copy this file to the website project as `app/privacy.tsx` and it will be
// served at https://mydharmapuri.com/privacy (the URL used by the app and
// the Play Console). It only uses react-native, so it has no extra dependencies.
// Keep the text in sync with store/privacy-policy.html.

import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';

const EFFECTIVE_DATE = '2 December 2026';
const EMAIL = 'support@mydharmapuri.com';

type Section = { title: string; body: (string | string[])[] };

const SECTIONS: Section[] = [
  {
    title: '1. Information we collect',
    body: [
      'We do not collect, store, sell or share any personal information through the App. In particular, the App:',
      [
        'does not require or offer an account, login or registration;',
        'does not ask for your name, phone number, e-mail address or any other personal details;',
        'does not access your location, contacts, camera, microphone, photos, media files or call logs;',
        'does not use advertising IDs, analytics, crash-reporting, advertising or tracking SDKs.',
      ],
    ],
  },
  {
    title: '2. Information stored only on your device',
    body: [
      [
        'Saved places: places you bookmark are saved only in the App\'s private storage on your phone. They are never sent to us.',
        'Offline copy of listings: the App keeps a copy of public listings on your phone so it keeps working without internet.',
      ],
      'You can delete this data at any time by clearing the App\'s storage (Android Settings → Apps → Namma Dharmapuri → Storage → Clear storage) or by uninstalling the App.',
    ],
  },
  {
    title: '3. Device permissions',
    body: [
      'Internet: to download public business, place and job listings and their photos. The App requests no other permissions.',
    ],
  },
  {
    title: '4. Third-party services',
    body: [
      'To show listings, the App connects to the following services. Like any internet service, they may receive technical information such as your device\'s IP address, which they need to send the data back to you. We do not receive or use this information to identify you.',
      [
        'Google Firebase (Cloud Firestore): hosts the public listings database. See firebase.google.com/support/privacy',
        'Wikimedia Commons and other image hosts: load photos shown with some listings.',
      ],
    ],
  },
  {
    title: '5. Actions you choose to take',
    body: [
      'When you tap Call, Directions, Share, Report wrong details, Contact or a website link, the App hands the action to another app on your phone, such as the dialer, Google Maps, your share sheet, your e-mail app or your browser. Anything you then do in that app is covered by that app\'s own privacy policy. If you e-mail us, we use your e-mail only to reply to you.',
    ],
  },
  {
    title: '6. Business and job listings',
    body: [
      'Listings show business information such as business name, address, business phone number and job details, which businesses and the community publish on mydharmapuri.com. The App does not show the personal details of people who post jobs. If you are a business owner and want a listing corrected or removed, contact us using the details below.',
    ],
  },
  {
    title: '7. Data security and retention',
    body: [
      'All connections the App makes to our database use encrypted HTTPS. We collect no personal information through the App, so we hold none to retain or delete.',
    ],
  },
  {
    title: '8. Data deletion',
    body: [
      'The App creates no account and sends no personal data to us, so there is nothing to delete on our side. To remove the data stored on your device, clear the App\'s storage or uninstall the App (see section 2).',
    ],
  },
  {
    title: '9. Children\'s privacy',
    body: [
      'The App is a general-audience local directory and is not directed at children under 13. We do not knowingly collect personal information from anyone, including children.',
    ],
  },
  {
    title: '10. No government or medical affiliation',
    body: [
      'Namma Dharmapuri is an independent, privately run app. It is not affiliated with, endorsed by, or acting on behalf of any government body or department, and it does not provide government services, medical services or medical advice.',
    ],
  },
  {
    title: '11. Changes to this policy',
    body: [
      'We may update this Privacy Policy from time to time. Changes will be posted on this page with a new effective date. If you keep using the App after a change, you accept the updated policy.',
    ],
  },
];

export default function PrivacyPolicyScreen() {
  const dark = useColorScheme() === 'dark';
  const c = dark
    ? { bg: '#0c1512', text: '#e4ebe7', muted: '#9fb0a7', green: '#8fd3b0', card: '#16231e', line: '#24352e' }
    : { bg: '#f2f3ec', text: '#1b2420', muted: '#5b6660', green: '#133a2b', card: '#ffffff', line: '#dfe3d8' };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.bg }} contentContainerStyle={styles.container}>
      <View style={styles.inner}>
        <Text accessibilityRole="header" style={[styles.h1, { color: c.green }]}>Privacy Policy</Text>
        <Text style={[styles.meta, { color: c.muted }]}>
          Namma Dharmapuri (நம்ம தர்மபுரி) Android app · Effective date: {EFFECTIVE_DATE}
        </Text>

        <View style={[styles.card, { backgroundColor: c.card, borderColor: c.line }]}>
          <Text style={[styles.p, { color: c.text, marginBottom: 0 }]}>
            <Text style={styles.bold}>In short: </Text>
            Namma Dharmapuri has no sign-in, no ads and no analytics, and it does not collect any personal
            information. Places you save stay on your phone.
          </Text>
        </View>

        <Text style={[styles.p, { color: c.text }]}>
          This Privacy Policy explains how the Namma Dharmapuri mobile application (package name
          com.mydharmapuri.nammadharmapuri, "the App") handles information. The App is published by MyDharmapuri
          ("we", "us"), the operator of mydharmapuri.com. It is a local guide to restaurants, hotels, shops, local
          services, schools, colleges, places to visit and job openings in Dharmapuri district, Tamil Nadu, India.
        </Text>

        {SECTIONS.map((s) => (
          <View key={s.title}>
            <Text accessibilityRole="header" style={[styles.h2, { color: c.green }]}>{s.title}</Text>
            {s.body.map((b, i) =>
              Array.isArray(b) ? (
                <View key={i} style={styles.list}>
                  {b.map((item) => (
                    <Text key={item} style={[styles.p, styles.li, { color: c.text }]}>{'•  '}{item}</Text>
                  ))}
                </View>
              ) : (
                <Text key={i} style={[styles.p, { color: c.text }]}>{b}</Text>
              ),
            )}
          </View>
        ))}

        <Text accessibilityRole="header" style={[styles.h2, { color: c.green }]}>12. Contact us</Text>
        <Text style={[styles.p, { color: c.text }]}>
          For any questions about this Privacy Policy, or to request a correction or removal of a listing:
        </Text>
        <Text style={[styles.p, { color: c.text }]}>
          <Text style={styles.bold}>MyDharmapuri</Text>
          {'\n'}Dharmapuri, Tamil Nadu, India{'\n'}E-mail:{' '}
          <Text style={[styles.link, { color: c.green }]} onPress={() => Linking.openURL(`mailto:${EMAIL}`)}>
            {EMAIL}
          </Text>
          {'\n'}Website:{' '}
          <Text style={[styles.link, { color: c.green }]} onPress={() => Linking.openURL('https://mydharmapuri.com')}>
            https://mydharmapuri.com
          </Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingTop: 32, paddingBottom: 56 },
  inner: { width: '100%', maxWidth: 760, alignSelf: 'center' },
  h1: { fontSize: 30, fontWeight: '800', marginBottom: 4 },
  h2: { fontSize: 19, fontWeight: '700', marginTop: 28, marginBottom: 8 },
  meta: { fontSize: 15, marginBottom: 20 },
  p: { fontSize: 16, lineHeight: 26, marginBottom: 10 },
  bold: { fontWeight: '700' },
  card: { borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 16 },
  list: { marginBottom: 6 },
  li: { paddingLeft: 6, marginBottom: 4 },
  link: { textDecorationLine: 'underline' },
});
