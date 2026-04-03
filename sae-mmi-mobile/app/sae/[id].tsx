import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { illustrationSource } from '@/constants/illustration';
import { radius, shadowCard } from '@/constants/theme';
import { fetchSaeById } from '@/services/saeApi';
import type { Sae } from '@/types/sae';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function SaeDetailScreen() {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [sae, setSae] = useState<Sae | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!id) {
      setSae(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const s = await fetchSaeById(String(id));
    setSae(s);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={c.tint} />
      </View>
    );
  }

  if (sae === null) {
    return (
      <View style={styles.centered}>
        <Text style={{ color: c.text }}>SAé introuvable.</Text>
        <Pressable
          onPress={() => router.back()}
          style={[styles.back, { borderColor: c.border, backgroundColor: c.surface }]}>
          <Text style={[styles.backText, { color: c.tint }]}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={[styles.hero, shadowCard, { backgroundColor: c.surface, borderColor: c.border }]}>
        <Text style={[styles.title, { color: c.text }]}>{sae.titre}</Text>
        <Text style={[styles.meta, { color: c.muted }]}>
          {sae.annee} · {sae.domaine} · {sae.semestre}
        </Text>
      </View>

      <Section title="Compétences" body={sae.competences} />
      <Section title="UE" body={sae.ue} />
      <Section title="Auteurs" body={sae.auteurs.join(', ')} />
      <Section title="Période" body={`${sae.dateDebut} → ${sae.dateFin}`} />
      <Section title="Note" body={`${sae.noteObtenue}/20`} />
      <Section title="Taux de réussite" body={`${sae.tauxReussite}%`} />

      <Text style={[styles.galleryTitle, { color: c.muted }]}>Galerie</Text>
      <View style={styles.gallery}>
        {(sae.imagesIllustration.length > 0 ? sae.imagesIllustration : ['']).map((uri, i) => (
          <Image
            key={`${sae.id}-img-${i}`}
            source={illustrationSource(uri)}
            style={[styles.thumb, { borderColor: c.border }]}
            resizeMode="cover"
          />
        ))}
      </View>

      <Pressable
        style={[styles.linkBtn, { backgroundColor: c.linkTintBg, borderColor: c.border }]}
        onPress={() => Linking.openURL(sae.lienSite)}>
        <Text style={[styles.linkText, { color: c.tint }]}>Ouvrir le site de la SAé</Text>
      </Pressable>
      <Pressable
        style={[styles.linkBtn, { backgroundColor: c.linkTintBg, borderColor: c.border }]}
        onPress={() => Linking.openURL(sae.lienProductions)}>
        <Text style={[styles.linkText, { color: c.tint }]}>Ouvrir le dépôt des sources</Text>
      </Pressable>
    </ScrollView>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  return (
    <View style={[styles.block, { borderBottomColor: c.border }]}>
      <Text style={[styles.sectionTitle, { color: c.muted }]}>{title}</Text>
      <Text style={[styles.body, { color: c.text }]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  scroll: { padding: 16, paddingBottom: 36 },
  hero: {
    padding: 18,
    borderRadius: radius.md,
    marginBottom: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
  title: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3, lineHeight: 28 },
  meta: { marginTop: 8, fontSize: 14 },
  block: {
    marginTop: 4,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  sectionTitle: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5, marginBottom: 6 },
  body: { fontSize: 15, lineHeight: 22 },
  galleryTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginTop: 16,
    marginBottom: 8,
  },
  gallery: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  thumb: {
    width: 160,
    height: 120,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(148,163,184,0.15)',
  },
  linkBtn: {
    marginTop: 10,
    paddingVertical: 13,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
  },
  linkText: { fontSize: 15, fontWeight: '600' },
  back: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
  },
  backText: { fontSize: 16, fontWeight: '600' },
});
