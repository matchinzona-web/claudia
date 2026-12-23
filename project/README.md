# Claudia Pauzano — Creative Portfolio

Restyling del progetto React + TypeScript + Vite esistente. Un sito statico, senza backend.
Palette blu cobalto, blu notte, crema e azzurro, ispirata alla foto consegnata di Claudia.

## Avvio in locale (Windows / macOS)
Aprire il terminale nella cartella che contiene package.json.
```bash
npm ci
npm run dev
```
Aprire l'indirizzo mostrato da Vite (di solito http://localhost:5173).

## Modifiche rapide

| Cosa | Dove |
| --- | --- |
| Tutti i colori dell'interfaccia e font | src/styles/theme.css |
| Video, foto di copertina, ritaglio desktop/mobile | src/config/site.ts |
| Contatti e social | src/config/site.ts |
| Video del portfolio e copertine | src/data/portfolio.ts -> videoProjects |
| Fotografie | src/data/portfolio.ts -> photoProjects |
| Testi servizi | src/data/services.ts |
| Collaborazioni e recensioni | src/data/testimonials.ts |
| Immagine della presentazione | src/config/site.ts -> about.photo |

### Video principale
1. Mettere il file MP4 in public/videos/hero.mp4 (formato MP4 H.264 consigliato).
2. In src/config/site.ts impostare hero.video: '/videos/hero.mp4'.
3. La fotografia hero.poster rimane la copertina e il fallback. Il video parte senza audio, in loop, con controllo pausa e rispetto della preferenza per movimento ridotto.
4. Regolare hero.position e hero.mobilePosition se il taglio non è quello desiderato. Il video non viene deformato, ma può essere ritagliato per riempire la schermata.

### Reel
In src/data/portfolio.ts modificare una voce in videoProjects:
```ts
{
  id: 'progetto-01',
  title: 'Nome del progetto',
  category: 'Food & Drink',
  cover: { src: '/images/progetto-01.webp', alt: 'Descrizione della copertina' },
  reelUrl: 'https://www.instagram.com/reel/CODICE_REEL/',
  demo: false
}
```
Inserire la copertina nella cartella public/images. È possibile copiare il link Instagram di condivisione completo; il componente rimuove i parametri e costruisce l'URL embed. Non sono necessarie API key; il Reel deve essere pubblico e consentire l'incorporamento. Instagram viene caricato solo dopo la scelta esplicita del visitatore; il collegamento esterno resta disponibile anche se l'embed non funziona.
Il campo facoltativo localVideo consente anche video MP4 locali.

I quattro link iniziali sono esempi di test di Instagram, non lavori di Claudia e non coincidono necessariamente con le copertine stock. Sostituirli tutti.

### Foto
Mettere la foto in public/images e aggiungere o modificare la voce in photoProjects:
```ts
{ id: 'foto-01', title: 'Nome dello scatto', src: '/images/foto-01.webp', alt: 'Descrizione', demo: false }
```
Si possono aggiungere tutte le voci desiderate. Le foto si aprono in un visualizzatore con navigazione.

### Prima di pubblicare
- Sostituire tutte le anteprime demo con lavori reali autorizzati e impostare site.demo = false. Le voci marcate demo non saranno più mostrate.
- Compilare recapiti, Instagram e dominio reale in site.ts.
- Inserire loghi e testimonianze autentici se disponibili, poi abilitare la sezione in testimonials.ts. Non pubblicare i segnaposto.
- Completare le informative privacy/cookie e i relativi link, valutando Instagram come servizio di terze parti.
- Aggiornare index.html con URL canonico e immagine Open Graph assoluta, sitemap e robots.txt per il dominio effettivo. La bozza è intenzionalmente noindex e robots.txt blocca i crawler. Rimuovere il blocco solo dopo il completamento dei contenuti.
- Il colore dell'interfaccia è centralizzato in theme.css; per coerenza aggiornare inoltre il colore statico dell'icona public/favicon.svg e meta theme-color in index.html quando si cambia il brand.
- Controllare sul telefono anche il nuovo video reale e i Reel effettivi.

## Verifiche
```bash
npm run typecheck
npm run lint
npm run build
```
Deploy Vercel: framework Vite, build npm run build, output dist.

## Immagini
Foto principale: fornita dall'utente.
Le altre foto sono dimostrative, scaricate dagli URL Pexels già inclusi nel progetto originale. Il numero nel nome del file identifica la foto su Pexels (https://www.pexels.com/photo/NUMERO/). Non sono progetti di Claudia: sostituirle prima del deploy pubblico.
