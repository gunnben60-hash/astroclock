# Astronomische Berechnungen zu Erde, Sonne und Mond

## Web-Version

Die Web-Version verwendet eine stereografische Projektion der Himmelskoordinaten.
Ekliptik, Sonnenwendkreise, Horizont, Dämmerungslinien und temporale Stunden
werden mit derselben Projektion dargestellt. Der äußere Sonnenwendkreis bleibt
innerhalb der Stundenskala.

Mit `npm install` die Abhängigkeiten installieren, mit `npm run dev` die
Entwicklungsansicht starten oder mit `npm run build` die fertige Version in
`dist` erstellen. Die Tests laufen mit `npm test`.

## Astronomische Uhr

Datei:

    astroclock.py

- zentrale Anwendung in PyQt5 inspiriert durch die Prager Rathausuhr
- hier werden alle Informationen zusammengeführt

Eine ausführbare Datei liegt hier:

    I:\Produkte\Develop\!Peter\Astroclock

Diese wurde mit Pyinstaller gebaut:

    >pyinstaller .\astroclock.py --icon=astroclock.ico --onefile --windowed


Beim erstmaligen Ausführen wird das Konfig-File 

    astroclock.location

angelegt. Hier können der Standort und die lokale Zeitzone eingestellt werden.


## Sternzeit

Datei:

    sternzeit.py

- Berechnung der Sternzeit für einen gegebenen Zeitpunkt und Längengrad
- Vergleich mit Ephem liefert:
    - Standardabweichung: 0.017 s
    - Maximale Abweichung: 0.05 s

## Mondkalender

Datei:

    mondkalender.py

- Berechnung der Daten des aktuellen Mondmonats für einen Zeitpunkt oder Erstellen eines Mondkalenders für ein Jahr

## Aktuelle Berechnungen zu Erde, Sonne und Mond

Datei: 

    sonneundmond.py

- verwendet `mondkalender.py`
- zeigt die aktuelle Sternzeit, die wahre Sonnenzeit und Daten zu Mondmonat und Auf- und Untergangszeiten von Sonne und Mond an
