import { Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import type { Sae } from '@/types/sae';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View as RNView } from 'react-native';

type Props = { sae: Sae; index: number; isLast?: boolean };

export function SaeCard({ sae, index, isLast }: Props) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const stripe = index % 2 === 1;

  return (
    <Link href={`/sae/${sae.id}`} asChild>
      <Pressable
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: stripe ? c.tableRowStripe : 'transparent',
            borderBottomColor: c.tableBorder,
            borderBottomWidth: isLast ? 0 : StyleSheet.hairlineWidth,
            borderLeftColor: c.tableAccent,
          },
          pressed && styles.pressed,
        ]}>
        <Text style={[styles.title, { color: c.text }]} numberOfLines={2}>
          {sae.titre}
        </Text>
        <RNView style={styles.row2}>
          <Text
            style={[styles.meta, { color: c.muted }]}
            numberOfLines={1}>
            {sae.annee} · {sae.domaine} · {sae.semestre}
          </Text>
          <RNView style={styles.metrics}>
            <RNView style={styles.metric}>
              <Text style={[styles.num, { color: c.text }]}>{sae.noteObtenue}</Text>
              <Text style={[styles.numSuffix, { color: c.muted }]}>/20</Text>
            </RNView>
            <RNView style={styles.metric}>
              <Text style={[styles.num, { color: c.text }]}>{sae.tauxReussite}</Text>
              <Text style={[styles.numSuffix, { color: c.muted }]}>%</Text>
            </RNView>
          </RNView>
        </RNView>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderLeftWidth: 3,
  },
  pressed: { opacity: 0.88 },
  title: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: -0.2,
    lineHeight: 19,
  },
  row2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 10,
  },
  meta: {
    flex: 1,
    minWidth: 0,
    fontSize: 11,
    lineHeight: 14,
  },
  metrics: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexShrink: 0,
    gap: 14,
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  num: { fontSize: 15, fontWeight: '700' },
  numSuffix: { fontSize: 11, marginLeft: 1 },
});
