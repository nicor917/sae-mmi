import { StyleSheet } from 'react-native';

import { MonoText } from './StyledText';
import { View } from './Themed';

export default function EditScreenInfo({ path }: { path: string }) {
  return (
    <View style={styles.container}>
      <View style={styles.codeHighlightContainer} darkColor="rgba(255,255,255,0.05)" lightColor="rgba(0,0,0,0.05)">
        <MonoText>{path}</MonoText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 50,
  },
  codeHighlightContainer: {
    borderRadius: 3,
    paddingHorizontal: 4,
    marginVertical: 7,
  },
});
