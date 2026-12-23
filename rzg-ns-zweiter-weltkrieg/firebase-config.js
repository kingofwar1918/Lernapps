/* =====================================================================
   Firebase-Konfiguration: Lernapp Verfolgung und Zweiter Weltkrieg
   ---------------------------------------------------------------------
   Diese Datei liegt neben index.html. Ohne Datenbank-URL läuft die App
   im lokalen Modus: Jedes iPad speichert nur für sich, die Lehrperson
   holt die Ergebnisse über «Für die Lehrperson» > «CSV dieses Geräts».

   Online-Modus (Live-Übersicht, Klassenziel):
   1. Firebase-Projekt anlegen, Realtime Database in europe-west1,
      im gesperrten Modus starten (nicht Testmodus).
   2. Regeln aus regeln.json einspielen und veröffentlichen.
   3. Unten bei «datenbank» die URL der Datenbank eintragen, z.B.
      https://mein-projekt-default-rtdb.europe-west1.firebasedatabase.app
   4. «lehrerPin» ändern. Die PIN schützt nur die Bedienoberfläche,
      nicht die Daten (siehe README.md).
   Es braucht keinen apiKey: Die App arbeitet ohne Anmeldung (Stufe 1).
   ===================================================================== */
window.FIREBASE_KONFIG = {
  datenbank: "",            // leer = nur lokal; sonst Datenbank-URL eintragen
  projekt: "ns2wk-lernapp",       // oberster Pfad, muss zu regeln.json passen
  lehrerPin: "2709",           // vor dem Einsatz ändern
  taktMs: 4000              // Abgleich alle 4 Sekunden
};
