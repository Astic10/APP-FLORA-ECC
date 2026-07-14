import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SpecimenCard } from '@/components/specimen-card';
import { TopAppBar } from '@/components/top-app-bar';
import { species, speciesFamilies } from '@/constants/species';
import { Palette, Radius, Spacing, Type } from '@/constants/theme';

export default function EspeciesScreen() {
  const [activeFamily, setActiveFamily] = useState<(typeof speciesFamilies)[number]>('Todas');

  const filtered = useMemo(() => {
    if (activeFamily === 'Todas') return species;
    return species.filter((item) => item.family === activeFamily);
  }, [activeFamily]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar variant="menu" />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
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

            <FlatList
              horizontal
              data={speciesFamilies}
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filters}
              renderItem={({ item }) => {
                const active = item === activeFamily;
                return (
                  <Pressable
                    style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}
                    onPress={() => setActiveFamily(item)}>
                    <Text style={[styles.chipText, active ? styles.chipTextActive : styles.chipTextInactive]}>
                      {item}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <SpecimenCard item={item} />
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
  filters: { gap: 12, paddingBottom: Spacing.lg },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: Radius.full },
  chipActive: { backgroundColor: Palette.primary },
  chipInactive: { backgroundColor: Palette.surfaceContainer, borderWidth: 1, borderColor: 'rgba(183,201,218,0.5)' },
  chipText: { ...Type.labelCaps },
  chipTextActive: { color: Palette.onPrimary },
  chipTextInactive: { color: Palette.onSurfaceVariant },
  row: { gap: 12, marginBottom: 12 },
  cardWrap: { flex: 1 },
});
