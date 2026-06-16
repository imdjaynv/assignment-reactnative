import React, { useState } from 'react';
import {
  Alert,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// ─── Theme ────────────────────────────────────────────────────────────────────

const THEME = {
  green: '#2D6A4F',
  greenLight: '#52B788',
  greenPale: '#D8F3DC',
  greenMid: '#B7E4C7',
  greenAccent: '#95D5B2',
  white: '#FFFFFF',
  textDark: '#1B4332',
  textMid: '#40916C',
  textSoft: '#6B8F71',
  cardBg: '#F0FAF4',
  border: '#B7E4C7',
  danger: '#E63946',
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface Skill {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  level: 'Expert' | 'Advanced' | 'Intermediate';
}

interface ContactOption {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  action: () => void;
  color: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SKILLS: Skill[] = [
  { label: 'Figma', icon: 'color-palette-outline', level: 'Expert' },
  { label: 'Canva', icon: 'brush-outline', level: 'Advanced' },
  { label: 'UI/UX Design', icon: 'layers-outline', level: 'Expert' },
  { label: 'HTML & CSS', icon: 'code-slash-outline', level: 'Advanced' },
  { label: 'Branding', icon: 'sparkles-outline', level: 'Expert' },
];

const LEVEL_COLOR: Record<Skill['level'], string> = {
  Expert: '#2D6A4F',
  Advanced: '#52B788',
  Intermediate: '#95D5B2',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function AvatarPlaceholder(): React.ReactElement {
  return (
    <View style={styles.avatarRing}>
      <Image
        source={require('../../assets/images/dj_profile.png')}
        style={styles.avatar}
      />
    </View>
  );
}

function SkillChip({ skill }: { skill: Skill }): React.ReactElement {
  return (
    <View style={styles.chip}>
      <Ionicons
        name={skill.icon}
        size={14}
        color={THEME.green}
        style={{ marginRight: 5 }}
      />
      <Text style={styles.chipLabel}>{skill.label}</Text>
    </View>
  );
}

function SectionHeader({ title }: { title: string }): React.ReactElement {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionAccent} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

// ─── Contact Modal ─────────────────────────────────────────────────────────────

interface ContactModalProps {
  visible: boolean;
  onClose: () => void;
}

function ContactModal({ visible, onClose }: ContactModalProps): React.ReactElement {
  const options: ContactOption[] = [
    {
      label: 'Send an Email',
      icon: 'mail-outline',
      action: () => {
        Linking.openURL('mailto:djanissevillaflor@gmail.com').catch(() =>
          Alert.alert('Error', 'No email app found.')
        );
      },
      color: THEME.green,
    },
    {
      label: 'View GitHub',
      icon: 'logo-github',
      action: () => {
        Linking.openURL('https://github.com/imdjaynv').catch(() =>
          Alert.alert('Error', 'Could not open GitHub.')
        );
      },
      color: '#24292F',
    },
    {
      label: 'Open Facebook',
      icon: 'logo-facebook',
      action: () => {
        Linking.openURL(
          'https://www.facebook.com/share/18WKUqXzUV/?mibextid=wwXIfr'
        ).catch(() =>
          Alert.alert('Error', 'Could not open Facebook.')
        );
      },
      color: '#1877F2',
    },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalCard} onPress={() => { }}>
          {/* Handle bar */}
          <View style={styles.modalHandle} />

          <Text style={styles.modalTitle}>Get In Touch</Text>
          <Text style={styles.modalSubtitle}>
            I'm open to new design projects and creative collaborations.
          </Text>

          {options.map((opt) => (
            <TouchableOpacity
              key={opt.label}
              style={styles.contactOption}
              activeOpacity={0.75}
              onPress={() => {
                onClose();
                setTimeout(opt.action, 300);
              }}
            >
              <View style={[styles.contactIconBox, { backgroundColor: opt.color + '18' }]}>
                <Ionicons name={opt.icon} size={22} color={opt.color} />
              </View>
              <Text style={[styles.contactOptionLabel, { color: opt.color }]}>{opt.label}</Text>
              <Ionicons name="chevron-forward" size={16} color={THEME.textSoft} />
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.modalClose} activeOpacity={0.7} onPress={onClose}>
            <Text style={styles.modalCloseText}>Maybe later</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ProfileScreen(): React.ReactElement {
  const [contactVisible, setContactVisible] = useState<boolean>(false);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={THEME.white} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <ImageBackground
          source={require('../../assets/images/dj_background.png')}
          style={styles.headerBg}
          resizeMode="cover"
        >
          <AvatarPlaceholder />
          <Text style={styles.name}>Djanisse N. Villaflor</Text>
          <Text style={styles.tagline}>Less noise, better design.</Text>

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Ionicons name="location-outline" size={12} color={THEME.white} />
              <Text style={styles.badgeText}>BatStateU</Text>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="checkmark-circle-outline"
                size={12}
                color={THEME.white}
              />
              <Text style={styles.badgeText}>Student</Text>
            </View>
          </View>
        </ImageBackground>

        {/* ── About ── */}
        <View style={styles.section}>
          <SectionHeader title="About Me" />
          <Text style={styles.bio}>
            I'm an IT student who is passionate about web design and branding. 
            I enjoy creating websites that are both visually appealing and user-friendly, 
            while also helping build strong brand identities. I love combining creativity 
            and technology to turn ideas into meaningful digital experiences, 
            and I'm always eager to learn and improve my design skills.
          </Text>
        </View>

        {/* ── Skills ── */}
        <View style={styles.section}>
          <SectionHeader title="Design Skills" />

          <View style={styles.chipWrap}>
            {SKILLS.map((s) => (
              <SkillChip key={s.label} skill={s} />
            ))}
          </View>
        </View>

        {/* ── CTA ── */}
        <View style={styles.ctaSection}>
          <TouchableOpacity
            style={styles.ctaButton}
            activeOpacity={0.85}
            onPress={() => setContactVisible(true)}
          >
            <Ionicons name="paper-plane-outline" size={18} color={THEME.white} />
            <Text style={styles.ctaText}>Contact Me</Text>
          </TouchableOpacity>
          <Text style={styles.ctaHint}>Available for freelance</Text>
        </View>
      </ScrollView>

      <ContactModal visible={contactVisible} onClose={() => setContactVisible(false)} />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: THEME.white },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },

  /* Header */
  headerBg: {
    alignItems: 'center',
    paddingTop: 36,
    paddingBottom: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  headerLeaf1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: THEME.green,
    opacity: 0.18,
    top: -60,
    right: -40,
  },
  headerLeaf2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: THEME.greenPale,
    opacity: 0.25,
    bottom: -30,
    left: -20,
  },
  avatarRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: THEME.white,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.green,
    marginBottom: 14,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
      },
      android: { elevation: 6 },
    }),
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    color: THEME.white,
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: THEME.greenPale,
    fontWeight: '500',
    marginBottom: 14,
    letterSpacing: 0.5,
  },
  badgeRow: { flexDirection: 'row', gap: 8 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { color: THEME.white, fontSize: 11, fontWeight: '600' },

  /* Sections */
  section: {
    marginHorizontal: 20,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 10,
  },
  sectionAccent: {
    width: 4,
    height: 20,
    borderRadius: 2,
    backgroundColor: THEME.greenLight,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: THEME.textDark,
    letterSpacing: 0.2,
  },
  bio: {
    fontSize: 14,
    lineHeight: 22,
    color: THEME.textSoft,
    marginBottom: 20,
  },
  statRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: THEME.cardBg,
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: THEME.green,
  },
  statLabel: {
    fontSize: 11,
    color: THEME.textSoft,
    marginTop: 2,
    fontWeight: '500',
  },

  /* Skills */
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.greenPale,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: THEME.greenMid,
  },
  chipLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.textDark,
    marginRight: 6,
  },

  /* CTA */
  ctaSection: { alignItems: 'center', marginTop: 32, marginHorizontal: 20 },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: THEME.green,
    borderRadius: 30,
    paddingHorizontal: 36,
    paddingVertical: 15,
    width: '100%',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: THEME.green,
        shadowOpacity: 0.35,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 12,
      },
      android: { elevation: 8 },
    }),
  },
  ctaText: { color: THEME.white, fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
  ctaHint: { marginTop: 10, fontSize: 12, color: THEME.textSoft, fontStyle: 'italic' },

  /* Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: THEME.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: THEME.greenMid,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: THEME.textDark,
    marginBottom: 6,
  },
  modalSubtitle: {
    fontSize: 13,
    color: THEME.textSoft,
    marginBottom: 22,
  },
  contactOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: THEME.greenPale,
    gap: 14,
  },
  contactIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactOptionLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
  modalClose: {
    marginTop: 22,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: THEME.cardBg,
  },
  modalCloseText: { color: THEME.textSoft, fontSize: 14, fontWeight: '600' },
});