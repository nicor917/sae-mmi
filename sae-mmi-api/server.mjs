import cors from 'cors';
import express from 'express';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8080;
const seedPath = join(__dirname, 'src', 'main', 'resources', 'sae-seed.json');

const raw = readFileSync(seedPath, 'utf8');
let saes = JSON.parse(raw);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    statut: 'ok',
    service: 'sae-mmi-api',
    listeSae: '/api/sae',
  });
});

app.get('/api', (_req, res) => {
  res.json({
    statut: 'ok',
    pointsAcces: {
      liste: 'GET /api/sae',
      detail: 'GET /api/sae/{id}',
      creation: 'POST /api/sae',
    },
  });
});

app.get('/api/sae', (_req, res) => {
  res.json(saes);
});

app.get('/api/sae/:id', (req, res) => {
  const s = saes.find((x) => x.id === req.params.id);
  if (!s) return res.status(404).end();
  res.json(s);
});

app.post('/api/sae', (req, res) => {
  const body = req.body;
  const id = `new-${randomUUID().replace(/-/g, '').slice(0, 12)}`;
  const created = {
    id,
    titre: body.titre,
    annee: body.annee,
    semestre: body.semestre,
    domaine: body.domaine,
    competences: body.competences,
    ue: body.ue,
    auteurs: body.auteurs,
    dateDebut: body.dateDebut,
    dateFin: body.dateFin,
    noteObtenue: body.noteObtenue,
    tauxReussite: body.tauxReussite,
    imagesIllustration: body.imagesIllustration,
    lienSite: body.lienSite,
    lienProductions: body.lienProductions,
  };
  saes = [created, ...saes];
  res.status(201).json(created);
});

app.listen(PORT, () => {
  console.log(`SAé API (Express) → http://localhost:${PORT}/api/sae (${saes.length} entrées)`);
});
