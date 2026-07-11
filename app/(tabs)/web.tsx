import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as WebBrowser from 'expo-web-browser';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopAppBar } from '@/components/top-app-bar';
import { Palette, Radius, Spacing, Type } from '@/constants/theme';

const LAB_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAjRI3ar5yJi4aDnS1Jwj8uv2x62Ya42RBx3vx4G9-p7kr_4n01tRJzXNWIexcw5iNbqJ2BzNSV0DFhLSjGToYCN22eW4CTc4L2qXUPOFJhhNqDyblcOvcwpUhKybleqVHooPn85Ds4-vCfFZyZKRPUVCiz8NkEW_FJGQSiNlMcH7LVB6bKOhE1T_brlodhQ5yOEwmodpQ3MPVCIr5VagAhu44eW3pSNkJEc_JNHxqAy1ktSJSjnkg';

export default function WebScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar variant="menu" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <Text style={styles.eyebrow}>ARCHIVE 001 / INSTITUCIONAL</Text>
          <Text style={styles.heroTitle}>
            Un puente entre la sabiduría botánica ancestral y la precisión de laboratorio.
          </Text>
          <Text style={styles.heroBody}>
            Explora nuestras colecciones digitales, la metodología revisada por pares y el archivo herbario
            completo mantenido por la Fundación Flora Médica.
          </Text>
          <View style={styles.labImageWrap}>
            <Image source={{ uri: LAB_IMAGE }} style={styles.labImage} resizeMode="cover" />
            <View style={styles.labCaptionWrap}>
              <Text style={styles.labCaption}>Laboratorio de Análisis Fitoquímico</Text>
            </View>
          </View>
        </View>

        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>Sobre Nosotros</Text>
          <Text style={styles.aboutBody}>
            La Fundación Flora Médica se dedica a la preservación y validación científica del patrimonio
            botánico ancestral. Nuestra misión es tender un puente entre la sabiduría milenaria de las
            comunidades locales y el rigor de la investigación fitoquímica contemporánea.
          </Text>

          <View style={styles.ctaCard}>
            <Text style={styles.ctaTitle}>¿Desea profundizar en nuestra investigación?</Text>
            <Text style={styles.ctaBody}>
              Acceda a nuestro portal completo para explorar el herbario digital y publicaciones
              científicas.
            </Text>
            <Pressable
              style={styles.ctaButton}
              onPress={() => WebBrowser.openBrowserAsync('https://www.uees.edu.ec')}>
              <Text style={styles.ctaButtonText}>VISITAR PORTAL INSTITUCIONAL</Text>
              <MaterialIcons name="open-in-new" size={16} color={Palette.white} />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Palette.background },
  heroSection: {
    backgroundColor: Palette.surfaceContainerLow,
    paddingHorizontal: Spacing.marginMobile,
    paddingVertical: Spacing.lg,
  },
  eyebrow: { ...Type.labelCaps, color: Palette.primary, marginBottom: Spacing.sm },
  heroTitle: { ...Type.displaySpecimen, color: Palette.primary, marginBottom: Spacing.sm },
  heroBody: { ...Type.bodyLg, color: Palette.onSurfaceVariant, marginBottom: Spacing.sm },
  labImageWrap: {
    width: '100%',
    height: 220,
    borderRadius: Radius.md,
    overflow: 'hidden',
    marginTop: 4,
  },
  labImage: { width: '100%', height: '100%' },
  labCaptionWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: Spacing.md,
    backgroundColor: 'rgba(13,99,27,0.55)',
  },
  labCaption: { ...Type.headlineMd, fontSize: 18, color: Palette.white },
  aboutSection: { paddingHorizontal: Spacing.marginMobile, paddingVertical: Spacing.lg },
  aboutTitle: { ...Type.headlineMd, color: Palette.primary, marginBottom: Spacing.sm },
  aboutBody: { ...Type.bodyLg, color: Palette.onSurfaceVariant, marginBottom: Spacing.md },
  ctaCard: {
    backgroundColor: Palette.primaryContainer,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  ctaTitle: { ...Type.headlineMd, fontSize: 20, textAlign: 'center', color: Palette.white },
  ctaBody: { ...Type.bodyMd, textAlign: 'center', color: 'rgba(255,255,255,0.9)' },
  ctaButton: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Palette.primary,
    paddingVertical: 16,
    borderRadius: Radius.DEFAULT,
    marginTop: 4,
  },
  ctaButtonText: { ...Type.labelCaps, color: Palette.white },
});
