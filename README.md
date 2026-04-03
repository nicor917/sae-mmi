# SAÉ MMI

Projet BUT MMI : application mobile (Expo / React Native) et API (Express ou Spring Boot) pour la gestion des SAé.

## Structure

- `sae-mmi-mobile` — application Expo (liste, galerie, ajout, détail)
- `sae-mmi-api` — API REST (`/api/sae`) et données de démonstration

## Démarrage rapide

### API Express (Node)

```bash
cd sae-mmi-api
npm install
npm start
```

Port par défaut : `8080`.

### API Spring Boot

```bash
cd sae-mmi-api
mvn spring-boot:run
```

### Application mobile

```bash
cd sae-mmi-mobile
npm install
npx expo start
```

Configurer l’URL de l’API dans `app.json` (`extra.apiUrl`) ou laisser le comportement par défaut (émulateur / localhost).
