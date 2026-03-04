# Bossuyt Technieker — Planning

> Service & interventie-app voor techniekers professionele keukenapparatuur in horeca en grootkeukens..
> Doel: digitale werkbonnen, klant-/toestelbeheer, technieker en resource beheer, opvolging en PDF-export.

---

## 1. Overzicht Features

### 1.1 Klant & Toestel Selectie
- Zoeken en selecteren van klant uit een databank
- Na selectie: overzicht geïnstalleerde toestellen (merk, model, serienummer)
- Per toestel: gekoppelde documenten
  - Explosietekening
  - Bedradingsschema
  - Gebruikershandleiding
  - Servicehandleiding
- Documenten openen als tappable links (lokale server of Google Drive)

### 1.2 Interventie Rapport (Werkbon)
- Vrij tekstveld voor beschrijving uitgevoerd werk
- Foto's toevoegen via camera of bestanden op gsm
- Tijdregistratie: aankomsttijd, start werk, einde werk
- Statusbeheer: aangekomen / bezig / wacht op onderdelen / afgewerkt

### 1.3 Opvolgacties
- Opvolgacties koppelen aan een interventie
  - Bijv. "terugkomen voor vervangen onderdeel X"
  - Bijv. "onderhoud plannen over 3 maanden"
- Per actie: beschrijving, prioriteit, vervaldatum

### 1.4 Onderdelen & Artikelen
- Verbruikte onderdelen toevoegen aan werkbon (artikelcode, beschrijving, aantal)
- later te implementeren dat standaard enkel onderdelen van geselecteerd toestel kunnen toegevoegd worden. systeem geeft meldkng als onderdeel niet tot toestel behoord.
- Aparte lijst voor te bestellen onderdelen met indicator of eerst via offerte gewerkt dient te worden.

### 1.5 Digitale Handtekening & PDF Export
- Klant tekent op touchscreen (tablet/telefoon)
- Automatisch ingevulde PDF met:
  - Klantgegevens
  - Toestelinfo
  - Werkbeschrijving
  - Gebruikte onderdelen
  - Opvolgacties
  - Tijdstempel
  - Handtekening klant
- Optie om PDF per e-mail te versturen naar klant, deze email moet later steeds via admin paneel zodat eerst door een admin een check kan uitgevoerd worden.

---

## 2. Design Requirements

- **Mobile-first** UI (telefoon/tablet in het veld)
- **Hoog contrast**, grote touch targets (gebruik met handschoenen/vuile handen)
- **Offline** werking met sync-indicator
- **Taal**: Nederlands (België)
- Professionele, overzichtelijke look — niet overladen

---

## 3. Tech Stack

| Laag          | Technologie                          |
|---------------|--------------------------------------|
| Frontend      | React + TypeScript                   |
| Bundler       | Vite                                 |
| Styling       | Tailwind CSS v4                      |
| Routing       | React Router                         |
| State         | React Context / Zustand (TBD)        |
| PDF           | jsPDF of react-pdf (TBD)             |
| Handtekening  | react-signature-canvas               |
| Camera        | Native file input / MediaDevices API |
| Offline       | Service Worker + IndexedDB (TBD)     |
| Backend (TBD) | Node.js / Express of Supabase        |
| Database (TBD)| PostgreSQL of SQLite                 |
| Deployment    | Docker + nginx                       |
| Domein        | bossuyt-service.fixassistant.com     |

---

## 4. Mock Data

Realistische Belgische horeca-klantnamen en apparatuur:

### Klanten
| Naam                          | Adres                              |
|-------------------------------|------------------------------------|
| Brasserie 't Kelderke         | Grote Markt 15, 1000 Brussel       |
| Restaurant De Karmeliet       | Langestraat 19, 8000 Brugge        |
| Frituur 't Hoekje             | Stationsstraat 42, 9000 Gent       |
| Hotel Leopold                 | Wetstraat 35, 1040 Etterbeek       |
| Bakkerij Van Damme            | Kerkstraat 8, 2000 Antwerpen       |
| Slagerij Peeters              | Dorpstraat 12, 3000 Leuven         |

### Toestellen
| Merk        | Model                    | Type                    |
|-------------|--------------------------|-------------------------|
| Rational    | iCombi Pro 10-1/1        | Combisteamer            |
| Electrolux  | air-o-steam Touchline    | Combisteamer            |
| MKN         | FlexiCombi 10.1          | Combisteamer            |
| Rational    | iVario Pro 2-S           | Multifunctionele braisière |
| Electrolux  | ecoline 700 HP           | Gasfornuis              |
| Liebherr    | GKPv 6573 ProfiLine      | Professionele koeling   |

---

## 5. Schermstructuur (Navigatie)

```
/ .......................... Home / Dashboard
/klanten ................... Klantenlijst + zoeken
/klanten/:id ............... Klantdetail + toestellen
/klanten/:id/toestel/:tid .. Toesteldetail + documenten
/werkbon/nieuw ............. Nieuwe interventie starten
/werkbon/:id ............... Werkbon bewerken
/werkbon/:id/onderdelen .... Onderdelen toevoegen
/werkbon/:id/opvolging ..... Opvolgacties
/werkbon/:id/handtekening .. Handtekening + PDF
/instellingen .............. App-instellingen
```

---

## 6. Fasering

### Fase 1 — Basis (huidige sprint)
- [x] Project setup (React + Vite + Tailwind + TypeScript)
- [x] Docker-setup voor deployment
- [ ] Routing opzetten (React Router)
- [ ] Basisnavigatie en layout-componenten
- [ ] Klantenlijst met mock data
- [ ] Klantdetail met toestellen

### Fase 2 — Werkbon
- [ ] Werkbon aanmaken
- [ ] Tijdregistratie
- [ ] Status-updates
- [ ] Foto's toevoegen
- [ ] Vrij tekstveld

### Fase 3 — Onderdelen & Opvolging
- [ ] Onderdelen aan werkbon koppelen
- [ ] Te bestellen onderdelen
- [ ] Opvolgacties aanmaken

### Fase 4 — Handtekening & PDF
- [ ] Digitale handtekening
- [ ] PDF genereren
- [ ] PDF e-mailen

### Fase 5 — Offline & Sync
- [ ] Service Worker
- [ ] IndexedDB voor lokale opslag
- [ ] Sync-indicator

### Fase 6 — Backend & Productie
- [ ] API-backend opzetten
- [ ] Database migreren van mock naar echt
- [ ] Authenticatie
- [ ] Productie-deployment op bossuyt-service.fixassistant.com
