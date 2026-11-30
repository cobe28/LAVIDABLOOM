# LA VIDA BLOOM – Next.js + Cal.com

## Start
```bash
npm install
cp .env.example .env.local   # Cal.com-Benutzername eintragen
npm run dev                  # http://localhost:3000
```

## Buchungssystem einrichten (Cal.com, ca. 15 Min.)
1. Kostenloses Konto auf cal.com erstellen, Benutzername z. B. `la-vida-bloom`.
2. Google/Outlook-Kalender verbinden (Settings → Calendars), damit keine Doppelbuchungen entstehen.
3. Pro Behandlung einen **Event-Typ** anlegen. Die URL-Slugs müssen zu `components/services.js` passen:
   `lymphdrainage`, `gesichtsbehandlung`, `hydrating-facial`, `wimpern-brauen` (Dauer je Behandlung setzen).
4. Availability (Öffnungszeiten) und Puffer zwischen Terminen festlegen.
5. E-Mail-Bestätigungen und Erinnerungen sind bei Cal.com bereits aktiv.

## Deployment
Repo auf GitHub pushen → Vercel/Netlify → Umgebungsvariablen aus `.env.example` setzen.

## Logo
`public/logo.svg` ablegen und in `components/Logo.jsx` `USE_IMAGE = true` setzen.

## Anpassen
- Leistungen: `components/services.js`
- Farben: CSS-Variablen oben in `app/globals.css`
