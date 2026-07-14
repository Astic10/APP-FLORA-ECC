import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useSaved } from '@/contexts/saved-context';
import { useSideMenu } from '@/contexts/side-menu-context';
import { Palette, Spacing, Type } from '@/constants/theme';

type TopAppBarProps = {
  /** Si es true muestra botón de "menu" (drawer). Si es false muestra flecha "atrás". */
  variant?: 'menu' | 'back';
  title?: string;
  /** Oculta el botón de marcador (bookmark) del lado derecho. */
  hideBookmark?: boolean;
  onBackPress?: () => void;
};

export function TopAppBar({ variant = 'menu', title = 'Flora Médica', hideBookmark, onBackPress }: TopAppBarProps) {
  const { open } = useSideMenu();
  const router = useRouter();
  const { savedIds } = useSaved();

  return (
    <View style={styles.header}>
      {variant === 'menu' ? (
        <Pressable style={styles.iconButton} onPress={open} hitSlop={8}>
          <MaterialIcons name="menu" size={24} color={Palette.onSurfaceVariant} />
        </Pressable>
      ) : (
        <Pressable
          style={styles.iconButton}
          onPress={onBackPress ?? (() => router.back())}
          hitSlop={8}>
          <MaterialIcons name="arrow-back" size={24} color={Palette.primary} />
        </Pressable>
      )}

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      {hideBookmark ? (
        <View style={styles.iconButton} />
      ) : (
        <Pressable style={styles.iconButton} onPress={() => router.push('/guardados')} hitSlop={8}>
          <MaterialIcons
            name={savedIds.length > 0 ? 'bookmark' : 'bookmark-border'}
            size={24}
            color={Palette.primary}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.marginMobile,
    backgroundColor: 'rgba(242,248,255,0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(183,201,218,0.3)',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
  },
  title: {
    ...Type.headlineMd,
    fontSize: 20,
    color: Palette.primary,
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    zIndex: -1,
  },
});
