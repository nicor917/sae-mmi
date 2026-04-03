import { writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const raw303 = `
ADJAOUD Rayane 13,75
HUANG Patrick 11,75
NIEWIDZIALA-BECKER Zoran 11,75
LOUBARESSE Victor 13
LUFUNDU Océane 9,75
BOREL Maïlys 9,25
MONNERAT Maxime 10,5
DA COSTA Timéo 17
GADAGNI Soumiyya 17,25
JANVIER Charly 17
TREFFAULT Axel 17
MORANCY Manon 5,25
ONESTAS Radji 5,25
MAUDET Dylan 5,25
MOYEUX Dorian 5,25
Enes GÜNDEM 15,25
Erwan PICARD-ALVAREZ 15,5
Lucas ROBERT 15,25
Enzo ABDI 17,75
CORPET Kilian 13,25
THEVIN Alexis 13
LACHAB Imène 14,25
GERANCE Lény 14,75
PARADIS Jérémy 10,25
GIROUX Benjamin 10,25
SAIDJ Sofiane 14
YO KING CHUEN Darel 10,25
REDOT Naël 10,25
LAUDET Mathieu 15
JOUAN Gregoire 14,75
GOSMAT Adam 14,5
FARRUGGIA Maxime 14,5
DERENNES Maxime 17,75
KERGASTEL Témi CAN
TOCQUEVILLE Joachim 12,5
CHISIU Sébastien 16,25
DRAME Ibrahim 13
CHOUDJAY Dylan 11,5
SAVOURIN Thomas 11,75
GUIDDIR Naïm 11,25
CHUPIN Nathan 11
Maxence COSTE 16,25
Samuel RABARIJAONA 15,75
Clément GUESNON 5
Corentin DELEN 15,75
SAMOURA Diaba 15,75
ADMI Séfora 11
GILET Amel 15,5
LEBRETON Laura 14
LUYEYE POLYDOR Nelly 10,5
BOULLARD Raphaël 14,5
KADI Wassim 11,5
SIMON-JEAN Leana 11,5
MARTON Eliot 11,5
FLEURY Noa 14
ANDOUARD Liam 13,25
BOUQUET Ethan 14,25
JEULAND Enzo 13,25
TRELLE Florian 13,25
`.trim();

const raw501 = `
BEN BOUBAKER Sheinez 10,05
BAL Zeinabou 13,05
HOUNSOU Markhus 12,3
MHOUMADI Makine 10,8
BUHOT Yanis 12
CHAPUT Théo 12,375
HAMON Alexandre 13,125
VANDELET Marin 15
CHTIOUI Ibtissem 13,45
GONCALVES Hugo Vitor 11,7
PEREIRA Ruben 11,7
MAHJOUB Assia 10,7
KONATE Hamed 10,65
KECKET-BAKER Trystan 10,4
MANSOIBOU Warrick 10,4
CHEURFA Liam 15,05
BRUSA Joris 11,3
CARPENTIER Timothé 13,05
MONLAY Tom
ZAIEM Sarah 12,75
BROUILLARD Thilya 11,75
BUISSET Nicolas 15,25
HENRIQUES MATEUS Léonardo
THIABAS HOULAI Keyla 10,95
EDDABACHI Younes 10,45
KOUASSI Emmanuel 11,7
PEREZ SANCHEZ John 12,2
THEVAKUMAR Aathavan 15,55
VIGNESWARAN Abi 11,8
SALAOUDINE Saffana 13,8
BAER Oscar 12,55
LAWSON Killian 13,275
VEOPRASEUTH Nolan 10,9
ZENATI Mehdi 12,65
PREVOST Adrien 14,15
VASANTHAN Luxchan 11,55
KRISHNAKUMAR Abeeschan 12,8
ANTUNES Enzo 10,8
RANNOU Nicolas 10,3
BALDINETTI Mattéo 15,95
DINH Ken 18,7
ROURE Vincent 15,45
SEGHIRI Marwan 13,45
CAMELIN Yannis 14,05
RAKOTOMAVO Mathias 13,8
SOM Yohan 15,175
LOPERE Alexandre 13,55
`.trim();

function parseNote(line) {
  const m = line.match(/^(.+?)\s+([\d]+[,.][\d]+)\s*$/);
  if (!m) return { name: line.trim(), note: null };
  const note = parseFloat(m[2].replace(',', '.'));
  return { name: m[1].trim(), note };
}

function toSaeEntry(prefix, idNum, promo, annee, semestre, ue, domaine, name, note) {
  const n = note == null || Number.isNaN(note) ? 0 : Math.round(note * 100) / 100;
  const id = `${prefix}-${idNum}`;
  const titre = `${promo} — ${name}`;
  const taux = n === 0 ? 0 : n >= 10 ? 100 : 0;
  const seed = id.replace(/[^a-z0-9]/gi, '');
  return {
    id,
    titre,
    annee,
    semestre,
    domaine,
    competences: 'Développement web (interface et serveur)',
    ue,
    auteurs: [name],
    dateDebut: promo === 'SAE 303' ? '2024-09-02' : '2025-01-06',
    dateFin: promo === 'SAE 303' ? '2025-01-17' : '2025-04-30',
    noteObtenue: n,
    tauxReussite: taux,
    imagesIllustration: [
      `https://picsum.photos/seed/${seed}a/800/600`,
      `https://picsum.photos/seed/${seed}b/800/450`,
    ],
    lienSite: 'https://www.iut.univ-paris-est.fr/',
    lienProductions: 'https://github.com/',
  };
}

function build(lines, prefix, promo, annee, semestre, ue, domaine) {
  const out = [];
  let i = 0;
  for (const line of lines.split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('Nom ')) continue;
    const { name, note } = parseNote(t);
    i += 1;
    out.push(toSaeEntry(prefix, i, promo, annee, semestre, ue, domaine, name, note));
  }
  return out;
}

const list303 = build(raw303, 'sae303', 'SAE 303', 'MMI2', 'S3', 'R6.03', 'Web');
const list501 = build(raw501, 'sae501', 'SAE 501', 'MMI3', 'S5', 'R6.05', 'Développement');

const all = [...list303, ...list501];
const outPath = join(__dirname, '..', 'src', 'main', 'resources', 'sae-seed.json');
writeFileSync(outPath, JSON.stringify(all, null, 2), 'utf8');
console.log('Écrit', outPath, '—', all.length, 'entrées');
