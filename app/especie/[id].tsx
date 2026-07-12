import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getSpeciesBySlug } from '@/constants/species';
import { Fonts, Palette, Radius, Shadow, Spacing, Type } from '@/constants/theme';
import { useSaved } from '@/contexts/saved-context';

export default function EspecieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isSaved, toggleSaved } = useSaved();
  const item = getSpeciesBySlug(id ?? '');

  if (!item) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.notFound}>Especie no encontrada.</Text>
      </SafeAreaView>
    );
  }

  const saved = isSaved(item.slug);
  const historyText = [item.historiaEvolucion.origen, item.historiaEvolucion.dispersion, item.historiaEvolucion.evolucion]
    .filter(Boolean)
    .join('\n\n');
  const marketText = [
    ...item.comercio.exportacion.map((entry) => `Exportación — ${entry.pais}: ${entry.detalle}`),
    ...item.comercio.importacion.map((entry) => `Importación — ${entry.pais}: ${entry.detalle}`),
  ].join('\n\n');
  const taxonomyLine = [
    item.taxonomia.reino,
    item.taxonomia.division,
    item.taxonomia.clase,
    item.taxonomia.familia,
    item.taxonomia.genero,
  ].join(' > ');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.iconButton} onPress={() => router.back()} hitSlop={8}>
          <MaterialIcons name="arrow-back" size={22} color={Palette.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Ficha Técnica</Text>
        <View style={styles.headerActions}>
          <Pressable onPress={() => WebBrowser.openBrowserAsync('https://ecotec.edu.ec/')}>
            <Text style={styles.webLink}>Sitio Web</Text>
          </Pressable>
          <Pressable style={styles.iconButton} onPress={() => toggleSaved(item.slug)} hitSlop={8}>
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
          <Image source={{ uri: item.multimediaPrincipal.imagenUrl }} style={styles.heroImage} resizeMode="contain" />
        </View>
        <Text style={styles.name}>{item.nombreComun}</Text>
        <Text style={styles.latin}>{item.nombreCientifico}</Text>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Descripción</Text>
          <Text style={styles.blockBody}>{item.descripcion}</Text>
        </View>

        <View style={styles.specCard}>
          <View style={styles.specHeader}>
            <Text style={styles.specHeaderText}>Especificaciones Botánicas</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Familia</Text>
            <Text style={styles.specValue}>{item.taxonomia.familia}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Clasificación</Text>
            <Text style={[styles.specValue, styles.specValueRight]}>{item.etnobotanica.clasificacion}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Parte utilizada</Text>
            <Text style={[styles.specValue, styles.specValueRight]}>{item.etnobotanica.parteUtilizada}</Text>
          </View>
          <View style={[styles.specRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.specLabel}>Uso tradicional</Text>
            <Text style={[styles.specValue, styles.specValueRight]}>{item.etnobotanica.usoTradicional}</Text>
          </View>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Línea taxonómica</Text>
          <Text style={styles.taxonomyText}>{taxonomyLine}</Text>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Introducción</Text>
          <Text style={styles.blockBody}>{item.perfilEtnobotanico}</Text>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Historia</Text>
          <Text style={styles.blockBody}>{historyText}</Text>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Composición Química</Text>
          <View style={styles.chemistryWrap}>
            {item.compuestosQuimicos.map((compound) => (
              <View key={compound.nombre} style={styles.chemistryChip}>
                <MaterialIcons name="science" size={14} color={Palette.primary} />
                <View style={styles.chemistryChipContent}>
                  <Text style={styles.chemistryChipText}>{compound.nombre}</Text>
                  {compound.detalle ? <Text style={styles.chemistryDetail}>{compound.detalle}</Text> : null}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.marketCard}>
          <View style={styles.marketHeader}>
            <MaterialIcons name="public" size={20} color={Palette.primary} />
            <Text style={styles.marketTitle}>Mercado Global</Text>
          </View>
          <Text style={styles.marketBody}>{marketText}</Text>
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
  taxonomyText: { ...Type.bodyLg, color: Palette.onSurfaceVariant, lineHeight: 26 },
  chemistryWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chemistryChip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    borderWidth: 1,
    borderColor: Palette.outlineVariant,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radius.DEFAULT,
    maxWidth: '100%',
  },
  chemistryChipContent: { flexShrink: 1 },
  chemistryChipText: { ...Type.labelCaps, color: Palette.onSurface },
  chemistryDetail: { ...Type.caption, color: Palette.onSurfaceVariant, marginTop: 2 },
  marketCard: { backgroundColor: Palette.surfaceContainer, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.md },
  marketHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: Spacing.sm },
  marketTitle: { ...Type.headlineMd, fontSize: 20, color: Palette.primary },
  marketBody: { ...Type.bodyMd, color: Palette.onSurfaceVariant },
});
