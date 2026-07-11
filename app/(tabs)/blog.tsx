import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopAppBar } from '@/components/top-app-bar';
import { blogPosts, shortPosts } from '@/constants/blog';
import { Palette, Radius, Spacing, Type } from '@/constants/theme';

export default function BlogScreen() {
  const [featured, ...rest] = blogPosts;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar variant="menu" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Bitácora Científica</Text>
          <Text style={styles.subtitle}>
            Investigaciones recientes, ensayos clínicos y monografías botánicas documentadas por nuestro
            equipo de biólogos.
          </Text>
        </View>

        {featured ? (
          <View style={styles.featuredCard}>
            <Image source={{ uri: featured.image }} style={styles.featuredImage} resizeMode="cover" />
            <View style={styles.featuredBody}>
              <Text style={styles.metaText}>
                {featured.category} • {featured.date}
              </Text>
              <Text style={styles.featuredTitle}>{featured.title}</Text>
              <Text style={styles.excerpt} numberOfLines={3}>
                {featured.excerpt}
              </Text>
              <View style={styles.readLink}>
                <Text style={styles.readLinkText}>LEER ARTÍCULO</Text>
                <MaterialIcons name="arrow-forward" size={15} color={Palette.brown} />
              </View>
            </View>
          </View>
        ) : null}

        {rest.map((post) => (
          <View key={post.id} style={styles.articleCard}>
            <Image source={{ uri: post.image }} style={styles.articleImage} resizeMode="cover" />
            <Text style={styles.metaText}>
              {post.category} • {post.date}
            </Text>
            <Text style={styles.articleTitle}>{post.title}</Text>
            <Text style={styles.excerptSmall} numberOfLines={2}>
              {post.excerpt}
            </Text>
            <Text style={styles.readLinkText}>LEER ARTÍCULO</Text>
          </View>
        ))}

        <View style={styles.shortList}>
          <Text style={styles.shortListTitle}>Publicaciones Breves</Text>
          {shortPosts.map((post, index) => (
            <View
              key={post.id}
              style={[styles.shortItem, index === shortPosts.length - 1 && { borderBottomWidth: 0 }]}>
              <Text style={styles.shortDate}>{post.date}</Text>
              <Text style={styles.shortTitle}>{post.title}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Palette.background },
  content: { paddingHorizontal: Spacing.marginMobile, paddingBottom: Spacing.lg },
  headerSection: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(191,202,186,0.3)',
    marginBottom: Spacing.md,
  },
  title: { ...Type.headlineLgMobile, color: Palette.onSurface, marginBottom: 6 },
  subtitle: { ...Type.bodyMd, color: Palette.onSurfaceVariant },
  featuredCard: {
    backgroundColor: Palette.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: 'rgba(191,202,186,0.3)',
    marginBottom: Spacing.md,
  },
  featuredImage: { width: '100%', aspectRatio: 4 / 3, backgroundColor: Palette.surfaceContainerHigh },
  featuredBody: { padding: Spacing.md },
  metaText: { ...Type.labelCaps, color: Palette.tertiary, marginBottom: 8 },
  featuredTitle: { ...Type.headlineMd, fontSize: 20, color: Palette.slate, marginBottom: 8 },
  excerpt: { ...Type.bodyMd, color: Palette.onSurfaceVariant, marginBottom: 12 },
  excerptSmall: { fontFamily: Type.bodyMd.fontFamily, fontSize: 14, lineHeight: 20, color: Palette.onSurfaceVariant, marginBottom: 10 },
  readLink: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start' },
  readLinkText: { ...Type.labelCaps, color: Palette.brown, borderBottomWidth: 1, borderBottomColor: 'rgba(141,110,99,0.3)', paddingBottom: 3 },
  articleCard: {
    backgroundColor: Palette.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: 'rgba(191,202,186,0.3)',
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  articleImage: { width: '100%', aspectRatio: 4 / 3, backgroundColor: Palette.surfaceContainerHigh, marginBottom: Spacing.md, borderRadius: 4 },
  articleTitle: { ...Type.headlineMd, fontSize: 20, lineHeight: 26, color: Palette.slate, marginBottom: 8 },
  shortList: {
    backgroundColor: Palette.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: 'rgba(191,202,186,0.3)',
    padding: Spacing.md,
  },
  shortListTitle: {
    ...Type.labelCaps,
    color: Palette.onSurface,
    marginBottom: Spacing.sm,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(191,202,186,0.3)',
  },
  shortItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Palette.hairline },
  shortDate: { ...Type.caption, color: Palette.tertiary, marginBottom: 4 },
  shortTitle: { ...Type.bodyMd, color: Palette.slate },
});
