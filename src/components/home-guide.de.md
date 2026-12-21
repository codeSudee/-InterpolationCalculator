## So benutzt du diesen Rechner

1. Wähle den Tab, der zu deiner Tabelle passt. Für die meisten Ablesungen ist „Linear“ richtig. Die anderen Fälle stehen im nächsten Abschnitt.
2. Suche die beiden Zeilen, zwischen denen dein gesuchter Wert liegt. Trage die erste Zeile in x₁ und y₁ ein und die zweite in x₂ und y₂.
3. Gib deinen Ziel-x-Wert in „x (Zielwert)“ ein. Ergebnis und Rechenweg aktualisieren sich beim Tippen, einen Button zum Drücken gibt es also nicht.
4. Achte auf das Etikett neben dem Ergebnis. „Interpoliert“ heißt, dass dein Zielwert zwischen den beiden Zeilen liegt. „Extrapoliert“ heißt, dass er außerhalb liegt, und dann solltest du der Zahl weniger trauen.

Ein Beispiel zum Ausprobieren: Eine Pumpenkennlinie nennt eine Förderhöhe von 42,0 m bei einem Volumenstrom von 15 L/s und 36,5 m bei 20 L/s, und du brauchst die Förderhöhe bei 18 L/s. Gib x₁ = 15, y₁ = 42, x₂ = 20, y₂ = 36.5 und als Zielwert 18 ein. Dezimalzahlen tippst du im Rechner mit Punkt. Die Steigung beträgt (36,5 − 42,0) / (20 − 15) = −1,1 m pro L/s, und 3 L/s hinter der ersten Zeile ergibt das 42,0 − 3,3 = 38,7 m. Die Steigung ist negativ, weil die Förderhöhe sinkt, wenn der Volumenstrom steigt. Die Formel berücksichtigt das von selbst, solange jedes y bei seinem eigenen x bleibt.

## Welcher Tab passt zu deiner Tabelle

Sieh dir an, wie sich die Zahlen von einer Zeile zur nächsten verändern, und such dann die passende Zeile in dieser Übersicht.

| So sieht deine Tabelle aus | Was du verwendest | Typischer Fall |
| --- | --- | --- |
| Eine Eingangsgröße, y ändert sich in ähnlichen Schritten | Tab „Linear“ | Dichte von Flüssigkeiten, Pumpenkennlinien, Kalibrierblätter |
| Eine Eingangsgröße, x läuft 1, 10, 100, 1000 | Tab „Logarithmisch“ | Frequenzgang, Schallintensität |
| Eine Eingangsgröße, y vervielfacht sich, während x gleichmäßig steigt | Tab „Linear“ mit ln(y), danach zurückrechnen | Dampfdruck, Zinseszins |
| Zwei Eingangsgrößen, mit Zeilen und Spalten | Tab „Doppelt (bilinear)“ | Überhitzter Dampf, Tabellen für Luftkanäle und Wind |
| Du kennst y und suchst x | Tab „Linear“ mit vertauschtem x und y | Peiltiefe aus dem Volumen, der Zinssatz, bei dem der Kapitalwert null wird |

Die dritte Zeile bringt viele aus dem Tritt. Du erkennst diesen Fall, indem du Differenzen mit Verhältnissen vergleichst. Der Sättigungsdampfdruck von Wasser beträgt 2,34 kPa bei 20 °C, 4,25 kPa bei 30 °C und 7,38 kPa bei 40 °C. Die Schritte sind 1,91 und 3,14, also weit auseinander. Die Verhältnisse sind 1,82 und 1,74, also nah beieinander. Wenn die Verhältnisse das gleichmäßigere Paar sind, verhält sich y wie eine Exponentialfunktion, und eine Gerade durch ln(y) folgt ihr besser als eine Gerade durch y.

## Wie weit kann das Ergebnis danebenliegen?

Der Interpolationsfehler hängt vor allem davon ab, wie weit deine beiden Zeilen auseinanderliegen. Um das in Zahlen zu fassen, habe ich den Sättigungsdampfdruck von Wasser bei 25 °C aus vier Zeilenpaaren geschätzt, jedes breiter als das vorige. Der wahre Wert nach der [IAPWS-IF97-Gleichung](https://www.iapws.org/relguide/IF97-Rev.html) beträgt 3,170 kPa.

| Verwendete Zeilen | Gerade | Fehler | Gerade durch ln(y) | Fehler |
| --- | --- | --- | --- | --- |
| 20 °C und 30 °C | 3,293 kPa | +3,9 % | 3,152 kPa | −0,6 % |
| 15 °C und 35 °C | 3,667 kPa | +15,7 % | 3,099 kPa | −2,2 % |
| 10 °C und 40 °C | 4,306 kPa | +35,9 % | 3,012 kPa | −5,0 % |
| 5 °C und 45 °C | 5,233 kPa | +65,1 % | 2,893 kPa | −8,7 % |

Verdoppelst du den Abstand von 10 auf 20 Grad, wird der Fehler der Geraden viermal so groß. Wenn du vorher logarithmierst, sinkt der Fehler in jeder Zeile um den Faktor sechs oder mehr. Einen zu großen Abstand rettet aber auch das nicht: Eine einfache Gerade zwischen 20 °C und 30 °C schlägt die logarithmische Variante zwischen 5 °C und 45 °C. Nimm die nächstgelegenen Zeilen, die deine Tabelle hat, und denk erst danach über die Methode nach.

Um das erste logarithmische Ergebnis nachzurechnen, gib im Tab „Linear“ x₁ = 20, y₁ = 0.8498 (das ist ln 2,3392), x₂ = 30, y₂ = 1.4461 (ln 4,2467) und x = 25 ein. Du erhältst 1.14795, und e hoch diesen Wert ergibt 3,152. Die Anleitung zum [Fehler der linearen Interpolation](/linear-interpolation-error/) (auf Englisch) zeigt, wie du den Fehler eingrenzt, wenn du den wahren Wert nicht kennst.

## Prüf das Ergebnis, bevor du es verwendest

Diese Kontrollen dauern weniger als eine Minute und finden die meisten Tippfehler.

- Liegt es zwischen den beiden y-Werten? Ein interpoliertes Ergebnis tut das immer. Liegt deins außerhalb, hast du dich bei einem Eintrag vertippt, oder dein Zielwert liegt nicht zwischen den beiden Zeilen.
- Liegt es beim richtigen Anteil der Strecke? Im Pumpenbeispiel liegt 18 bei 60 % des Weges von 15 nach 20, also sollte das Ergebnis bei 60 % des Weges von 42,0 hinunter auf 36,5 liegen, und 38,7 tut das. Vertauschst du versehentlich die beiden Förderhöhen, bekommst du 39,8. Das besteht die erste Kontrolle und fällt bei dieser durch.
- Passen die Einheiten? Beide x-Werte brauchen dieselbe Einheit, und beide y-Werte ebenso. Eine Tabelle, die mittendrin von kPa auf MPa wechselt, liefert dir ein sauberes, falsches Ergebnis.
- Hast du zu früh gerundet? Behalte alle Stellen der Steigung und runde erst ganz am Ende, einmal. Gib das Ergebnis mit nicht mehr signifikanten Stellen an, als die Tabelle hat, denn Interpolation kann keine Genauigkeit hinzufügen, die die Tabelle nie hatte.

## Wo dir Interpolation begegnet

In der Thermodynamik brauchst du sie für [Dampftafeln](/steam-table-interpolation-calculator/), weil keine gedruckte Tafel jede Temperatur und jeden Druck enthält. In der Statistik liefert sie dir [Median und Quartile klassierter Daten](/blog/linear-interpolation-median-quartiles/), wenn die ursprünglichen Werte fehlen und nur die Klassenhäufigkeiten übrig sind. In der Finanzmathematik schätzt man damit [den internen Zinsfuß aus zwei Kapitalwerten](/blog/irr-linear-interpolation-formula/), ganz ohne Tabellenkalkulation. Diese Anleitungen sind auf Englisch.

Wenn du Hunderte von Werten ablesen musst, ist es nicht die Aufgabe dieser Seite, sie einzeln einzutippen. Die Anleitungen zu [Interpolation in Excel](/interpolation-in-excel/) und [linearer Interpolation in Python](/linear-interpolation-python/) (auf Englisch) enthalten Formeln und Code, die du kopieren und auf eine ganze Spalte anwenden kannst.

## Was dieser Rechner nicht kann

Er arbeitet mit jeweils zwei bekannten Punkten, im Tab „Doppelt (bilinear)“ mit vier. Eine glatte Kurve durch eine längere Liste von Punkten zeichnet er nicht. Dafür brauchst du einen Spline oder ein Polynom, und das lohnt sich, wenn die Form der Kurve zwischen den Punkten wichtig ist, etwa bei einer Kamerafahrt oder einem Linsenprofil.

Rauschen mittelt er auch nicht heraus. Wenn deine Messwerte um einen Trend streuen, trägt eine Gerade durch zwei von ihnen den Fehler beider Werte in sich. Leg mit einer Regression eine Gerade durch alle Messwerte und lies deinen Wert an dieser Geraden ab. Interpolation ist die bessere Wahl, wenn du den bekannten Punkten vertraust und nur die Lücke zwischen ihnen fehlt.

Der Tab „Doppelt (bilinear)“ erwartet ein rechteckiges Gitter mit zwei x-Werten, zwei y-Werten und einem Eintrag an jeder Ecke. Messwerte von verstreuten Orten, etwa Bodenproben über ein Feld verteilt, brauchen ein Verfahren für gestreute Daten.
