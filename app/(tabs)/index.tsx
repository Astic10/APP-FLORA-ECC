import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { species, speciesFamilies } from '@/constants/species';

import { TopAppBar } from '@/components/top-app-bar';
import { Palette, Radius, Shadow, Spacing, Type } from '@/constants/theme';

const GALLERY_IMAGES = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDLWjdZvQeXw-54glKQNFbk28AhCWccHJ8Ogv1D1CSo3A3mR1xuyzTHjY6HrSz_cdKQULti8X3HqWloEUJ1OXFy4QZweuNCEMIiJBK1lPHP_xIQ3VvWkPuhYatiDgH4Qg5RDmg5xM5EnYR-uB7B8edaTRMmBhFVsdKvdD74pGny6Jq4RlCQAm5gnoyJzPkebuG4QzuC_57b4xQi-IuUpg4NWkhMHK0dWna6HdVSPZlz82TJLgAExWe8JAB4ZE2VSpUTGY_kZCy5ZA',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDydC5WUiVcJobMNPUVxlc3jmULR826BQTD2X6-4mdG1GNyXfJ3EQ3GQ6-gqTvT_WPD9Y8cx2yxsGro6eRM3LpIf49Nh4nz_cN4dXxQzmgU_ysHVrv4zvs--AS7X168hUDFHwDqA2KFm_cJhTcmxB5QF-vXCXGc6ZJFz_sq42EdKv7XgmGSR-nUR47UssXH-7kii1Dz5gMHsi37wtNhGyOAiaDim8wmtdgKoK_95qNrlxASyCuUWCztMDqtXkoRKYS2a47vOFB1lQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDEDx0bhurE3Cw_LFpe4FCjtqxFl7z-FYFhNFAz5m6tFaDdCze98n0McV67vl0cBJ5ChpkTkLYiWMCfLKTGP7n4zBV1AdxzKYRuJJuIbCSdGHUiNN8oA8VcpnD1owrB4deKMzmACD2ZlgvrZebfBkVKkYGoI_N62-0T3jSwZ52zcYGPsH8hVI4_xZ3ES5cA6OlZDbgkyN-GzJ3P01cUleWyx2CNEWoYkhooPFF9xo0PsXcqY_mWfX-rcXGrzEcGchozWXtXuHCJng',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDiSOv33GefRpVVYlqt80EmzPGHZa19eXUpAEWMnUTOcmQcne-GPNkgLemMalVEZ86DmsEBLsYYBodq3qBOFLkJL0yahSPjLbFLf_IVxbDVG536NgOUU31e0Ez8Mq9jg6O-lHZOb3NQARufFtOGeye-OHjZahShc6YDLF45Qbmb5Zi0s6WzvSRhuO09XrR3SX2XExzrBRDBImWDikfaFer0HZQ1IHGW16RB_xBe_VlKyXzV-XCw5ec3D7Nidl1-g1jmwUhAIiriOA',
];

export default function InicioScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar variant="menu" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.eyebrow}>Bienvenido al Archivo Botánico</Text>
          <Text style={styles.headline}>Explora el herbario</Text>
        </View>

        <Pressable style={styles.searchBar} onPress={() => router.push('/(tabs)/especies')}>
          <MaterialIcons name="search" size={20} color={Palette.onSurfaceVariant} />
          <Text style={styles.searchPlaceholder}>Buscar especies, componentes fitoquímicos...</Text>
        </Pressable>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: 'rgba(10,35,60,0.15)' }]}>
              <MaterialIcons name="eco" size={20} color={Palette.primary} />
            </View>
            <View>
              <Text style={styles.statNumber}>{species.length}</Text>
              <Text style={styles.statLabel}>Especies Catalogadas</Text>
            </View>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: 'rgba(207,245,245,0.4)' }]}>
              <MaterialIcons name="category" size={20} color={Palette.tertiary} />
            </View>
            <View>
              <Text style={[styles.statNumber, { color: Palette.tertiary }]}>{speciesFamilies.length - 1}</Text>
              <Text style={styles.statLabel}>Familias Botánicas</Text>
            </View>
          </View>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>Colección Destacada</Text>
          </View>
          <Text style={styles.heroTitle}>Saber Ancestral</Text>
          <Text style={styles.heroBody}>
            Descubre las especies medicinales utilizadas históricamente en el cuidado clínico y su
            documentación fotográfica detallada.
          </Text>
          <Pressable style={styles.heroButton} onPress={() => router.push('/(tabs)/especies')}>
            <Text style={styles.heroButtonText}>Explorar Colección</Text>
            <MaterialIcons name="arrow-forward" size={18} color={Palette.onPrimary} />
          </Pressable>

          <View style={styles.gallery}>
            {GALLERY_IMAGES.map((uri) => (
              <View key={uri} style={styles.galleryCell}>
                <Image source={{ uri }} style={styles.galleryImage} resizeMode="cover" />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Palette.background },
  content: { paddingHorizontal: Spacing.marginMobile, paddingBottom: Spacing.lg, paddingTop: Spacing.md },
  section: { marginBottom: Spacing.sm },
  eyebrow: { ...Type.bodyMd, color: Palette.onSurfaceVariant },
  headline: { ...Type.headlineLgMobile, color: Palette.onSurface, marginTop: 4 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Palette.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: 'rgba(183,201,218,0.5)',
    borderRadius: Radius.DEFAULT,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: Spacing.md,
    ...Shadow.soft,
    shadowOpacity: 0.04,
  },
  searchPlaceholder: { ...Type.bodyMd, color: Palette.outline, flexShrink: 1 },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(183,201,218,0.3)',
    paddingVertical: 16,
    marginBottom: Spacing.md,
  },
  statItem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  statIcon: { width: 36, height: 36, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  statNumber: { ...Type.headlineMd, color: Palette.primary },
  statLabel: { ...Type.labelCaps, color: Palette.onSurfaceVariant, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: 'rgba(183,201,218,0.3)' },
  hero: {
    backgroundColor: Palette.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: 'rgba(183,201,218,0.3)',
    borderRadius: Radius.lg,
    overflow: 'hidden',
    padding: Spacing.md,
    ...Shadow.soft,
    shadowOpacity: 0.04,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(10,35,60,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
    marginBottom: Spacing.sm,
  },
  heroBadgeText: { ...Type.labelCaps, color: Palette.onSurfaceVariant },
  heroTitle: { ...Type.displaySpecimen, color: Palette.onSurface, marginBottom: Spacing.sm },
  heroBody: { ...Type.bodyMd, color: Palette.onSurfaceVariant, marginBottom: Spacing.md },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    backgroundColor: Palette.primary,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: Radius.DEFAULT,
    marginBottom: Spacing.md,
  },
  heroButtonText: { ...Type.bodyMd, fontFamily: Type.labelCaps.fontFamily, color: Palette.onPrimary },
  gallery: { flexDirection: 'row', flexWrap: 'wrap', gap: 1, backgroundColor: 'rgba(183,201,218,0.3)' },
  galleryCell: { width: '49.7%', aspectRatio: 1, backgroundColor: Palette.surfaceContainerLowest, padding: 4 },
  galleryImage: { width: '100%', height: '100%', borderRadius: 6 },
});
