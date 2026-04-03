import { SaeCard } from '@/components/SaeCard';
import { Text, View } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { radius, spacing, typography } from '@/constants/theme';
import { fetchSaeList, isUsingMock } from '@/services/saeApi';
import type { ListFilters } from '@/services/saeApi';
import type { SaeAnnee, SaeDomaine } from '@/types/sae';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';

const DOMAINES: (SaeDomaine | 'tous')[] = [
  'tous',
  'Développement',
  'Création',
  'DI',
  '3D',
  'Web',
];

const ANNEES: (SaeAnnee | 'tous')[] = ['tous', 'MMI2', 'MMI3'];
const FAMILLES_SAE: ListFilters['familleSae'][] = ['tous', '303', '501'];
const TRIS: { key: ListFilters['triNote']; label: string }[] = [
  { key: 'aucun', label: 'Ordre par défaut' },
  { key: 'desc', label: 'Note décroissante' },
  { key: 'asc', label: 'Note croissante' },
];

export default function ListeSaeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const c = Colors[colorScheme];
  const tint = c.tint;
  const [filters, setFilters] = useState<ListFilters>({
    annee: 'tous',
    domaine: 'tous',
    familleSae: 'tous',
    triNote: 'aucun',
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState<Awaited<ReturnType<typeof fetchSaeList>>>([]);
  const [mockMode, setMockMode] = useState(false);

  const load = useCallback(async () => {
    const list = await fetchSaeList(filters);
    setData(list);
    setMockMode(isUsingMock());
  }, [filters]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      await load();
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  function applyAnnée(a: SaeAnnee | 'tous') {
    setFilters((prev) => {
      let familleSae = prev.familleSae;
      if (a === 'MMI2') familleSae = '303';
      else if (a === 'MMI3') familleSae = '501';
      else familleSae = 'tous';
      return { ...prev, annee: a, familleSae };
    });
  }

  function applyFamilleSae(ff: ListFilters['familleSae']) {
    setFilters((prev) => {
      let annee = prev.annee;
      if (ff === '303') annee = 'MMI2';
      else if (ff === '501') annee = 'MMI3';
      else annee = 'tous';
      return { ...prev, familleSae: ff, annee };
    });
  }

  function chip(
    label: string,
    active: boolean,
    onPress: () => void,
  ) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.chip,
          {
            borderColor: c.border,
            backgroundColor: active ? tint : c.chipInactiveBg,
          },
          active && styles.chipActive,
          pressed && { opacity: 0.88 },
        ]}>
        <Text style={[styles.chipText, { color: active ? '#fff' : c.text }]}>{label}</Text>
      </Pressable>
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator style={styles.loader} size="large" color={c.tint} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={c.tint} />
        }>
        {mockMode ? (
          <View
            style={[
              styles.mockBanner,
              {
                backgroundColor: c.bannerWarn,
                borderColor: c.bannerWarnBorder,
              },
            ]}>
            <Text style={[styles.mockBannerText, { color: c.text }]}>
              Mode hors-ligne : données de démonstration (API non joignable).
            </Text>
          </View>
        ) : null}

        <Text style={[typography.sectionLabel, { color: c.muted, marginTop: 6 }]}>Année</Text>
        <View style={styles.chipsRow}>
          {ANNEES.map((a) =>
            chip(a === 'tous' ? 'Toutes' : a, filters.annee === a, () => applyAnnée(a)),
          )}
        </View>

        <Text style={[typography.sectionLabel, { color: c.muted, marginTop: 14 }]}>Domaine</Text>
        <View style={[styles.chipsRow, { flexWrap: 'wrap' }]}>
          {DOMAINES.map((d) =>
            chip(d === 'tous' ? 'Tous' : d, filters.domaine === d, () =>
              setFilters((f) => ({ ...f, domaine: d })),
            ),
          )}
        </View>

        <Text style={[typography.sectionLabel, { color: c.muted, marginTop: 14 }]}>Classement par note</Text>
        <View style={styles.chipsRow}>
          {TRIS.map((t) =>
            chip(t.label, filters.triNote === t.key, () =>
              setFilters((f) => ({ ...f, triNote: t.key })),
            ),
          )}
        </View>

        <Text style={[typography.sectionLabel, { color: c.muted, marginTop: 14 }]}>Classement par SAE</Text>
        <View style={styles.chipsRow}>
          {FAMILLES_SAE.map((f) =>
            chip(f === 'tous' ? 'Toutes' : `SAE ${f}`, filters.familleSae === f, () =>
              applyFamilleSae(f),
            ),
          )}
        </View>

        <View
          style={[
            styles.tableWrap,
            {
              borderColor: c.tableBorder,
              backgroundColor: c.surface,
              marginTop: spacing.sm,
            },
          ]}>
          <View
            style={[
              styles.tableHead,
              {
                backgroundColor: c.tableHeaderBg,
                borderBottomColor: c.tableBorder,
              },
            ]}>
            <Text style={[styles.thTitle, { color: c.muted }]}>SAé</Text>
            <View style={styles.thRow2}>
              <Text style={[styles.thMeta, { color: c.muted }]}>Détails</Text>
              <View style={styles.thMetrics}>
                <Text style={[styles.thNum, { color: c.muted }]}>Note</Text>
                <Text style={[styles.thNum, { color: c.muted }]}>Réuss.</Text>
              </View>
            </View>
          </View>
          {data.length === 0 ? (
            <Text style={[styles.empty, { color: c.muted }]}>
              Aucune SAé ne correspond aux filtres.
            </Text>
          ) : (
            data.map((item, index) => (
              <SaeCard
                key={item.id}
                sae={item}
                index={index}
                isLast={index === data.length - 1}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  scroll: { flex: 1 },
  scrollContent: {
    paddingBottom: 40,
    flexGrow: 1,
  },
  mockBanner: {
    marginBottom: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
  },
  mockBannerText: { fontSize: 12, lineHeight: 17 },
  chipsRow: { flexDirection: 'row', gap: 8, marginVertical: 6, alignItems: 'center' },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  chipActive: {
    borderColor: 'transparent',
  },
  chipText: { fontSize: 13, fontWeight: '500' },
  tableWrap: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  tableHead: {
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 15,
    paddingRight: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  thTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  thRow2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 10,
  },
  thMeta: {
    flex: 1,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  thMetrics: {
    flexDirection: 'row',
    gap: 14,
    flexShrink: 0,
  },
  thNum: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    minWidth: 44,
    textAlign: 'right',
  },
  loader: { flex: 1, marginTop: 48 },
  empty: {
    textAlign: 'center',
    paddingVertical: 28,
    paddingHorizontal: 16,
    fontSize: 14,
  },
});
