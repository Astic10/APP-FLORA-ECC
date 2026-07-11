import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getSpeciesById } from '@/constants/species';
import { Fonts, Palette, Radius, Shadow, Spacing, Type } from '@/constants/theme';
import { useSaved } from '@/contexts/saved-context';

export default function EspecieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isSaved, toggleSaved } = useSaved();
  const item = getSpeciesById(id ?? '');

  if (!item) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.notFound}>Especie no encontrada.</Text>
      </SafeAreaView>
    );
  }

  const saved = isSaved(item.id);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.iconButton} onPress={() => router.back()} hitSlop={8}>
          <MaterialIcons name="arrow-back" size={22} color={Palette.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Ficha Técnica</Text>
        <View style={styles.headerActions}>
          <Pressable onPress={() => WebBrowser.openBrowserAsync('https://www.uees.edu.ec')}>
            <Text style={styles.webLink}>Sitio Web</Text>
          </Pressable>
          <Pressable style={styles.iconButton} onPress={() => toggleSaved(item.id)} hitSlop={8}>
            <MaterialIcons
              name={saved ? 'bookmark' : 'bookmark-border'}
              size={22}
              color={saved ? Palette.primary : Palette.onSurfaceVariant}
            />
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroImageWrap}>
          <Image source={{ uri: item.image }} style={styles.heroImage} resizeMode="contain" />
        </View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.latin}>{item.latin}</Text>

        <View style={styles.specCard}>
          <View style={styles.specHeader}>
            <Text style={styles.specHeaderText}>Especificaciones Botánicas</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Familia</Text>
            <Text style={styles.specValue}>{item.family}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Categoría</Text>
            <View style={styles.categoryChips}>
              {item.categories.map((c) => (
                <View key={c} style={styles.categoryChip}>
                  <Text style={styles.categoryChipText}>{c}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Partes Utilizadas</Text>
            <Text style={styles.specValue}>{item.partsUsed}</Text>
          </View>
          <View style={[styles.specRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.specLabel}>Usos Medicinales</Text>
            <Text style={[styles.specValue, styles.specValueRight]}>{item.medicinalUses}</Text>
          </View>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Introducción</Text>
          <Text style={styles.blockBody}>{item.intro}</Text>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Historia</Text>
          <Text style={styles.blockBody}>{item.history}</Text>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Composición Química</Text>
          <View style={styles.chemistryWrap}>
            {item.chemistry.map((c) => (
              <View key={c} style={styles.chemistryChip}>
                <MaterialIcons name="science" size={14} color={Palette.primary} />
                <Text style={styles.chemistryChipText}>{c}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.marketCard}>
          <View style={styles.marketHeader}>
            <MaterialIcons name="public" size={20} color={Palette.primary} />
            <Text style={styles.marketTitle}>Mercado Global</Text>
          </View>
          <Text style={styles.marketBody}>{item.market}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Palette.background },
  notFound: { ...Type.bodyMd, textAlign: 'center', marginTop: 40 },
  header: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.marginMobile,
  },
  iconButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 9999 },
  headerTitle: { ...Type.headlineMd, fontSize: 20, color: Palette.primary },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  webLink: { ...Type.bodyMd, color: Palette.primary, fontFamily: Type.labelCaps.fontFamily, paddingHorizontal: 6 },
  content: { paddingHorizontal: Spacing.marginMobile, paddingBottom: Spacing.lg },
  heroImageWrap: {
    width: '100%',
    aspectRatio: 1,
    maxWidth: 360,
    alignSelf: 'center',
    borderRadius: Radius.lg,
    backgroundColor: Palette.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Palette.hairline,
    marginBottom: Spacing.md,
    ...Shadow.soft,
    padding: 8,
    overflow: 'hidden',
  },
  heroImage: { width: '100%', height: '100%' },
  name: { ...Type.displaySpecimen, color: Palette.primary, marginBottom: 4 },
  latin: { ...Type.headlineMd, fontSize: 20, fontStyle: 'italic', color: Palette.onSurfaceVariant, marginBottom: Spacing.md },
  specCard: {
    borderWidth: 1,
    borderColor: 'rgba(191,202,186,0.3)',
    borderRadius: Radius.DEFAULT,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  specHeader: {
    backgroundColor: Palette.surfaceContainerLow,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(191,202,186,0.3)',
  },
  specHeaderText: { ...Type.labelCaps, color: Palette.slate },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(191,202,186,0.3)',
    backgroundColor: Palette.surfaceContainerLowest,
  },
  specLabel: { ...Type.bodyMd, fontFamily: Fonts.sansSemiBold, color: Palette.onSurfaceVariant },
  specValue: { ...Type.bodyMd, color: Palette.onSurface },
  specValueRight: { textAlign: 'right', maxWidth: 190 },
  categoryChips: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' },
  categoryChip: { backgroundColor: 'rgba(254,215,202,0.5)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 9999 },
  categoryChipText: { ...Type.caption, color: Palette.secondary },
  block: { marginBottom: Spacing.lg },
  blockTitle: { ...Type.headlineMd, fontSize: 21, color: Palette.primary, marginBottom: Spacing.sm },
  blockBody: { ...Type.bodyLg, color: Palette.onSurfaceVariant, lineHeight: 26 },
  chemistryWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chemistryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: Palette.outlineVariant,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radius.DEFAULT,
  },
  chemistryChipText: { ...Type.labelCaps, color: Palette.onSurface },
  marketCard: { backgroundColor: Palette.surfaceContainer, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.md },
  marketHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: Spacing.sm },
  marketTitle: { ...Type.headlineMd, fontSize: 20, color: Palette.primary },
  marketBody: { ...Type.bodyMd, color: Palette.onSurfaceVariant },
});
