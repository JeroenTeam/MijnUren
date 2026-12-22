# Mijn uren

Urenregistratie met verlof, overuren, kalender en rapporten. Live: https://jeroenteam.github.io/MijnUren/

De uren zelf staan niet in deze repository. Ze staan in Firebase en zijn alleen zichtbaar na inloggen.

## Beveiliging

- Zet nooit wachtwoorden, private keys of geheime API-sleutels in deze repository. Bewaar ze in een `.env`-bestand (staat in `.gitignore`) of, bij GitHub Actions, onder **Settings > Secrets and variables**.
- `package.json` is een lijst van de gebruikte bibliotheken, zodat Dependabot kan waarschuwen bij een bekend lek. Bijwerken moet ook in de app zelf gebeuren, niet alleen in dat bestand.
- De `apiKey` van Firebase is een openbaar projectkenmerk en geen geheim. Wie bij de gegevens mag, bepalen de regels van de database.
