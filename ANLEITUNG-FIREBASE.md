# Calce Studio: Team-Sync absichern – Schritte für Alexander

Die App meldet sich jetzt mit E-Mail + Passwort an (statt anonym).
Damit das live funktioniert, sind einmalig diese Schritte in der
Firebase-Konsole nötig (Projekt „artidecorative-71371“):

1. **E-Mail-Anmeldung aktivieren**
   Firebase-Konsole → Authentication → Anmeldemethode →
   „E-Mail-Adresse/Passwort“ aktivieren und speichern.

2. **Nutzer anlegen**
   Authentication → Nutzer → „Nutzer hinzufügen“:
   für dich und jeden Mitarbeiter E-Mail + Startpasswort eintragen.
   Jeder kann sein Passwort danach in der App über
   „Passwort vergessen?“ selbst zurücksetzen.

3. **Neue Regeln veröffentlichen**
   Firestore Database → Regeln → Inhalt durch den Text aus
   `firestore.rules` ersetzen (steht auch in der App unter
   Einstellungen → Firebase-Regeln) → „Veröffentlichen“.

4. **In der App verbinden**
   Einstellungen → Team verbinden: E-Mail, Passwort, Teamcode
   (derselbe wie bisher) und Name eintragen → „Verbinden“.
   Beim ersten Verbinden trägt sich jeder automatisch als
   Team-Mitglied ein. Bestehende Team-Daten bleiben erhalten.

Wichtig:
- Reihenfolge einhalten: erst Nutzer anlegen, dann Regeln
  veröffentlichen, dann in der App neu verbinden. Bis dahin
  funktioniert die App lokal wie bisher, nur der Sync pausiert.
- Wer den Teamcode kennt und ein Konto hat, kann dem Team
  beitreten – Code weiterhin nur an Vertraute weitergeben.
- Anonyme Anmeldung danach in der Konsole deaktivieren
  (Authentication → Anmeldemethode → Anonym → deaktivieren),
  sobald alle umgestellt sind.
