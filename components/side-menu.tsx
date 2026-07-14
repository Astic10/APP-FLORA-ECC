import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Palette, Spacing, Type } from '@/constants/theme';
import { useSideMenu } from '@/contexts/side-menu-context';

const LINKS = [
  { href: '/(tabs)', label: 'Inicio', icon: 'home' as const },
  { href: '/(tabs)/especies', label: 'Especies', icon: 'sprout' as const },
  { href: '/(tabs)/blog', label: 'Blog', icon: 'article' as const },
  { href: '/(tabs)/web', label: 'Sitio Web', icon: 'public' as const },
];

export function SideMenu() {
  const { isOpen, close } = useSideMenu();
  const router = useRouter();

  return (
    <Modal visible={isOpen} animationType="fade" transparent onRequestClose={close}>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
        <SafeAreaView style={styles.drawer} edges={['top', 'bottom']}>
          <View style={styles.headerRow}>
            <Text style={styles.brand}>Flora Médica</Text>
            <Pressable style={styles.closeButton} onPress={close} hitSlop={8}>
              <MaterialIcons name="close" size={22} color={Palette.onSurface} />
            </Pressable>
          </View>
          <View style={styles.divider} />

          <View style={styles.links}>
            {LINKS.map((link) => (
              <Pressable
                key={link.href}
                style={styles.link}
                onPress={() => {
                  close();
                  router.push(link.href as never);
                }}>
                {link.icon === 'sprout' ? (
                  <MaterialCommunityIcons name="sprout-outline" size={22} color={Palette.onSurfaceVariant} />
                ) : (
                  <MaterialIcons name={link.icon} size={22} color={Palette.onSurfaceVariant} />
                )}
                <Text style={styles.linkLabel}>{link.label}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2026 Flora Médica</Text>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(10,35,60,0.3)',
  },
  drawer: {
    width: 288,
    height: '100%',
    backgroundColor: Palette.surface,
    paddingHorizontal: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
  },
  brand: {
    ...Type.headlineMd,
    color: Palette.primary,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Palette.outlineVariant,
    opacity: 0.3,
    marginBottom: Spacing.xs,
  },
  links: {
    gap: 4,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderRadius: 12,
  },
  linkLabel: {
    ...Type.bodyMd,
    color: Palette.onSurfaceVariant,
  },
  footer: {
    marginTop: 'auto',
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(183,201,218,0.3)',
    alignItems: 'center',
  },
  footerText: {
    ...Type.caption,
    color: Palette.onSurfaceVariant,
  },
});
