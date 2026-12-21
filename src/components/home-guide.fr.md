## Utiliser ce calculateur

1. Choisissez l'onglet qui correspond à votre table. « Linéaire » convient à la plupart des lectures. La section suivante traite les autres cas.
2. Repérez les deux lignes qui encadrent la valeur cherchée. Saisissez la première dans x₁ et y₁, la seconde dans x₂ et y₂.
3. Entrez votre x dans « x (cible) ». Le résultat et les étapes se mettent à jour pendant la saisie : il n'y a aucun bouton à presser.
4. Regardez l'étiquette à côté du résultat. « Interpolé » signifie que votre cible se trouve entre les deux lignes. « Extrapolé » signifie qu'elle tombe en dehors, et le chiffre mérite alors moins de confiance.

Un exemple à essayer : la courbe d'une pompe indique une hauteur manométrique de 42,0 m pour un débit de 15 L/s et de 36,5 m pour 20 L/s, et vous cherchez la hauteur à 18 L/s. Saisissez x₁ = 15, y₁ = 42, x₂ = 20, y₂ = 36.5 et une cible de 18. Dans le calculateur, les décimales se tapent avec un point. La pente vaut (36,5 − 42,0) / (20 − 15) = −1,1 m par L/s, et 3 L/s après la première ligne, on obtient 42,0 − 3,3 = 38,7 m. La pente est négative parce que la hauteur baisse quand le débit augmente. La formule en tient compte d'elle-même, à condition que chaque y reste avec son propre x.

## Quel onglet pour votre table

Observez comment les nombres évoluent d'une ligne à l'autre, puis trouvez la ligne correspondante dans ce tableau.

| À quoi ressemble votre table | Ce qu'il faut utiliser | Cas typique |
| --- | --- | --- |
| Une seule entrée, et y varie par pas semblables | Onglet « Linéaire » | Masse volumique d'un liquide, courbes de pompe, fiches d'étalonnage |
| Une seule entrée, et x suit 1, 10, 100, 1 000 | Onglet « Logarithmique » | Réponse en fréquence, intensité sonore |
| Une seule entrée, et y se multiplie quand x augmente régulièrement | Onglet « Linéaire » sur ln(y), puis reconversion | Pression de vapeur, intérêts composés |
| Deux entrées, avec lignes et colonnes | Onglet « Double (bilinéaire) » | Vapeur surchauffée, tables de gaines et de vent |
| Vous connaissez y et cherchez x | Onglet « Linéaire » en inversant x et y | Profondeur à la jauge d'après un volume, taux qui annule la VAN |

C'est la troisième ligne qui piège le plus. Pour la reconnaître, comparez les différences et les rapports. La pression de saturation de l'eau vaut 2,34 kPa à 20 °C, 4,25 kPa à 30 °C et 7,38 kPa à 40 °C. Les écarts sont de 1,91 et 3,14, très différents. Les rapports sont de 1,82 et 1,74, assez proches. Quand ce sont les rapports qui restent stables, y se comporte comme une exponentielle, et une droite tracée sur ln(y) la suivra mieux qu'une droite tracée sur y.

## Quelle erreur faut-il attendre ?

L'erreur d'interpolation dépend surtout de l'écart entre vos deux lignes. Pour le chiffrer, j'ai estimé la pression de saturation de l'eau à 25 °C à partir de quatre paires de lignes, chacune plus large que la précédente. La valeur exacte donnée par [l'équation IAPWS-IF97](https://www.iapws.org/relguide/IF97-Rev.html) est de 3,170 kPa.

| Lignes utilisées | Droite simple | Erreur | Droite sur ln(y) | Erreur |
| --- | --- | --- | --- | --- |
| 20 °C et 30 °C | 3,293 kPa | +3,9 % | 3,152 kPa | −0,6 % |
| 15 °C et 35 °C | 3,667 kPa | +15,7 % | 3,099 kPa | −2,2 % |
| 10 °C et 40 °C | 4,306 kPa | +35,9 % | 3,012 kPa | −5,0 % |
| 5 °C et 45 °C | 5,233 kPa | +65,1 % | 2,893 kPa | −8,7 % |

Doubler l'écart, de 10 à 20 degrés, multiplie par quatre l'erreur de la droite simple. Passer d'abord aux logarithmes divise l'erreur par six ou plus sur chaque ligne. Cela ne sauve pas pour autant un écart trop large : une simple droite entre 20 °C et 30 °C fait mieux que la version logarithmique entre 5 °C et 45 °C. Prenez les lignes les plus proches que votre table propose, et pensez à la méthode ensuite.

Pour retrouver le premier résultat logarithmique, saisissez dans l'onglet « Linéaire » x₁ = 20, y₁ = 0.8498 (soit ln 2,3392), x₂ = 30, y₂ = 1.4461 (soit ln 4,2467) et x = 25. Vous obtenez 1.14795, et e élevé à cette puissance donne 3,152. Le guide sur [l'erreur d'interpolation linéaire](/linear-interpolation-error/) (en anglais) montre comment borner l'erreur quand la valeur exacte est inconnue.

## Vérifiez le résultat avant de l'utiliser

Ces contrôles prennent moins d'une minute et repèrent la plupart des fautes de frappe.

- Le résultat est-il compris entre les deux valeurs de y ? Un résultat interpolé l'est toujours. Si le vôtre tombe en dehors, une saisie est erronée ou votre cible n'est pas entre les deux lignes.
- Se situe-t-il à la bonne fraction du chemin ? Dans l'exemple de la pompe, 18 se trouve à 60 % du chemin entre 15 et 20 : le résultat doit donc se trouver à 60 % du chemin entre 42,0 et 36,5, et c'est bien le cas de 38,7. Si vous inversez les deux hauteurs par mégarde, vous obtenez 39,8, qui passe le premier contrôle et échoue à celui-ci.
- Les unités concordent-elles ? Les deux valeurs de x doivent avoir la même unité, et les deux valeurs de y aussi. Une table qui passe des kPa aux MPa en cours de route vous donnera un résultat propre et faux.
- Avez-vous arrondi trop tôt ? Gardez tous les chiffres de la pente et n'arrondissez qu'une fois, à la fin. Ne donnez pas au résultat plus de chiffres significatifs que la table n'en a, car l'interpolation ne peut pas ajouter une précision que la table n'a jamais eue.

## Où l'on rencontre l'interpolation

En thermodynamique, elle sert à lire les [tables de vapeur](/steam-table-interpolation-calculator/), puisqu'aucune table imprimée ne donne toutes les températures et toutes les pressions. En statistique, elle donne la [médiane et les quartiles de données groupées](/blog/linear-interpolation-median-quartiles/), lorsque les valeurs d'origine ont disparu et qu'il ne reste que les effectifs par classe. En finance, on s'en sert pour [estimer un TRI à partir de deux VAN](/blog/irr-linear-interpolation-formula/) sans tableur. Ces guides sont en anglais.

Si vous avez des centaines de lectures à faire, les saisir une par une n'est pas le rôle de cette page. Les guides sur [l'interpolation dans Excel](/interpolation-in-excel/) et [l'interpolation linéaire en Python](/linear-interpolation-python/) (en anglais) fournissent des formules et du code à copier et à appliquer à toute une colonne.

## Ce que ce calculateur ne fait pas

Il travaille sur deux points connus à la fois, ou quatre dans l'onglet « Double (bilinéaire) ». Il ne trace pas de courbe lisse à travers une longue liste de points. Il faut pour cela une spline ou un polynôme, utiles quand la forme de la courbe entre les points compte, comme pour une trajectoire de caméra ou le profil d'une lentille.

Il ne lisse pas non plus le bruit. Si vos mesures se dispersent autour d'une tendance, une droite passant par deux d'entre elles hérite de l'erreur des deux. Ajustez une droite sur l'ensemble des mesures par régression, puis lisez votre valeur sur cette droite. L'interpolation est le meilleur choix quand vous faites confiance aux points connus et qu'il ne manque que l'intervalle entre eux.

L'onglet « Double (bilinéaire) » attend une grille rectangulaire, avec deux valeurs de x, deux valeurs de y et une entrée à chaque coin. Des mesures prises à des positions dispersées, comme des échantillons de sol dans un champ, demandent une méthode conçue pour les données dispersées.
