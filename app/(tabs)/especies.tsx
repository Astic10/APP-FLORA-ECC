import { useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

import { SpecimenCard } from '@/components/specimen-card';
import { TopAppBar } from '@/components/top-app-bar';
import { species, speciesFamilies } from '@/constants/species';
import { Palette, Radius, Spacing, Type } from '@/constants/theme';

export default function EspeciesScreen() {
  const [activeFamily, setActiveFamily] = useState<string>('Todas');
  const [query, setQuery] = useState('');
  const filtersRef = useRef<FlatList<string> | null>(null);

  const filtered = useMemo(() => {
    return species.filter((item) => {
      const matchesFamily = activeFamily === 'Todas' || item.taxonomia.familia === activeFamily;
      const normalizedQuery = query.trim().toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 ||
        item.nombreComun.toLowerCase().includes(normalizedQuery) ||
        item.nombreCientifico.toLowerCase().includes(normalizedQuery) ||
        item.etnobotanica.usoTradicional.toLowerCase().includes(normalizedQuery);

      return matchesFamily && matchesQuery;
    });
  }, [activeFamily, query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar variant="menu" />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.slug}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.headerSection}>
              <Text style={styles.title}>Catálogo de Especies</Text>
              <Text style={styles.subtitle}>Índice taxonómico de flora medicinal documentada.</Text>
            </View>

            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Buscar por nombre o uso..."
              placeholderTextColor={Palette.outline}
              style={styles.searchInput}
              returnKeyType="search"
            />

            <View style={styles.filtersWrapper}>
              <FlatList
                ref={filtersRef}
                horizontal
                data={speciesFamilies}
                keyExtractor={(item) => item}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filters}
                renderItem={({ item, index }) => {
                  const active = item === activeFamily;
                  return (
                    <Pressable
                      style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}
                      onPress={() => {
                        setActiveFamily(item);
                        filtersRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
                      }}>
                      {active && item !== 'Todas' ? (
                        <View style={styles.chipActiveInner}>
                          <Text style={[styles.chipText, active ? styles.chipTextActive : styles.chipTextInactive]}>
                            {item}
                          </Text>
                          <Pressable onPress={() => setActiveFamily('Todas')} hitSlop={6}>
                            <MaterialIcons name="close" size={12} color={Palette.onPrimary} />
                          </Pressable>
                        </View>
                      ) : (
                        <Text style={[styles.chipText, active ? styles.chipTextActive : styles.chipTextInactive]}>
                          {item}
                        </Text>
                      )}
                    </Pressable>
                  );
                }}
                onScrollToIndexFailed={() => {}}
              />
              <View style={styles.filtersFadeLeft} pointerEvents="none" />
              <View style={styles.filtersFadeRight} pointerEvents="none" />
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <SpecimenCard item={item} />
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No se encontraron especies</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Palette.background },
  listContent: { paddingHorizontal: Spacing.marginMobile, paddingBottom: Spacing.lg },
  headerSection: { marginTop: Spacing.sm, marginBottom: Spacing.md },
  title: { ...Type.headlineLgMobile, color: Palette.onSurface, marginBottom: 4 },
  subtitle: { ...Type.bodyMd, color: Palette.onSurfaceVariant },
  filtersWrapper: { position: 'relative' },
  filters: { gap: 12, paddingBottom: Spacing.lg },
  filtersFadeLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 24,
    backgroundColor: Palette.background,
    opacity: 0.7,
    zIndex: 1,
  },
  filtersFadeRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 24,
    backgroundColor: Palette.background,
    opacity: 0.7,
    zIndex: 1,
  },
  searchInput: {
    backgroundColor: Palette.surfaceContainerLowest,
    borderColor: Palette.outline,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.DEFAULT,
    color: Palette.onSurface,
    ...Type.bodyMd,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: Spacing.md,
  },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: Radius.full },
  chipActiveInner: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  chipActive: { backgroundColor: Palette.primary, borderWidth: 1, borderColor: Palette.onPrimary },
  chipInactive: { backgroundColor: Palette.surfaceContainer, borderWidth: 1, borderColor: 'rgba(183,201,218,0.5)' },
  chipText: { ...Type.labelCaps },
  chipTextActive: { color: Palette.onPrimary },
  chipTextInactive: { color: Palette.onSurfaceVariant },
  row: { gap: 12, marginBottom: 12 },
  cardWrap: { flex: 1 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingTop: Spacing.lg },
  emptyText: { ...Type.bodyMd, color: Palette.onSurfaceVariant },
});
