## Come usare questo calcolatore

1. Scegli la scheda adatta alla tua tabella. «Lineare» va bene per la maggior parte delle letture. La sezione successiva tratta gli altri casi.
2. Trova le due righe che stanno ai lati del valore che ti serve. Inserisci la prima riga in x₁ e y₁ e la seconda in x₂ e y₂.
3. Inserisci la tua x in «x (obiettivo)». Il risultato e i passaggi si aggiornano mentre scrivi, quindi non c'è nessun pulsante da premere.
4. Guarda l'etichetta accanto al risultato. «Interpolato» significa che il tuo obiettivo sta tra le due righe. «Estrapolato» significa che cade fuori, e allora conviene fidarsi meno del numero.

Eccone uno da provare. La curva di una pompa indica una prevalenza di 42,0 m con una portata di 15 L/s e di 36,5 m con 20 L/s, e ti serve la prevalenza a 18 L/s. Inserisci x₁ = 15, y₁ = 42, x₂ = 20, y₂ = 36.5 e un obiettivo di 18. Nel calcolatore i decimali si scrivono con il punto. La pendenza è (36,5 − 42,0) / (20 − 15) = −1,1 m per L/s, e 3 L/s oltre la prima riga danno 42,0 − 3,3 = 38,7 m. La pendenza è negativa perché la prevalenza cala quando la portata aumenta. La formula ne tiene conto da sola, purché ogni y resti abbinata alla sua x.

## Quale scheda va bene per la tua tabella

Osserva come cambiano i numeri da una riga all'altra, poi trova la riga corrispondente in questa tabella.

| Com'è la tua tabella | Cosa usare | Caso tipico |
| --- | --- | --- |
| Un solo ingresso, e y cambia a passi simili | Scheda «Lineare» | Densità dei liquidi, curve delle pompe, schede di taratura |
| Un solo ingresso, e x va 1, 10, 100, 1000 | Scheda «Logaritmica» | Risposta in frequenza, intensità sonora |
| Un solo ingresso, e y si moltiplica mentre x cresce in modo regolare | Scheda «Lineare» su ln(y), poi riconvertire | Tensione di vapore, interesse composto |
| Due ingressi, con righe e colonne | Scheda «Doppia (bilineare)» | Vapore surriscaldato, tabelle per condotte e vento |
| Conosci y e cerchi x | Scheda «Lineare» con x e y scambiate | Altezza sull'asta di livello dal volume, il tasso che azzera il VAN |

È la terza riga a trarre in inganno più spesso. Per riconoscerla, confronta le differenze con i rapporti. La pressione di saturazione dell'acqua è 2,34 kPa a 20 °C, 4,25 kPa a 30 °C e 7,38 kPa a 40 °C. Le differenze sono 1,91 e 3,14, molto distanti. I rapporti sono 1,82 e 1,74, vicini. Quando sono i rapporti la coppia più stabile, y si comporta come un'esponenziale, e una retta su ln(y) la segue meglio di una retta su y.

## Di quanto può sbagliare il risultato?

L'errore di interpolazione dipende soprattutto da quanto sono distanti le tue due righe. Per misurarlo, ho stimato la pressione di saturazione dell'acqua a 25 °C da quattro coppie di righe, ognuna più ampia della precedente. Il valore vero secondo l'[equazione IAPWS-IF97](https://www.iapws.org/relguide/IF97-Rev.html) è 3,170 kPa.

| Righe usate | Retta semplice | Errore | Retta su ln(y) | Errore |
| --- | --- | --- | --- | --- |
| 20 °C e 30 °C | 3,293 kPa | +3,9% | 3,152 kPa | −0,6% |
| 15 °C e 35 °C | 3,667 kPa | +15,7% | 3,099 kPa | −2,2% |
| 10 °C e 40 °C | 4,306 kPa | +35,9% | 3,012 kPa | −5,0% |
| 5 °C e 45 °C | 5,233 kPa | +65,1% | 2,893 kPa | −8,7% |

Raddoppiare la distanza da 10 a 20 gradi rende quattro volte più grande l'errore della retta semplice. Passare prima ai logaritmi riduce l'errore di sei volte o più su ogni riga. Però non salva una distanza troppo ampia: una semplice retta tra 20 °C e 30 °C batte la versione logaritmica tra 5 °C e 45 °C. Usa le righe più vicine che la tua tabella offre, e pensa al metodo solo dopo.

Per riprodurre il primo risultato logaritmico, inserisci nella scheda «Lineare» x₁ = 20, y₁ = 0.8498 (cioè ln 2,3392), x₂ = 30, y₂ = 1.4461 (ln 4,2467) e x = 25. Ottieni 1.14795, ed e elevato a quel numero dà 3,152. La guida all'[errore dell'interpolazione lineare](/linear-interpolation-error/) (in inglese) mostra come limitare l'errore quando non conosci il valore vero.

## Controlla il risultato prima di usarlo

Questi controlli richiedono meno di un minuto e scovano la maggior parte degli errori di battitura.

- Sta tra i due valori di y? Un risultato interpolato ci sta sempre. Se il tuo cade fuori, hai digitato male un dato oppure il tuo obiettivo non sta tra le due righe.
- Si trova alla giusta frazione del percorso? Nell'esempio della pompa, 18 si trova al 60% del percorso da 15 a 20, quindi il risultato dovrebbe trovarsi al 60% del percorso da 42,0 a 36,5, e 38,7 ci si trova. Se scambi per sbaglio le due prevalenze ottieni 39,8, che supera il primo controllo e non questo.
- Le unità coincidono? I due valori di x devono avere la stessa unità, e così i due valori di y. Una tabella che a metà passa da kPa a MPa ti darà un risultato pulito e sbagliato.
- Hai arrotondato troppo presto? Tieni tutte le cifre della pendenza e arrotonda una volta sola, alla fine. Non dare al risultato più cifre significative di quelle della tabella, perché l'interpolazione non può aggiungere una precisione che la tabella non ha mai avuto.

## Dove incontrerai l'interpolazione

In termodinamica la usi con le [tabelle del vapore](/steam-table-interpolation-calculator/), perché nessuna tabella stampata riporta ogni temperatura e ogni pressione. Nel corso di statistica ti dà la [mediana e i quartili di dati raggruppati](/blog/linear-interpolation-median-quartiles/), quando i valori originali non ci sono più e restano solo le frequenze delle classi. Nei corsi di finanza serve per [stimare il TIR da due VAN](/blog/irr-linear-interpolation-formula/) senza un foglio di calcolo. Queste guide sono in inglese.

Se hai centinaia di letture, inserirle una alla volta non è un lavoro per questa pagina. Le guide all'[interpolazione in Excel](/interpolation-in-excel/) e all'[interpolazione lineare in Python](/linear-interpolation-python/) (in inglese) contengono formule e codice da copiare e applicare a un'intera colonna.

## Cosa non fa questo calcolatore

Lavora con due punti noti alla volta, o quattro nella scheda «Doppia (bilineare)». Non traccia una curva liscia attraverso un elenco più lungo di punti. Per quello serve una spline o un polinomio, utili quando conta la forma della curva tra i punti, come nel percorso di una telecamera o nel profilo di una lente.

Non elimina nemmeno il rumore. Se le tue letture si disperdono attorno a un andamento, una retta che passa per due di esse si porta dietro l'errore di entrambe. Adatta una retta a tutte le letture con una regressione, poi leggi il tuo valore su quella retta. L'interpolazione è la scelta migliore quando ti fidi dei punti noti e manca solo il tratto tra loro.

La scheda «Doppia (bilineare)» si aspetta una griglia rettangolare, con due valori di x, due valori di y e un dato in ogni angolo. Le letture prese in posizioni sparse, come i campioni di terreno raccolti in un campo, richiedono un metodo pensato per dati sparsi.
