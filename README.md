# Belváros

Felfedezős játék telefonra: egy ködös kis város, ahol a játékos a polgármester.

Egyetlen statikus weboldal, szerver és fiók nélkül. Az első megnyitás után internet nélkül is működik. Amit a játékos beír, csak a saját telefonján tárolódik.

## Bekapcsolás a GitHub Pagesen

**Settings › Pages**, Source: *Deploy from a branch*, Branch: `main`, mappa: `/ (root)`, majd **Save**. 1–2 perc múlva él.

## Telefonra

Nyisd meg az oldalt Safariban, majd **Megosztás › Főképernyőhöz adás**. Mindig az ikonról induljon: a Safari és a főképernyős app külön tárolja a haladást.

## Fájlok

| Fájl | Mire való |
| --- | --- |
| `index.html` | Maga a játék, minden kód és rajz egyben |
| `sw.js` | Internet nélküli működés |
| `manifest.webmanifest`, `ikon-*.png` | Név és ikon a főképernyőn |
| `*.woff2` | Baloo 2 és Nunito betűtípus (SIL Open Font License, lásd `LICENSE-betuk.txt`) |

## Frissítés

Az új `index.html` a következő megnyitáskor magától megérkezik. Betű vagy ikon cseréjekor írd át a verziót a `sw.js` elején.
