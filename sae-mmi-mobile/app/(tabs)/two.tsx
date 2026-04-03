import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { illustrationSource } from '@/constants/illustration';
import { radius, shadowCard } from '@/constants/theme';
import { fetchSaeList } from '@/services/saeApi';
import type { Sae } from '@/types/sae';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
} from 'react-native';

type Tile = { uri: string; saeId: string; titre: string };

export default function GalerieScreen() {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const router = useRouter();
  const [sae, setSae] = useState<Sae[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const tiles = useMemo(() => {
    const out: Tile[] = [];
    for (const s of sae) {
      const imgs = s.imagesIllustration.length > 0 ? s.imagesIllustration : [''];
      for (const uri of imgs) {
        out.push({ uri, saeId: s.id, titre: s.titre });
      }
    }
    return out;
  }, [sae]);

  const load = useCallback(async () => {
    const list = await fetchSaeList({ triNote: 'aucun' });
    setSae(list);
  }, []);

  useEffect(() => {
    let cancelled = false;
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

  const width = Dimensions.get('window').width;
  const col = 2;
  const gap = 8;
  const tileSize = (width - 16 * 2 - gap) / col;

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" />
      ) : (
        <FlatList
          data={tiles}
          keyExtractor={(item, index) => `${item.saeId}-${index}`}
          numColumns={col}
          columnWrapperStyle={col > 1 ? styles.row : undefined}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={
            <Text style={styles.empty}>Aucune image pour le moment.</Text>
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push(`/sae/${item.saeId}`)}
              style={[
                styles.tile,
                shadowCard,
                {
                  width: tileSize,
                  height: tileSize,
                  backgroundColor: c.surface,
                  borderColor: c.border,
                },
              ]}>
              <Image
                source={illustrationSource(item.uri)}
                style={StyleSheet.absoluteFill}
                resizeMode="cover"
              />
              <View style={styles.caption}>
                <Text numberOfLines={2} style={styles.captionText}>
                  {item.titre}
                </Text>
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  row: { gap: 8, marginBottom: 8 },
  tile: {
    borderRadius: radius.md,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
  },
  caption: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 6,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  captionText: { color: '#fff', fontSize: 11 },
  loader: { marginTop: 32 },
  empty: { textAlign: 'center', marginTop: 24, opacity: 0.7 },
});
