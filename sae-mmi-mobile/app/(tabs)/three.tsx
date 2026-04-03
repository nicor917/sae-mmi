import { Text, View } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { radius } from '@/constants/theme';
import { createSae } from '@/services/saeApi';
import type { SaeAnnee, SaeDomaine } from '@/types/sae';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';

const DOMAINES: SaeDomaine[] = [
  'Développement',
  'Création',
  'DI',
  '3D',
  'Web',
];

export default function AjouterSaeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const c = Colors[colorScheme];
  const tint = c.tint;
  const [submitting, setSubmitting] = useState(false);

  const [titre, setTitre] = useState('');
  const [annee, setAnnee] = useState<SaeAnnee>('MMI2');
  const [semestre, setSemestre] = useState('');
  const [domaine, setDomaine] = useState<SaeDomaine>('Web');
  const [competences, setCompetences] = useState('');
  const [ue, setUe] = useState('');
  const [auteurs, setAuteurs] = useState('');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [noteObtenue, setNoteObtenue] = useState('');
  const [tauxReussite, setTauxReussite] = useState('');
  const [imagesIllustration, setImagesIllustration] = useState('');
  const [lienSite, setLienSite] = useState('');
  const [lienProductions, setLienProductions] = useState('');

  async function onSubmit() {
    const note = parseFloat(noteObtenue.replace(',', '.'));
    const taux = parseFloat(tauxReussite.replace(',', '.'));
    if (!titre.trim()) {
      Alert.alert('Champ requis', 'Indiquez un titre pour la SAé.');
      return;
    }
    if (Number.isNaN(note) || note < 0 || note > 20) {
      Alert.alert('Note', 'La note doit être un nombre entre 0 et 20.');
      return;
    }
    if (Number.isNaN(taux) || taux < 0 || taux > 100) {
      Alert.alert('Taux', 'Le taux de réussite doit être entre 0 et 100.');
      return;
    }

    const urls = imagesIllustration
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const auteursList = auteurs
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    setSubmitting(true);
    try {
      const created = await createSae({
        titre: titre.trim(),
        annee,
        semestre: semestre.trim() || '—',
        domaine,
        competences: competences.trim() || '—',
        ue: ue.trim() || '—',
        auteurs: auteursList.length ? auteursList : ['Non renseigné'],
        dateDebut: dateDebut.trim() || '—',
        dateFin: dateFin.trim() || '—',
        noteObtenue: note,
        tauxReussite: taux,
        imagesIllustration: urls.length ? urls : [],
        lienSite: lienSite.trim() || 'https://example.com',
        lienProductions: lienProductions.trim() || 'https://example.com',
      });
      Alert.alert('Enregistré', 'La SAé a été ajoutée.', [
        { text: 'Voir', onPress: () => router.push(`/sae/${created.id}`) },
        { text: 'Fermer' },
      ]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Field label="Titre *" value={titre} onChangeText={setTitre} />
        <Text style={[styles.label, { color: c.muted }]}>Année *</Text>
        <View style={styles.row}>
          {(['MMI2', 'MMI3'] as const).map((a) => (
            <Pressable
              key={a}
              onPress={() => setAnnee(a)}
              style={[
                styles.chip,
                {
                  borderColor: c.border,
                  backgroundColor: annee === a ? tint : c.chipInactiveBg,
                },
                annee === a && styles.chipOn,
              ]}>
              <Text style={[styles.chipText, { color: annee === a ? '#fff' : c.text }]}>{a}</Text>
            </Pressable>
          ))}
        </View>

        <Field label="Semestre" value={semestre} onChangeText={setSemestre} placeholder="ex. S5" />
        <Text style={[styles.label, { color: c.muted }]}>Domaine *</Text>
        <View style={[styles.row, { flexWrap: 'wrap', gap: 8 }]}>
          {DOMAINES.map((d) => (
            <Pressable
              key={d}
              onPress={() => setDomaine(d)}
              style={[
                styles.chip,
                {
                  borderColor: c.border,
                  backgroundColor: domaine === d ? tint : c.chipInactiveBg,
                },
                domaine === d && styles.chipOn,
              ]}>
              <Text style={[styles.chipText, { color: domaine === d ? '#fff' : c.text }]}>{d}</Text>
            </Pressable>
          ))}
        </View>

        <Field
          label="Compétences"
          value={competences}
          onChangeText={setCompetences}
          multiline
        />
        <Field label="UE correspondante" value={ue} onChangeText={setUe} />
        <Field
          label="Auteurs (séparés par des virgules)"
          value={auteurs}
          onChangeText={setAuteurs}
        />
        <Field label="Date début (AAAA-MM-JJ)" value={dateDebut} onChangeText={setDateDebut} />
        <Field label="Date fin (AAAA-MM-JJ)" value={dateFin} onChangeText={setDateFin} />
        <Field label="Note obtenue /20 *" value={noteObtenue} onChangeText={setNoteObtenue} keyboardType="decimal-pad" />
        <Field
          label="Taux de réussite (%) *"
          value={tauxReussite}
          onChangeText={setTauxReussite}
          keyboardType="decimal-pad"
        />
        <Field
          label="Images (adresses web, une par ligne ou séparées par des virgules)"
          value={imagesIllustration}
          onChangeText={setImagesIllustration}
          multiline
        />
        <Field label="Lien site SAé" value={lienSite} onChangeText={setLienSite} autoCapitalize="none" />
        <Field
          label="Lien vers le dépôt des sources"
          value={lienProductions}
          onChangeText={setLienProductions}
          autoCapitalize="none"
        />

        <Pressable
          onPress={onSubmit}
          disabled={submitting}
          style={[
            styles.submit,
            { backgroundColor: tint },
            submitting && { opacity: 0.65 },
          ]}>
          <Text style={styles.submitText}>{submitting ? 'Envoi…' : 'Enregistrer la SAé'}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  keyboardType,
  autoCapitalize,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: 'decimal-pad';
  autoCapitalize?: 'none';
}) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  return (
    <>
      <Text style={[styles.label, { color: c.muted }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        multiline={multiline}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        placeholderTextColor={c.muted}
        style={[
          styles.input,
          {
            borderColor: c.border,
            color: c.text,
            backgroundColor: c.surface,
          },
          multiline && styles.inputMulti,
        ]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  label: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5, marginTop: 12, marginBottom: 6 },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  inputMulti: { minHeight: 80, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: 8, marginBottom: 4 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  chipOn: { borderColor: 'transparent' },
  chipText: { fontSize: 13, fontWeight: '600' },
  submit: {
    marginTop: 24,
    paddingVertical: 15,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 16, letterSpacing: 0.2 },
});
