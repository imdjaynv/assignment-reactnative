import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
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
};

// ─── Types ────────────────────────────────────────────────────────────────────

type ProjectCategory = 'All' | 'Branding' | 'Web Design';

interface ProjectTag {
  label: string;
  color: string;
}

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: ProjectTag[];
  category: Exclude<ProjectCategory, 'All'>;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconBg: string;
  date: string;
 
  logo?: ImageSourcePropType;

  images?: ImageSourcePropType[];
}

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'ATHENA',
    subtitle: 'Capstone project — logo design',
    description:
      'Logo design for ATHENA, our capstone project titled "An Automated Research Management and Monitoring System with Analytics and Research Support Tools." The mark was designed to feel academic and data-driven while staying clean and easy to reproduce across the system\'s interface, documents, and presentation materials.',
    tags: [
      { label: 'Figma', color: '#2D6A4F' },
      { label: 'Branding', color: '#52B788' },
      { label: 'Logo Design', color: '#FF6B35' },
    ],
    category: 'Branding',
    icon: 'school-outline',
    iconBg: '#D8F3DC',
    date: 'April 2026',
    logo: require('../../assets/images/logo.png'),
    images: [require('../../assets/images/logo.png')],
  },
  {
    id: '2',
    title: 'AURALYTIX',
    subtitle: 'Data Cleaning & Analytics System — branding',
    description:
      'Brand identity for our Data Cleaning and Analytics System project, made for BAT403 – Foundations of Enterprise Data Management. The name "AURALYTIX" and its mark were built around the idea of clear, trustworthy data — paired with a colour and type direction meant to feel modern and analytical.',
    tags: [
      { label: 'Figma', color: '#2D6A4F' },
      { label: 'Branding', color: '#52B788' },
      { label: 'Identity Design', color: '#3178C6' },
    ],
    category: 'Branding',
    icon: 'bar-chart-outline',
    iconBg: '#E3F2FD',
    date: 'May 2026',
    logo: require('../../assets/images/auralytix.png'),
    images: [
      require('../../assets/images/auralytix.png'),
      require('../../assets/images/auralytix1.png'),
    ],
  },
  {
    id: '3',
    title: 'Stardust Beach Hotel',
    subtitle: 'Hotel reservation web system',
    description:
      'The Stardust Beach Hotel Reservation System is a web-based platform designed to modernize and automate the resort\'s reservation process, replacing manual booking with a streamlined online flow for guests. I handled the frontend, turning the design into a responsive, easy-to-use interface.',
    tags: [
      { label: 'Frontend', color: '#2D6A4F' },
      { label: 'Web Design', color: '#40916C' },
      { label: 'Responsive', color: '#3178C6' },
    ],
    category: 'Web Design',
    icon: 'bed-outline',
    iconBg: '#FFF3E0',
    date: 'Nov 2025',
    logo: require('../../assets/images/weblogo.png'),
    images: [
      require('../../assets/images/WEB.png'),
      require('../../assets/images/WEB1.png'),
      require('../../assets/images/WEB2.png'),
    ],
  },
  {
    id: '4',
    title: 'STAR Portal',
    subtitle: 'SK Federation transparency & reporting portal',
    description:
      'The SK Transparency, Accountability, and Reporting (STAR) Portal is a web-based information system created for the Sangguniang Kabataan Federation of Nasugbu, Batangas, to support transparent reporting of its programs and funds. I also worked on the frontend for this project.',
    tags: [
      { label: 'Frontend', color: '#2D6A4F' },
      { label: 'Web Design', color: '#40916C' },
      { label: 'Government Portal', color: '#FF6B35' },
    ],
    category: 'Web Design',
    icon: 'document-text-outline',
    iconBg: '#EDE7F6',
    date: 'Nov 2025',
    logo: require('../../assets/images/starlogo.png'),
    images: [
      require('../../assets/images/star1.png'),
      require('../../assets/images/star2.jpg'),
    ],
  },
];

const CATEGORIES: ProjectCategory[] = ['All', 'Branding', 'Web Design'];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeader({ title }: { title: string }): React.ReactElement {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionAccent} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

interface FilterPillProps {
  label: ProjectCategory;
  active: boolean;
  onPress: () => void;
  count: number;
}

function FilterPill({ label, active, onPress, count }: FilterPillProps): React.ReactElement {
  return (
    <TouchableOpacity
      style={[styles.pill, active && styles.pillActive]}
      activeOpacity={0.75}
      onPress={onPress}
    >
      <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
      {count > 0 && (
        <View style={[styles.pillBadge, active && styles.pillBadgeActive]}>
          <Text style={[styles.pillBadgeText, active && styles.pillBadgeTextActive]}>{count}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

interface ProjectCardProps {
  project: Project;
  onPress: () => void;
}

function ProjectCard({ project, onPress }: ProjectCardProps): React.ReactElement {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      {/* Card Header */}
      <View style={styles.cardHeader}>
        {project.logo ? (
          <Image source={project.logo} style={styles.cardIconBox} resizeMode="cover" />
        ) : (
          <View style={[styles.cardIconBox, { backgroundColor: project.iconBg }]}>
            <Ionicons name={project.icon} size={26} color={THEME.green} />
          </View>
        )}
        <View style={styles.cardHeaderText}>
          <Text style={styles.cardTitle}>{project.title}</Text>
          <Text style={styles.cardSubtitle}>{project.subtitle}</Text>
        </View>
        <Text style={styles.dateText}>{project.date}</Text>
      </View>

      {/* Divider */}
      <View style={styles.cardDivider} />

      {/* Description */}
      <Text style={styles.cardDesc} numberOfLines={3}>
        {project.description}
      </Text>

      {/* Tags */}
      <View style={styles.tagRow}>
        {project.tags.map((tag) => (
          <View key={tag.label} style={[styles.tag, { borderColor: tag.color + '44', backgroundColor: tag.color + '12' }]}>
            <Text style={[styles.tagText, { color: tag.color }]}>{tag.label}</Text>
          </View>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.cardFooter}>
        <Text style={styles.viewDetail}>View details</Text>
        <Ionicons name="arrow-forward" size={14} color={THEME.greenLight} />
      </View>
    </TouchableOpacity>
  );
}

// ─── Image Gallery ──────────────────────────────────────────────────────────

interface ImageGalleryProps {
  images: ImageSourcePropType[];
  fallbackIcon: React.ComponentProps<typeof Ionicons>['name'];
  fallbackBg: string;
}

function ImageGallery({ images, fallbackIcon, fallbackBg }: ImageGalleryProps): React.ReactElement {
  const [width, setWidth] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [viewerVisible, setViewerVisible] = useState<boolean>(false);
  const [viewerIndex, setViewerIndex] = useState<number>(0);

  if (images.length === 0) {
    return (
      <View style={[styles.detailImagePlaceholder, { backgroundColor: fallbackBg }]}>
        <Ionicons name={fallbackIcon} size={44} color={THEME.green} />
        <Text style={styles.detailImagePlaceholderText}>Photos coming soon</Text>
      </View>
    );
  }

  const openViewer = (index: number): void => {
    setViewerIndex(index);
    setViewerVisible(true);
  };

  return (
    <View style={styles.galleryWrap} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {width > 0 && (
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / width));
          }}
        >
          {images.map((img, i) => (
            <TouchableOpacity
              key={i}
              activeOpacity={0.9}
              onPress={() => openViewer(i)}
              style={{ width, height: 180 }}
            >
              <Image
                source={img}
                style={{ width, height: 180, borderRadius: 16 }}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {images.length > 1 && (
        <View style={styles.dotsRow}>
          {images.map((_, i) => (
            <View key={i} style={[styles.dot, i === activeIndex && styles.dotActive]} />
          ))}
        </View>
      )}

      <FullScreenImageViewer
        visible={viewerVisible}
        images={images}
        initialIndex={viewerIndex}
        onClose={() => setViewerVisible(false)}
      />
    </View>
  );
}


interface FullScreenImageViewerProps {
  visible: boolean;
  images: ImageSourcePropType[];
  initialIndex: number;
  onClose: () => void;
}

function FullScreenImageViewer({
  visible,
  images,
  initialIndex,
  onClose,
}: FullScreenImageViewerProps): React.ReactElement {
  const { width, height } = useWindowDimensions();
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
  const scrollRef = useRef<ScrollView>(null);

  // Jump straight to the photo that was tapped every time the viewer opens.
  useEffect(() => {
    if (visible) {
      setCurrentIndex(initialIndex);
      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({ x: initialIndex * width, animated: false });
      });
    }
  }, [visible, initialIndex, width]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <SafeAreaView style={styles.viewerBackdrop} edges={['top', 'bottom']}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width));
          }}
        >
          {images.map((img, i) => (
            <View key={i} style={{ width, height, alignItems: 'center', justifyContent: 'center' }}>
              <Image
                source={img}
                style={{ width, height: height * 0.8 }}
                resizeMode="contain"
              />
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity style={styles.viewerCloseBtn} activeOpacity={0.7} onPress={onClose}>
          <Ionicons name="close" size={24} color={THEME.white} />
        </TouchableOpacity>

        {images.length > 1 && (
          <View style={styles.viewerCounter}>
            <Text style={styles.viewerCounterText}>
              {currentIndex + 1} / {images.length}
            </Text>
          </View>
        )}
      </SafeAreaView>
    </Modal>
  );
}

// ─── Project Detail Modal ──────────────────────────────────────────────────────

interface ProjectDetailModalProps {
  project: Project | null;
  visible: boolean;
  onClose: () => void;
}

function ProjectDetailModal({ project, visible, onClose }: ProjectDetailModalProps): React.ReactElement | null {
  if (!project) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.detailCard} onPress={() => { }}>
          <View style={styles.modalHandle} />

          <ScrollView showsVerticalScrollIndicator={false} key={project.id}>
            <ImageGallery
              images={project.images ?? []}
              fallbackIcon={project.icon}
              fallbackBg={project.iconBg}
            />

            <View style={styles.detailHeaderRow}>
              {project.logo ? (
                <Image source={project.logo} style={styles.detailLogo} resizeMode="cover" />
              ) : (
                <View style={[styles.detailLogo, styles.detailLogoFallback, { backgroundColor: project.iconBg }]}>
                  <Ionicons name={project.icon} size={20} color={THEME.green} />
                </View>
              )}
              <View style={styles.detailHeaderText}>
                <Text style={styles.detailTitle}>{project.title}</Text>
                <Text style={styles.detailSubtitle}>{project.subtitle}</Text>
              </View>
            </View>

            <View style={styles.categoryPill}>
              <Text style={styles.categoryPillText}>{project.category}</Text>
            </View>

            <View style={styles.detailMetaRow}>
              <Ionicons name="calendar-outline" size={14} color={THEME.textSoft} />
              <Text style={styles.detailMetaText}>{project.date}</Text>
            </View>

            <View style={styles.detailDivider} />

            <Text style={styles.detailDescLabel}>About this project</Text>
            <Text style={styles.detailDesc}>{project.description}</Text>

            <View style={styles.tagRow}>
              {project.tags.map((tag) => (
                <View
                  key={tag.label}
                  style={[styles.tag, { borderColor: tag.color + '44', backgroundColor: tag.color + '12' }]}
                >
                  <Text style={[styles.tagText, { color: tag.color }]}>{tag.label}</Text>
                </View>
              ))}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.modalClose} activeOpacity={0.7} onPress={onClose}>
            <Text style={styles.modalCloseText}>Close</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ProjectsScreen(): React.ReactElement {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [detailVisible, setDetailVisible] = useState<boolean>(false);

  const filtered =
    activeFilter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  const countFor = (cat: ProjectCategory): number =>
    cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;

  const handleProjectPress = (project: Project): void => {
    setSelectedProject(project);
    setDetailVisible(true);
  };

  const closeDetail = (): void => {
    setDetailVisible(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={THEME.white} />

      {/* ── Top Bar ── */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.screenTitle}>Projects</Text>
          <Text style={styles.screenSub}>{PROJECTS.length} featured works</Text>
        </View>
        <View style={styles.topBarIcon}>
          <Ionicons name="color-palette" size={22} color={THEME.green} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Filter Pills ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {CATEGORIES.map((cat) => (
            <FilterPill
              key={cat}
              label={cat}
              active={activeFilter === cat}
              onPress={() => setActiveFilter(cat)}
              count={cat === 'All' ? 0 : countFor(cat)}
            />
          ))}
        </ScrollView>

        {/* ── Project Cards ── */}
        <View style={styles.section}>
          <SectionHeader
            title={activeFilter === 'All' ? 'All Projects' : `${activeFilter} Projects`}
          />

          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onPress={() => handleProjectPress(project)}
            />
          ))}
        </View>

        {/* ── Empty State ── */}
        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="folder-open-outline" size={52} color={THEME.greenMid} />
            <Text style={styles.emptyText}>No projects in this category yet.</Text>
          </View>
        )}
      </ScrollView>

      <ProjectDetailModal project={selectedProject} visible={detailVisible} onClose={closeDetail} />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: THEME.white },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40 },

  /* Top bar */
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: THEME.greenPale,
    backgroundColor: THEME.white,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: THEME.textDark,
    letterSpacing: 0.2,
  },
  screenSub: { fontSize: 12, color: THEME.textSoft, marginTop: 2 },
  topBarIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: THEME.greenPale,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Filters */
  filterRow: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 8,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: THEME.border,
    backgroundColor: THEME.white,
  },
  pillActive: {
    backgroundColor: THEME.green,
    borderColor: THEME.green,
  },
  pillText: { fontSize: 13, fontWeight: '600', color: THEME.textMid },
  pillTextActive: { color: THEME.white },
  pillBadge: {
    backgroundColor: THEME.greenPale,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  pillBadgeActive: { backgroundColor: 'rgba(255,255,255,0.25)' },
  pillBadgeText: { fontSize: 10, fontWeight: '700', color: THEME.green },
  pillBadgeTextActive: { color: THEME.white },

  /* Section */
  section: { marginHorizontal: 20 },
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

  /* Card */
  card: {
    backgroundColor: THEME.white,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: THEME.border,
    ...Platform.select({
      ios: {
        shadowColor: THEME.green,
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
      },
      android: { elevation: 3 },
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  cardIconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderText: { flex: 1 },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: THEME.textDark,
    letterSpacing: 0.1,
  },
  cardSubtitle: {
    fontSize: 12,
    color: THEME.textSoft,
    marginTop: 2,
    fontWeight: '500',
  },
  dateText: { fontSize: 11, color: THEME.textSoft, fontWeight: '600', marginTop: 2 },

  cardDivider: {
    height: 1,
    backgroundColor: THEME.greenPale,
    marginVertical: 12,
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 20,
    color: THEME.textSoft,
    marginBottom: 14,
  },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  tag: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  tagText: { fontSize: 11, fontWeight: '700' },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewDetail: { fontSize: 13, fontWeight: '600', color: THEME.greenLight },

  empty: { alignItems: 'center', paddingVertical: 48, gap: 12 },
  emptyText: { color: THEME.textSoft, fontSize: 14 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: THEME.greenMid,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalClose: {
    marginTop: 18,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: THEME.cardBg,
  },
  modalCloseText: { color: THEME.textSoft, fontSize: 14, fontWeight: '600' },

  /* Project detail card */
  detailCard: {
    backgroundColor: THEME.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 32,
    maxHeight: '88%',
  },
  galleryWrap: {
    marginBottom: 18,
    minHeight: 180,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.greenMid,
  },
  dotActive: {
    width: 16,
    backgroundColor: THEME.green,
  },
  detailImagePlaceholder: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 18,
  },
  detailImagePlaceholderText: {
    fontSize: 12,
    color: THEME.textSoft,
    fontWeight: '600',
  },
  detailHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  detailLogo: {
    width: 44,
    height: 44,
    borderRadius: 12,
  },
  detailLogoFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailHeaderText: { flex: 1 },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: THEME.greenPale,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 10,
  },
  categoryPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.green,
    letterSpacing: 0.3,
  },
  detailTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: THEME.textDark,
    marginBottom: 2,
  },
  detailSubtitle: {
    fontSize: 13,
    color: THEME.textSoft,
    fontWeight: '500',
  },
  detailMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  detailMetaText: {
    fontSize: 12,
    color: THEME.textSoft,
    fontWeight: '600',
  },
  detailDivider: {
    height: 1,
    backgroundColor: THEME.greenPale,
    marginBottom: 16,
  },
  detailDescLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.textDark,
    marginBottom: 8,
  },
  detailDesc: {
    fontSize: 14,
    lineHeight: 22,
    color: THEME.textSoft,
    marginBottom: 18,
  },

  /* Full-screen image viewer */
  viewerBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
  },
  viewerCloseBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewerCounter: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  viewerCounterText: {
    color: THEME.white,
    fontSize: 13,
    fontWeight: '600',
  },
});