import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { getAccentByFamily, type Species } from '@/constants/species';
import { Palette, Radius, Type } from '@/constants/theme';

export function SpecimenCard({ item }: { item: Species }) {
  const router = useRouter();

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push({ pathname: '/especie/[id]', params: { id: item.slug } })}>
      <View style={[styles.accentBar, { backgroundColor: getAccentByFamily(item.taxonomia.familia) }]} />
      <View style={styles.imageWrap}>
        <Image source={{ uri: item.multimediaPrincipal.imagenUrl }} style={styles.image} resizeMode="cover" />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.nombreComun}
        </Text>
        <Text style={styles.latin} numberOfLines={1}>
          {item.nombreCientifico}
        </Text>
        <View style={styles.familyRow}>
          <Text style={[styles.family, { color: getAccentByFamily(item.taxonomia.familia) }]}> 
            {item.taxonomia.familia.toUpperCase()}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Palette.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: 'rgba(191,202,186,0.3)',
    borderRadius: Radius.DEFAULT,
    overflow: 'hidden',
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    zIndex: 10,
  },
  imageWrap: {
    aspectRatio: 1,
    width: '100%',
    backgroundColor: Palette.surfaceContainer,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(191,202,186,0.3)',
  },
  name: {
    ...Type.headlineMd,
    fontSize: 18,
    lineHeight: 22,
    color: Palette.onSurface,
    marginBottom: 4,
  },
  latin: {
    ...Type.bodyMd,
    fontSize: 13,
    lineHeight: 17,
    fontStyle: 'italic',
    color: Palette.onSurfaceVariant,
    marginBottom: 8,
  },
  familyRow: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(191,202,186,0.3)',
  },
  family: {
    ...Type.labelCaps,
  },
});
