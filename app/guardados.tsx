import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { species } from '@/constants/species';
import { Palette, Radius, Shadow, Spacing, Type } from '@/constants/theme';
import { useSaved } from '@/contexts/saved-context';

export default function GuardadosScreen() {
  const router = useRouter();
  const { savedIds, toggleSaved } = useSaved();
  const savedSpecies = species.filter((item) => savedIds.includes(item.slug));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.iconButton} onPress={() => router.back()} hitSlop={8}>
          <MaterialIcons name="arrow-back" size={22} color={Palette.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>Elementos Guardados</Text>
        <View style={styles.iconButton} />
      </View>

      <View style={styles.tabs}>
        <View style={styles.tabActive}>
          <Text style={styles.tabActiveText}>Especies</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {savedSpecies.length === 0 ? (
          <Text style={styles.emptyText}>Aún no has guardado ninguna especie.</Text>
        ) : (
          savedSpecies.map((item) => (
            <Pressable
              key={item.slug}
              style={styles.card}
              onPress={() => router.push({ pathname: '/especie/[id]', params: { id: item.slug } })}>
              <View style={styles.thumbWrap}>
                <Image source={{ uri: item.multimediaPrincipal.imagenUrl }} style={styles.thumb} resizeMode="cover" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardName} numberOfLines={1}>
                  {item.nombreComun}
                </Text>
                <Text style={styles.cardLatin} numberOfLines={1}>
                  {item.nombreCientifico}
                </Text>
              </View>
              <Pressable style={styles.bookmarkButton} onPress={() => toggleSaved(item.slug)} hitSlop={8}>
                <MaterialIcons name="bookmark" size={22} color={Palette.primary} />
              </Pressable>
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Palette.background },
  header: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.marginMobile,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(183,201,218,0.3)',
  },
  iconButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { ...Type.headlineMd, color: Palette.primary },
  tabs: { flexDirection: 'row', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: Palette.outlineVariant, paddingTop: Spacing.md },
  tabActive: { paddingBottom: 12, borderBottomWidth: 2, borderBottomColor: Palette.primary },
  tabActiveText: { ...Type.bodyMd, fontFamily: Type.labelCaps.fontFamily, color: Palette.primary },
  list: { paddingHorizontal: Spacing.marginMobile, paddingTop: Spacing.md, paddingBottom: Spacing.lg, gap: 12 },
  emptyText: { ...Type.bodyMd, color: Palette.onSurfaceVariant, textAlign: 'center', marginTop: Spacing.lg },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Palette.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Palette.outlineVariant,
    padding: Spacing.md,
    borderRadius: Radius.DEFAULT,
    ...Shadow.soft,
    shadowOpacity: 0.05,
  },
  thumbWrap: { width: 72, height: 72, borderRadius: Radius.DEFAULT, overflow: 'hidden', backgroundColor: Palette.surfaceContainer, borderWidth: 1, borderColor: Palette.outlineVariant },
  thumb: { width: '100%', height: '100%' },
  cardInfo: { flex: 1, minWidth: 0 },
  cardName: { ...Type.headlineMd, fontSize: 18, color: Palette.onSurface },
  cardLatin: { ...Type.caption, fontStyle: 'italic', color: Palette.onSurfaceVariant },
  bookmarkButton: { padding: 8 },
});
