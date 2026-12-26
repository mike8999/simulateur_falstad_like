// Activités d'exemple (générées)
window.EXEMPLES = [
 {
  "id": "ohm",
  "titre": "Loi d'Ohm",
  "niveau": "1re STI2D",
  "duree": "30 min",
  "objectifs": "Mesurer la tension et l'intensité aux bornes d'une résistance et vérifier la loi d'Ohm U = R × I.",
  "consignes": [
   "Lancez la simulation. Relevez l'intensité indiquée par l'ampèremètre et la tension indiquée par le voltmètre.",
   "Double-cliquez sur la résistance et remplacez 1 kΩ par 2,2 kΩ, puis par 470 Ω. Relevez I à chaque fois.",
   "Onglet Mesures : cochez U(R1) et I(R1), enregistrez quelques secondes, puis exportez le fichier CSV pour tracer U = f(I) au tableur."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Intensité du courant pour R = 1 kΩ (en mA) :",
    "type": "nombre",
    "reponse": 12,
    "tol": 3,
    "unite": "mA"
   },
   {
    "id": "q2",
    "texte": "Intensité pour R = 2,2 kΩ (en mA) :",
    "type": "nombre",
    "reponse": 5.45,
    "tol": 3,
    "unite": "mA"
   },
   {
    "id": "q3",
    "texte": "Quand R double, l'intensité :",
    "type": "qcm",
    "choix": [
     "double",
     "est divisée par 2",
     "ne change pas"
    ],
    "reponse": "est divisée par 2"
   }
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.2\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"128 320 128 96\" f=\"0\" wf=\"0\" maxv=\"12\"/>\n  <w x=\"128 96 224 96\" f=\"0\"/>\n  <Ammeter x=\"224 96 352 96\" f=\"3\" me=\"0\" sc=\"0\"/>\n  <r x=\"352 96 352 320\" f=\"0\" r=\"1000\"/>\n  <p x=\"448 96 448 320\" f=\"1\" me=\"0\" sc=\"0\" re=\"10000000\"/>\n  <w x=\"352 96 448 96\" f=\"0\"/>\n  <w x=\"352 320 448 320\" f=\"0\"/>\n  <w x=\"352 320 128 320\" f=\"0\"/>\n  <g x=\"128 320 128 352\" f=\"0\"/>\n</cir>",
  "allowed": null,
  "editable": true,
  "onglets": [
   "activite",
   "composants",
   "mesures"
  ],
  "categorie": "Bases d'électricité"
 },
 {
  "id": "diviseur",
  "titre": "Pont diviseur de tension",
  "niveau": "1re STI2D",
  "duree": "30 min",
  "objectifs": "Calculer puis vérifier par simulation la tension de sortie d'un pont diviseur.",
  "consignes": [
   "Calculez Vs = E × R2 / (R1 + R2) avec E = 10 V, R1 = 10 kΩ et R2 = 4,7 kΩ.",
   "Lancez la simulation et lisez V(Vs) dans l'onglet Mesures.",
   "Remplacez R2 pour obtenir environ 5 V en sortie (bibliothèque Composants réels)."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Tension Vs calculée (en V) :",
    "type": "nombre",
    "reponse": 3.2,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q2",
    "texte": "Valeur de R2 choisie pour obtenir environ 5 V :",
    "type": "texte"
   }
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.2\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"128 320 128 96\" f=\"0\" wf=\"0\" maxv=\"10\"/>\n  <w x=\"128 96 320 96\" f=\"0\"/>\n  <r x=\"320 96 320 208\" f=\"0\" r=\"10000\"/>\n  <r x=\"320 208 320 320\" f=\"0\" r=\"4700\"/>\n  <w x=\"320 320 128 320\" f=\"0\"/>\n  <g x=\"128 320 128 352\" f=\"0\"/>\n  <ln x=\"320 208 384 208\" f=\"0\" te=\"Vs\"/>\n</cir>",
  "allowed": [
   "WireElm",
   "ResistorElm",
   "GroundElm",
   "LabeledNodeElm",
   "ProbeElm"
  ],
  "editable": true,
  "onglets": [
   "activite",
   "composants",
   "mesures"
  ],
  "categorie": "Bases d'électricité"
 },
 {
  "id": "led",
  "titre": "Résistance de protection d'une LED",
  "niveau": "1re STI2D",
  "duree": "45 min",
  "objectifs": "Dimensionner la résistance de protection d'une LED avec une valeur normalisée.",
  "consignes": [
   "Observez le courant dans la LED rouge avec R = 220 Ω.",
   "Calculez R pour que la LED soit traversée par 20 mA sous 5 V (Vf ≈ 1,9 V).",
   "Choisissez la valeur normalisée E12 la plus proche (au-dessus) et remplacez la résistance.",
   "Remplacez la LED rouge par une LED bleue : que constatez-vous ?"
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Valeur calculée de R (en Ω) :",
    "type": "nombre",
    "reponse": 155,
    "tol": 5,
    "unite": "Ω"
   },
   {
    "id": "q2",
    "texte": "Valeur normalisée E12 choisie :",
    "type": "qcm",
    "choix": [
     "120 Ω",
     "150 Ω",
     "180 Ω",
     "220 Ω"
    ],
    "reponse": "180 Ω"
   },
   {
    "id": "q3",
    "texte": "Avec la LED bleue, le courant :",
    "type": "qcm",
    "choix": [
     "augmente",
     "diminue",
     "ne change pas"
    ],
    "reponse": "diminue"
   }
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.2\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"128 320 128 96\" f=\"0\" wf=\"0\" maxv=\"5\"/>\n  <w x=\"128 96 192 96\" f=\"0\"/>\n  <Ammeter x=\"192 96 288 96\" f=\"3\" me=\"0\" sc=\"0\"/>\n  <r x=\"288 96 384 96\" f=\"0\" r=\"220\"/>\n  <LED x=\"384 96 384 320\" f=\"0\" mo=\"LED-rouge\" cr=\"1\" cg=\"0\" cb=\"0\" mbc=\"0.01\"/>\n  <w x=\"384 320 128 320\" f=\"0\"/>\n  <g x=\"128 320 128 352\" f=\"0\"/>\n  <ln x=\"384 96 448 96\" f=\"0\" te=\"Va\"/>\n</cir>",
  "allowed": null,
  "editable": true,
  "onglets": [
   "activite",
   "composants",
   "mesures"
  ],
  "categorie": "Bases d'électricité"
 },
 {
  "id": "rc",
  "titre": "Filtre RC passe-bas",
  "niveau": "Terminale SIN",
  "duree": "1 h",
  "objectifs": "Tracer le diagramme de Bode d'un filtre RC et déterminer sa fréquence de coupure.",
  "consignes": [
   "Calculez fc = 1 / (2π R C) avec R = 1 kΩ et C = 100 nF.",
   "Onglet Bode : entrée Ve, sortie Vs, de 10 Hz à 100 kHz, puis lancez le balayage.",
   "Relevez la fréquence de coupure à -3 dB et la phase à cette fréquence.",
   "Exportez les points en CSV."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Fréquence de coupure calculée (Hz) :",
    "type": "nombre",
    "reponse": 1592,
    "tol": 3,
    "unite": "Hz"
   },
   {
    "id": "q2",
    "texte": "Phase à la fréquence de coupure (°) :",
    "type": "nombre",
    "reponse": -45,
    "tol": 10,
    "unite": "°"
   },
   {
    "id": "q3",
    "texte": "Pente de la courbe de gain après fc :",
    "type": "qcm",
    "choix": [
     "-20 dB/décade",
     "-40 dB/décade",
     "+20 dB/décade"
    ],
    "reponse": "-20 dB/décade"
   }
  ],
  "circuit": "<cir f=\"1\" ts=\"0.00001\" ic=\"40\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <ExtVoltage x=\"128 96 64 96\" f=\"16\" wf=\"1\" fr=\"1000\" maxv=\"1\" nm=\"Ve\"/>\n  <r x=\"128 96 320 96\" f=\"0\" r=\"1000\"/>\n  <c x=\"320 96 320 320\" f=\"0\" c=\"1e-7\" iv=\"0\" sr=\"0\" vd=\"0\"/>\n  <g x=\"320 320 320 352\" f=\"0\"/>\n  <ln x=\"320 96 384 96\" f=\"0\" te=\"Vs\"/>\n</cir>",
  "allowed": null,
  "editable": true,
  "bode": {
   "ve": "Ve",
   "vs": "Vs",
   "fmin": 10,
   "fmax": 100000,
   "ppd": 5,
   "amp": 1
  },
  "onglets": [
   "activite",
   "bode",
   "mesures",
   "composants"
  ],
  "categorie": "AOP : comparaison et filtrage"
 },
 {
  "id": "blink",
  "titre": "Arduino : faire clignoter une LED",
  "niveau": "1re / Terminale SIN",
  "duree": "30 min",
  "objectifs": "Programmer une sortie numérique et régler une temporisation.",
  "consignes": [
   "Onglet Programmer : lancez le programme et observez la LED et le moniteur série.",
   "Modifiez le programme pour que la LED reste allumée 200 ms et éteinte 800 ms, puis cliquez sur « Recharger le code ».",
   "Onglet Mesures : enregistrez V(D13) et mesurez la période sur la courbe."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Période du clignotement avec le programme de départ (en ms) :",
    "type": "nombre",
    "reponse": 1000,
    "tol": 2,
    "unite": "ms"
   },
   {
    "id": "q2",
    "texte": "Rapport cyclique avec 200 ms allumée / 800 ms éteinte (en %) :",
    "type": "nombre",
    "reponse": 20,
    "tol": 2,
    "unite": "%"
   }
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0002\" ic=\"31\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <ExtVoltage x=\"192 96 128 96\" f=\"16\" wf=\"1\" fr=\"60\" maxv=\"5\" nm=\"D13\"/>\n  <r x=\"192 96 352 96\" f=\"0\" r=\"220\"/>\n  <LED x=\"352 96 352 288\" f=\"0\" mo=\"LED-rouge\" cr=\"1\" cg=\"0\" cb=\"0\" mbc=\"0.01\"/>\n  <g x=\"352 288 352 320\" f=\"0\"/>\n</cir>",
  "allowed": null,
  "editable": true,
  "code": {
   "board": "uno",
   "source": "// Clignotement d'une LED sur la broche 13\nconst int LED = 13;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(LED, HIGH);\n  Serial.println(\"LED allumée\");\n  delay(500);\n  digitalWrite(LED, LOW);\n  Serial.println(\"LED éteinte\");\n  delay(500);\n}\n"
  },
  "onglets": [
   "activite",
   "code",
   "mesures",
   "composants"
  ],
  "categorie": "Programmation"
 },
 {
  "id": "pot_pwm",
  "titre": "Arduino : potentiomètre et PWM",
  "niveau": "Terminale SIN",
  "duree": "45 min",
  "objectifs": "Lire une entrée analogique et commander une LED en MLI (PWM).",
  "consignes": [
   "Lancez le programme. Faites varier le potentiomètre avec le curseur à droite du simulateur.",
   "Lisez dans le moniteur série la valeur N et la tension U.",
   "Onglet Mesures : enregistrez V(D9) et observez le signal MLI pour plusieurs positions du curseur."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Valeur N lue quand le curseur est au milieu :",
    "type": "nombre",
    "reponse": 512,
    "tol": 2
   },
   {
    "id": "q2",
    "texte": "Résolution du convertisseur (quantum, en mV) :",
    "type": "nombre",
    "reponse": 4.89,
    "tol": 3,
    "unite": "mV"
   }
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0002\" ic=\"31\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <R x=\"128 96 128 48\" f=\"16\" wf=\"0\" maxv=\"5\"/>\n  <pt x=\"128 96 160 224\" f=\"1\" ma=\"10000\" po=\"0.5\" sl=\"Potentiomètre\"/>\n  <g x=\"128 224 128 256\" f=\"0\"/>\n  <ln x=\"160 160 224 160\" f=\"0\" te=\"A0\"/>\n  <ExtVoltage x=\"352 96 288 96\" f=\"16\" wf=\"1\" fr=\"60\" maxv=\"5\" nm=\"D9\"/>\n  <r x=\"352 96 480 96\" f=\"0\" r=\"220\"/>\n  <LED x=\"480 96 480 288\" f=\"0\" mo=\"LED-verte\" cr=\"0\" cg=\"1\" cb=\"0\" mbc=\"0.01\"/>\n  <g x=\"480 288 480 320\" f=\"0\"/>\n</cir>",
  "allowed": null,
  "editable": true,
  "code": {
   "board": "uno",
   "source": "// Le potentiomètre (A0) règle la luminosité de la LED (D9, PWM)\nconst int POT = A0;\nconst int LED = 9;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int n = analogRead(POT);          // 0 à 1023\n  float u = n * 5.0 / 1023;         // tension en volts\n  int rapport = map(n, 0, 1023, 0, 255);\n  analogWrite(LED, rapport);        // 0 à 255\n  Serial.print(\"N = \");\n  Serial.print(n);\n  Serial.print(\"   U = \");\n  Serial.print(u, 2);\n  Serial.println(\" V\");\n  delay(200);\n}\n"
  },
  "onglets": [
   "activite",
   "code",
   "mesures",
   "composants"
  ],
  "categorie": "Programmation"
 },
 {
  "id": "esp32",
  "titre": "ESP32 (MicroPython) : bouton et LED",
  "niveau": "Terminale SIN",
  "duree": "30 min",
  "objectifs": "Lire une entrée numérique et compter les appuis sur un bouton.",
  "consignes": [
   "Lancez le programme puis cliquez sur le bouton poussoir du schéma.",
   "Observez le moniteur série : chaque appui est compté.",
   "Modifiez le programme pour que la LED change d'état à chaque appui (télérupteur)."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Pourquoi la résistance de 10 kΩ est-elle nécessaire ?",
    "type": "texte"
   },
   {
    "id": "q2",
    "texte": "Niveau logique haut de l'ESP32 (en V) :",
    "type": "nombre",
    "reponse": 3.3,
    "tol": 2,
    "unite": "V"
   }
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0002\" ic=\"31\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <R x=\"128 96 128 48\" f=\"16\" wf=\"0\" maxv=\"3.3\"/>\n  <s x=\"128 96 128 192\" f=\"0\" p=\"1\" mm=\"true\"/>\n  <r x=\"128 192 128 288\" f=\"0\" r=\"10000\"/>\n  <g x=\"128 288 128 320\" f=\"0\"/>\n  <ln x=\"128 192 192 192\" f=\"0\" te=\"GPIO4\"/>\n  <ExtVoltage x=\"352 96 288 96\" f=\"16\" wf=\"1\" fr=\"60\" maxv=\"3.3\" nm=\"GPIO2\"/>\n  <r x=\"352 96 480 96\" f=\"0\" r=\"220\"/>\n  <LED x=\"480 96 480 288\" f=\"0\" mo=\"LED-bleue\" cr=\"0\" cg=\"0.4\" cb=\"1\" mbc=\"0.01\"/>\n  <g x=\"480 288 480 320\" f=\"0\"/>\n</cir>",
  "allowed": null,
  "editable": true,
  "code": {
   "board": "esp32",
   "source": "# ESP32 - MicroPython : le bouton (GPIO4) allume la LED (GPIO2)\nfrom machine import Pin\nimport time\n\nled = Pin(2, Pin.OUT)\nbouton = Pin(4, Pin.IN)\nappuis = 0\netat_prec = 0\n\nwhile True:\n    etat = bouton.value()\n    led.value(etat)\n    if etat == 1 and etat_prec == 0:\n        appuis += 1\n        print(\"Appui n°\", appuis)\n    etat_prec = etat\n    time.sleep_ms(20)\n"
  },
  "onglets": [
   "activite",
   "code",
   "mesures",
   "composants"
  ],
  "categorie": "Programmation"
 },
 {
  "id": "suiveur",
  "titre": "Montage suiveur (adaptation d'impédance)",
  "niveau": "1re SI / Terminale SIN",
  "duree": "45 min",
  "objectifs": "Comprendre pourquoi on place un suiveur entre un capteur à forte résistance interne et sa charge.",
  "consignes": [
   "Le capteur est modélisé par une source de 5 V avec une résistance interne de 10 kΩ ; la charge vaut 1 kΩ.",
   "Onglet Mesures : relevez V(Sans) (capteur branché directement sur la charge) et V(Avec) (avec un suiveur).",
   "Calculez la tension attendue sans suiveur avec la formule du pont diviseur, puis comparez.",
   "Remplacez la charge de 1 kΩ (montage avec suiveur) par 100 Ω : la tension change-t-elle ?"
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Tension aux bornes de la charge sans suiveur (V) :",
    "type": "nombre",
    "reponse": 0.455,
    "tol": 5,
    "unite": "V"
   },
   {
    "id": "q2",
    "texte": "Tension aux bornes de la charge avec suiveur (V) :",
    "type": "nombre",
    "reponse": 5,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Le suiveur est utile car :",
    "type": "qcm",
    "choix": [
     "il amplifie la tension",
     "sa résistance d'entrée est très grande",
     "il diminue la résistance de la charge"
    ],
    "reponse": "sa résistance d'entrée est très grande"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"96 320 96 160\" f=\"0\" wf=\"0\" maxv=\"5\"/>\n  <w x=\"96 160 160 160\" f=\"0\"/>\n  <r x=\"160 160 256 160\" f=\"0\" r=\"10000\"/>\n  <r x=\"256 160 256 320\" f=\"0\" r=\"1000\"/>\n  <w x=\"256 320 96 320\" f=\"0\"/>\n  <g x=\"96 320 96 352\" f=\"0\"/>\n  <ln x=\"256 160 304 160\" f=\"0\" te=\"Sans\"/>\n  <v x=\"448 320 448 160\" f=\"0\" wf=\"0\" maxv=\"5\"/>\n  <w x=\"448 160 512 160\" f=\"0\"/>\n  <r x=\"512 160 608 160\" f=\"0\" r=\"10000\"/>\n  <a x=\"624 144 720 144\" f=\"9\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"0.00005000050000525391\"/>\n  <w x=\"608 160 624 160\" f=\"0\"/>\n  <w x=\"720 144 720 96\" f=\"0\"/>\n  <w x=\"720 96 608 96\" f=\"0\"/>\n  <w x=\"608 96 608 128\" f=\"0\"/>\n  <w x=\"608 128 624 128\" f=\"0\"/>\n  <w x=\"720 144 784 144\" f=\"0\"/>\n  <r x=\"784 144 784 320\" f=\"0\" r=\"1000\"/>\n  <w x=\"784 320 448 320\" f=\"0\"/>\n  <g x=\"448 320 448 352\" f=\"0\"/>\n  <ln x=\"784 144 832 144\" f=\"0\" te=\"Avec\"/>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "AOP : amplification"
 },
 {
  "id": "noninv",
  "titre": "Amplificateur non inverseur",
  "niveau": "1re SI / Terminale SIN",
  "duree": "45 min",
  "objectifs": "Mesurer le gain d'un amplificateur non inverseur et observer la saturation.",
  "consignes": [
   "Calculez le gain théorique G = 1 + R2 / R1 (R1 = 1 kΩ, R2 = 10 kΩ).",
   "Lancez la simulation : l'oscilloscope affiche Ve et Vs. Relevez l'amplitude de Vs.",
   "Double-cliquez sur la source (G1) et passez son amplitude à 2 V. Observez Vs.",
   "Onglet Mesures, Diagramme de Bode : vérifiez que le gain ne dépend pas de la fréquence (AOP idéal)."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Gain théorique G :",
    "type": "nombre",
    "reponse": 11,
    "tol": 2
   },
   {
    "id": "q2",
    "texte": "Amplitude de Vs mesurée pour Ve = 1 V (V) :",
    "type": "nombre",
    "reponse": 11,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Gain en décibels (dB) :",
    "type": "nombre",
    "reponse": 20.83,
    "tol": 3,
    "unite": "dB"
   },
   {
    "id": "q4",
    "texte": "Avec Ve = 2 V, la tension de sortie :",
    "type": "qcm",
    "choix": [
     "vaut 22 V crête",
     "est écrêtée à ±12 V (saturation)",
     "s'annule"
    ],
    "reponse": "est écrêtée à ±12 V (saturation)"
   },
   {
    "id": "q5",
    "texte": "Déphasage entre Ve et Vs (°) :",
    "type": "nombre",
    "reponse": 0,
    "tol": 5,
    "unite": "°"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "bode",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"96 304 96 144\" f=\"0\" wf=\"1\" fr=\"1000\" maxv=\"1\"/>\n  <g x=\"96 304 96 336\" f=\"0\"/>\n  <ln x=\"96 144 48 144\" f=\"0\" te=\"Ve\"/>\n  <a x=\"240 160 336 160\" f=\"9\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"-0.000017205898505678885\"/>\n  <w x=\"96 144 240 144\" f=\"0\"/>\n  <w x=\"240 176 208 176\" f=\"0\"/>\n  <w x=\"208 176 208 224\" f=\"0\"/>\n  <r x=\"208 224 208 320\" f=\"0\" r=\"1000\"/>\n  <g x=\"208 320 208 352\" f=\"0\"/>\n  <r x=\"208 224 336 224\" f=\"0\" r=\"10000\"/>\n  <w x=\"336 224 336 160\" f=\"0\"/>\n  <w x=\"336 160 400 160\" f=\"0\"/>\n  <ln x=\"400 160 448 160\" f=\"0\" te=\"Vs\"/>\n  <o en=\"2\" sp=\"32\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"20\"/>\n    <p v=\"3\" sc=\"0.00009765625\"/>\n    <p e=\"12\" v=\"0\" sc=\"20\"/>\n    <p e=\"12\" v=\"3\" sc=\"0.00009765625\"/>\n  </o>\n</cir>\n",
  "bode": {
   "gen": "s:G1",
   "ve": "Ve",
   "vs": "Vs",
   "fmin": 10,
   "fmax": 100000,
   "ppd": 3,
   "amp": 1
  },
  "editable": true,
  "allowed": null,
  "categorie": "AOP : amplification"
 },
 {
  "id": "inv",
  "titre": "Amplificateur inverseur (et atténuateur)",
  "niveau": "1re SI / Terminale SIN",
  "duree": "45 min",
  "objectifs": "Mesurer le gain d'un amplificateur inverseur, puis l'utiliser en atténuateur.",
  "consignes": [
   "Calculez le gain théorique G = -R2 / R1 (R1 = 10 kΩ, R2 = 22 kΩ).",
   "Lancez la simulation et comparez Ve et Vs à l'oscilloscope : amplitude et sens de variation.",
   "Remplacez R2 par 4,7 kΩ : le montage devient un atténuateur. Relevez la nouvelle amplitude de Vs."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Gain théorique avec R2 = 22 kΩ :",
    "type": "nombre",
    "reponse": -2.2,
    "tol": 2
   },
   {
    "id": "q2",
    "texte": "Amplitude de Vs mesurée (V) :",
    "type": "nombre",
    "reponse": 2.2,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Déphasage entre Vs et Ve (°) :",
    "type": "nombre",
    "reponse": 180,
    "tol": 3,
    "unite": "°"
   },
   {
    "id": "q4",
    "texte": "Amplitude de Vs avec R2 = 4,7 kΩ (V) :",
    "type": "nombre",
    "reponse": 0.47,
    "tol": 4,
    "unite": "V"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"96 336 96 176\" f=\"0\" wf=\"1\" fr=\"1000\" maxv=\"1\"/>\n  <g x=\"96 336 96 368\" f=\"0\"/>\n  <ln x=\"96 176 48 176\" f=\"0\" te=\"Ve\"/>\n  <w x=\"96 176 160 176\" f=\"0\"/>\n  <r x=\"160 176 256 176\" f=\"0\" r=\"10000\"/>\n  <w x=\"256 176 288 176\" f=\"0\"/>\n  <a x=\"288 192 384 192\" f=\"8\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"0.0000034414481045619905\"/>\n  <g x=\"288 208 288 240\" f=\"0\"/>\n  <w x=\"256 176 256 112\" f=\"0\"/>\n  <r x=\"256 112 384 112\" f=\"0\" r=\"22000\"/>\n  <w x=\"384 112 384 192\" f=\"0\"/>\n  <w x=\"384 192 448 192\" f=\"0\"/>\n  <ln x=\"448 192 496 192\" f=\"0\" te=\"Vs\"/>\n  <o en=\"2\" sp=\"32\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"5\"/>\n    <p v=\"3\" sc=\"0.00009765625\"/>\n    <p e=\"12\" v=\"0\" sc=\"5\"/>\n    <p e=\"12\" v=\"3\" sc=\"0.00009765625\"/>\n  </o>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "AOP : amplification"
 },
 {
  "id": "somme",
  "titre": "Sommateur et soustracteur",
  "niveau": "Terminale SIN",
  "duree": "1 h",
  "objectifs": "Additionner et soustraire des tensions avec des AOP (mélangeur, amplificateur différentiel).",
  "consignes": [
   "Montage du haut (sommateur inverseur) : V1 = 2 V continu, V2 = sinus de 1 V. Toutes les résistances valent 10 kΩ.",
   "Écrivez Vs1 en fonction de V1 et V2, puis vérifiez à l'oscilloscope (minimum et maximum de Vs1).",
   "Montage du bas (soustracteur) : Va = 1 V, Vb = 3 V. Relevez Vs2.",
   "Changez Vb (double-clic) et vérifiez que Vs2 suit toujours Vb - Va."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Valeur minimale de Vs1 (V) :",
    "type": "nombre",
    "reponse": -3,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q2",
    "texte": "Valeur maximale de Vs1 (V) :",
    "type": "nombre",
    "reponse": -1,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Expression de Vs1 :",
    "type": "qcm",
    "choix": [
     "Vs1 = V1 + V2",
     "Vs1 = -(V1 + V2)",
     "Vs1 = V1 - V2"
    ],
    "reponse": "Vs1 = -(V1 + V2)"
   },
   {
    "id": "q4",
    "texte": "Vs2 mesurée (V) :",
    "type": "nombre",
    "reponse": 2,
    "tol": 3,
    "unite": "V"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"96 336 96 176\" f=\"0\" wf=\"0\" maxv=\"2\"/>\n  <g x=\"96 336 96 368\" f=\"0\"/>\n  <ln x=\"96 176 48 176\" f=\"0\" te=\"V1\"/>\n  <w x=\"96 176 128 176\" f=\"0\"/>\n  <r x=\"128 176 224 176\" f=\"0\" r=\"10000\"/>\n  <w x=\"224 176 288 176\" f=\"0\"/>\n  <w x=\"288 176 320 176\" f=\"0\"/>\n  <v x=\"160 336 160 256\" f=\"0\" wf=\"1\" fr=\"50\" maxv=\"1\"/>\n  <g x=\"160 336 160 368\" f=\"0\"/>\n  <ln x=\"160 256 112 256\" f=\"0\" te=\"V2\"/>\n  <w x=\"160 256 192 256\" f=\"0\"/>\n  <r x=\"192 256 288 256\" f=\"0\" r=\"10000\"/>\n  <w x=\"288 256 288 176\" f=\"0\"/>\n  <a x=\"320 192 416 192\" f=\"8\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"-0.00002999312968965905\"/>\n  <g x=\"320 208 320 240\" f=\"0\"/>\n  <w x=\"288 176 288 112\" f=\"0\"/>\n  <r x=\"288 112 416 112\" f=\"0\" r=\"10000\"/>\n  <w x=\"416 112 416 192\" f=\"0\"/>\n  <w x=\"416 192 480 192\" f=\"0\"/>\n  <ln x=\"480 192 528 192\" f=\"0\" te=\"Vs1\"/>\n  <v x=\"96 656 96 496\" f=\"0\" wf=\"0\" maxv=\"1\"/>\n  <g x=\"96 656 96 688\" f=\"0\"/>\n  <ln x=\"96 496 48 496\" f=\"0\" te=\"Va\"/>\n  <w x=\"96 496 128 496\" f=\"0\"/>\n  <r x=\"128 496 224 496\" f=\"0\" r=\"10000\"/>\n  <w x=\"224 496 288 496\" f=\"0\"/>\n  <w x=\"288 496 320 496\" f=\"0\"/>\n  <w x=\"288 496 288 432\" f=\"0\"/>\n  <r x=\"288 432 416 432\" f=\"0\" r=\"10000\"/>\n  <w x=\"416 432 416 512\" f=\"0\"/>\n  <a x=\"320 512 416 512\" f=\"8\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"0.000019999600008091534\"/>\n  <v x=\"176 656 176 576\" f=\"0\" wf=\"0\" maxv=\"3\"/>\n  <g x=\"176 656 176 688\" f=\"0\"/>\n  <ln x=\"176 576 128 576\" f=\"0\" te=\"Vb\"/>\n  <w x=\"176 576 192 576\" f=\"0\"/>\n  <r x=\"192 576 288 576\" f=\"0\" r=\"10000\"/>\n  <w x=\"288 576 320 576\" f=\"0\"/>\n  <w x=\"320 576 320 528\" f=\"0\"/>\n  <r x=\"320 576 320 656\" f=\"0\" r=\"10000\"/>\n  <g x=\"320 656 320 688\" f=\"0\"/>\n  <w x=\"416 512 480 512\" f=\"0\"/>\n  <ln x=\"480 512 528 512\" f=\"0\" te=\"Vs2\"/>\n  <o en=\"9\" sp=\"64\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"5\"/>\n    <p v=\"3\" sc=\"0.003125\"/>\n    <p e=\"19\" v=\"0\" sc=\"5\"/>\n    <p e=\"19\" v=\"3\" sc=\"0.003125\"/>\n  </o>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "AOP : amplification"
 },
 {
  "id": "comparateur",
  "titre": "Comparateur : alarme de température",
  "niveau": "1re SI / Terminale SIN",
  "duree": "45 min",
  "objectifs": "Utiliser un AOP en comparateur pour déclencher une alarme au-delà d'une température.",
  "consignes": [
   "La CTN (10 kΩ à 25 °C) et la résistance de 10 kΩ forment un pont diviseur : Vctn augmente avec la température.",
   "Calculez la tension de référence Vref donnée par le pont 10 kΩ / 18 kΩ alimenté en 12 V.",
   "Faites monter la température avec le curseur « Température » (à droite du schéma) et repérez à quel moment la LED s'allume.",
   "Onglet Mesures : utilisez le relevé point par point pour noter Vctn et Vs à plusieurs températures."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Tension de référence Vref (V) :",
    "type": "nombre",
    "reponse": 7.71,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q2",
    "texte": "À 25 °C, la LED est :",
    "type": "qcm",
    "choix": [
     "allumée",
     "éteinte"
    ],
    "reponse": "éteinte"
   },
   {
    "id": "q3",
    "texte": "Température de déclenchement de l'alarme (°C) :",
    "type": "nombre",
    "reponse": 39,
    "tol": 8,
    "unite": "°C"
   },
   {
    "id": "q4",
    "texte": "Comment déclencher l'alarme plus tôt (à plus basse température) ?",
    "type": "texte"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <R x=\"96 96 96 64\" f=\"16\" wf=\"0\" maxv=\"12\"/>\n  <ThermistorNTC x=\"96 96 96 192\" f=\"0\" r25=\"10000\" r50=\"3605\" mnt=\"-40\" mxt=\"150\" ps=\"0.3416\" st=\"Température\"/>\n  <r x=\"96 192 96 288\" f=\"0\" r=\"10000\"/>\n  <g x=\"96 288 96 320\" f=\"0\"/>\n  <ln x=\"96 192 48 192\" f=\"0\" te=\"Vctn\"/>\n  <R x=\"224 96 224 64\" f=\"16\" wf=\"0\" maxv=\"12\"/>\n  <r x=\"224 96 224 192\" f=\"0\" r=\"10000\"/>\n  <r x=\"224 192 224 288\" f=\"0\" r=\"18000\"/>\n  <g x=\"224 288 224 320\" f=\"0\"/>\n  <w x=\"224 192 352 192\" f=\"0\"/>\n  <a x=\"352 208 448 208\" f=\"8\" ma=\"12\" mi=\"0\" ga=\"100000\" vd=\"-1.7142857142857144\"/>\n  <ln x=\"352 224 304 224\" f=\"0\" te=\"Vctn\"/>\n  <w x=\"448 208 512 208\" f=\"0\"/>\n  <r x=\"512 208 512 304\" f=\"0\" r=\"1000\"/>\n  <LED x=\"512 304 512 400\" f=\"0\" mo=\"LED-rouge\" cr=\"1\" cg=\"0\" cb=\"0\" mbc=\"0.01\"/>\n  <g x=\"512 400 512 432\" f=\"0\"/>\n  <ln x=\"512 208 560 208\" f=\"0\" te=\"Vs\"/>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "AOP : comparaison et filtrage"
 },
 {
  "id": "schmitt",
  "titre": "Trigger de Schmitt (comparateur à hystérésis)",
  "niveau": "Terminale SIN",
  "duree": "1 h",
  "objectifs": "Comprendre l'intérêt d'un comparateur à deux seuils (thermostat, anti-rebond).",
  "consignes": [
   "L'entrée Ve est un signal triangulaire de 0 à 12 V. La référence Vref vaut 6 V.",
   "À l'oscilloscope, repérez les valeurs de Ve pour lesquelles Vs bascule vers le haut, puis vers le bas.",
   "Calculez les seuils : Vh = Vref × (R1 + R2) / R2 et Vb = (Vref × (R1 + R2) - 12 × R1) / R2, avec R1 = 10 kΩ et R2 = 47 kΩ.",
   "Remplacez R2 par 100 kΩ : l'écart entre les seuils augmente-t-il ou diminue-t-il ?"
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Seuil haut Vh (V) :",
    "type": "nombre",
    "reponse": 7.28,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q2",
    "texte": "Seuil bas Vb (V) :",
    "type": "nombre",
    "reponse": 4.72,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Largeur de l'hystérésis (V) :",
    "type": "nombre",
    "reponse": 2.55,
    "tol": 5,
    "unite": "V"
   },
   {
    "id": "q4",
    "texte": "Dans un thermostat, l'hystérésis sert à :",
    "type": "qcm",
    "choix": [
     "éviter que le chauffage s'allume et s'éteigne sans arrêt",
     "augmenter la température",
     "réduire la consommation de l'AOP"
    ],
    "reponse": "éviter que le chauffage s'allume et s'éteigne sans arrêt"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.00001\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"96 336 96 208\" f=\"0\" wf=\"3\" fr=\"20\" maxv=\"6\" bias=\"6\"/>\n  <g x=\"96 336 96 368\" f=\"0\"/>\n  <ln x=\"96 208 48 208\" f=\"0\" te=\"Ve\"/>\n  <w x=\"96 208 224 208\" f=\"0\"/>\n  <r x=\"224 208 320 208\" f=\"0\" r=\"10000\"/>\n  <w x=\"320 208 352 208\" f=\"0\"/>\n  <a x=\"352 192 448 192\" f=\"8\" ma=\"12\" mi=\"0\" ga=\"100000\" vd=\"-2.046099053316819\"/>\n  <w x=\"320 208 320 272\" f=\"0\"/>\n  <r x=\"320 272 448 272\" f=\"0\" r=\"47000\"/>\n  <w x=\"448 272 448 192\" f=\"0\"/>\n  <w x=\"448 192 512 192\" f=\"0\"/>\n  <ln x=\"512 192 560 192\" f=\"0\" te=\"Vs\"/>\n  <ln x=\"352 176 304 176\" f=\"0\" te=\"Vref\"/>\n  <R x=\"640 96 640 64\" f=\"16\" wf=\"0\" maxv=\"12\"/>\n  <r x=\"640 96 640 192\" f=\"0\" r=\"10000\"/>\n  <r x=\"640 192 640 288\" f=\"0\" r=\"10000\"/>\n  <g x=\"640 288 640 320\" f=\"0\"/>\n  <ln x=\"640 192 688 192\" f=\"0\" te=\"Vref\"/>\n  <o en=\"2\" sp=\"128\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"5\"/>\n    <p v=\"3\" sc=\"0.1\"/>\n    <p e=\"11\" v=\"0\" sc=\"5\"/>\n    <p e=\"11\" v=\"3\" sc=\"0.1\"/>\n  </o>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "AOP : comparaison et filtrage"
 },
 {
  "id": "pbactif",
  "titre": "Filtre actif passe-bas",
  "niveau": "Terminale SIN",
  "duree": "1 h",
  "objectifs": "Tracer le diagramme de Bode d'un filtre actif et le comparer à un filtre RC passif.",
  "consignes": [
   "Le filtre est un amplificateur inverseur (R1 = 10 kΩ, R2 = 22 kΩ) avec un condensateur C = 4,7 nF en parallèle sur R2.",
   "Calculez le gain dans la bande passante (-R2/R1, en dB) et la fréquence de coupure fc = 1 / (2π R2 C).",
   "Onglet Mesures, Diagramme de Bode : lancez le balayage et relevez fc.",
   "Différence avec un filtre RC passif : ce filtre peut-il avoir un gain supérieur à 1 ?"
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Gain dans la bande passante (dB) :",
    "type": "nombre",
    "reponse": 6.85,
    "tol": 5,
    "unite": "dB"
   },
   {
    "id": "q2",
    "texte": "Fréquence de coupure calculée (Hz) :",
    "type": "nombre",
    "reponse": 1539,
    "tol": 5,
    "unite": "Hz"
   },
   {
    "id": "q3",
    "texte": "Pente après la coupure :",
    "type": "qcm",
    "choix": [
     "-20 dB/décade",
     "-40 dB/décade",
     "+20 dB/décade"
    ],
    "reponse": "-20 dB/décade"
   },
   {
    "id": "q4",
    "texte": "Avantage d'un filtre actif sur un filtre RC passif :",
    "type": "texte"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "bode",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.00001\" ic=\"40.34287934927352\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"96 336 96 176\" f=\"0\" wf=\"1\" fr=\"1000\" maxv=\"1\"/>\n  <g x=\"96 336 96 368\" f=\"0\"/>\n  <ln x=\"96 176 48 176\" f=\"0\" te=\"Ve\"/>\n  <w x=\"96 176 160 176\" f=\"0\"/>\n  <r x=\"160 176 256 176\" f=\"0\" r=\"10000\"/>\n  <w x=\"256 176 288 176\" f=\"0\"/>\n  <a x=\"288 192 384 192\" f=\"8\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"-0.00001433923188374061\"/>\n  <g x=\"288 208 288 240\" f=\"0\"/>\n  <w x=\"256 176 256 112\" f=\"0\"/>\n  <r x=\"256 112 384 112\" f=\"0\" r=\"22000\"/>\n  <w x=\"384 112 384 192\" f=\"0\"/>\n  <w x=\"256 112 256 64\" f=\"0\"/>\n  <c x=\"256 64 384 64\" f=\"0\" c=\"4.7e-9\" iv=\"0\" sr=\"0\" vd=\"1.4339375276059447\"/>\n  <w x=\"384 64 384 112\" f=\"0\"/>\n  <w x=\"384 192 448 192\" f=\"0\"/>\n  <ln x=\"448 192 496 192\" f=\"0\" te=\"Vs\"/>\n  <o en=\"2\" sp=\"32\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"5\"/>\n    <p v=\"3\" sc=\"0.00009765625\"/>\n    <p e=\"15\" v=\"0\" sc=\"5\"/>\n    <p e=\"15\" v=\"3\" sc=\"0.00009765625\"/>\n  </o>\n</cir>\n",
  "bode": {
   "gen": "s:G1",
   "ve": "Ve",
   "vs": "Vs",
   "fmin": 10,
   "fmax": 100000,
   "ppd": 5,
   "amp": 1
  },
  "editable": true,
  "allowed": null,
  "categorie": "AOP : comparaison et filtrage"
 },
 {
  "id": "phactif",
  "titre": "Filtre actif passe-haut",
  "niveau": "Terminale SIN",
  "duree": "1 h",
  "objectifs": "Tracer le diagramme de Bode d'un filtre actif passe-haut.",
  "consignes": [
   "Le condensateur C = 10 nF en série avec R1 = 10 kΩ bloque les basses fréquences ; R2 = 22 kΩ fixe le gain.",
   "Calculez fc = 1 / (2π R1 C) et le gain aux hautes fréquences (-R2/R1, en dB).",
   "Onglet Mesures, Diagramme de Bode : lancez le balayage et comparez."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Fréquence de coupure calculée (Hz) :",
    "type": "nombre",
    "reponse": 1592,
    "tol": 5,
    "unite": "Hz"
   },
   {
    "id": "q2",
    "texte": "Gain aux hautes fréquences (dB) :",
    "type": "nombre",
    "reponse": 6.85,
    "tol": 5,
    "unite": "dB"
   },
   {
    "id": "q3",
    "texte": "Pente avant la coupure :",
    "type": "qcm",
    "choix": [
     "+20 dB/décade",
     "-20 dB/décade",
     "0 dB/décade"
    ],
    "reponse": "+20 dB/décade"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "bode",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.00001\" ic=\"40.34287934927352\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"96 336 96 176\" f=\"0\" wf=\"1\" fr=\"1000\" maxv=\"1\"/>\n  <g x=\"96 336 96 368\" f=\"0\"/>\n  <ln x=\"96 176 48 176\" f=\"0\" te=\"Ve\"/>\n  <w x=\"96 176 112 176\" f=\"0\"/>\n  <c x=\"112 176 160 176\" f=\"0\" c=\"1e-8\" iv=\"0\" sr=\"0\" vd=\"0.5768830471379551\"/>\n  <r x=\"160 176 256 176\" f=\"0\" r=\"10000\"/>\n  <w x=\"256 176 288 176\" f=\"0\"/>\n  <a x=\"288 192 384 192\" f=\"8\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"0.00000856876391585391\"/>\n  <g x=\"288 208 288 240\" f=\"0\"/>\n  <w x=\"256 176 256 112\" f=\"0\"/>\n  <r x=\"256 112 384 112\" f=\"0\" r=\"22000\"/>\n  <w x=\"384 112 384 192\" f=\"0\"/>\n  <w x=\"384 192 448 192\" f=\"0\"/>\n  <ln x=\"448 192 496 192\" f=\"0\" te=\"Vs\"/>\n  <o en=\"2\" sp=\"32\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"5\"/>\n    <p v=\"3\" sc=\"0.00009765625\"/>\n    <p e=\"13\" v=\"0\" sc=\"5\"/>\n    <p e=\"13\" v=\"3\" sc=\"0.00009765625\"/>\n  </o>\n</cir>\n",
  "bode": {
   "gen": "s:G1",
   "ve": "Ve",
   "vs": "Vs",
   "fmin": 10,
   "fmax": 100000,
   "ppd": 5,
   "amp": 1
  },
  "editable": true,
  "allowed": null,
  "categorie": "AOP : comparaison et filtrage"
 },
 {
  "id": "astable",
  "titre": "Oscillateur astable à AOP",
  "niveau": "Terminale SIN",
  "duree": "45 min",
  "objectifs": "Produire un signal carré avec un AOP et calculer sa fréquence.",
  "consignes": [
   "Le condensateur se charge et se décharge à travers R = 10 kΩ ; le pont R1/R2 (10 kΩ / 10 kΩ) fixe les seuils de basculement.",
   "À l'oscilloscope, observez Vc (tension du condensateur) et Vs.",
   "Calculez la période T = 2 R C ln(3) (cas R1 = R2) puis la fréquence.",
   "Doublez C (200 nF) : comment évolue la fréquence ?"
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Fréquence calculée (Hz) :",
    "type": "nombre",
    "reponse": 455,
    "tol": 5,
    "unite": "Hz"
   },
   {
    "id": "q2",
    "texte": "Valeur maximale de Vc (V) :",
    "type": "nombre",
    "reponse": 6,
    "tol": 5,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Si C double, la fréquence :",
    "type": "qcm",
    "choix": [
     "double",
     "est divisée par 2",
     "ne change pas"
    ],
    "reponse": "est divisée par 2"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <a x=\"288 240 384 240\" f=\"8\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"-5.937378858147459\"/>\n  <w x=\"384 240 384 160\" f=\"0\"/>\n  <r x=\"256 160 384 160\" f=\"0\" r=\"10000\"/>\n  <w x=\"256 160 256 224\" f=\"0\"/>\n  <w x=\"256 224 288 224\" f=\"0\"/>\n  <c x=\"256 224 256 336\" f=\"0\" c=\"1e-7\" iv=\"0.5\" sr=\"0\" vd=\"-0.06291800479544989\"/>\n  <g x=\"256 336 256 368\" f=\"0\"/>\n  <w x=\"288 256 288 320\" f=\"0\"/>\n  <r x=\"288 320 384 320\" f=\"0\" r=\"10000\"/>\n  <w x=\"384 320 384 240\" f=\"0\"/>\n  <r x=\"288 320 288 400\" f=\"0\" r=\"10000\"/>\n  <g x=\"288 400 288 432\" f=\"0\"/>\n  <w x=\"384 240 448 240\" f=\"0\"/>\n  <ln x=\"448 240 496 240\" f=\"0\" te=\"Vs\"/>\n  <ln x=\"256 224 208 224\" f=\"0\" te=\"Vc\"/>\n  <o en=\"14\" sp=\"32\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"20\"/>\n    <p v=\"3\" sc=\"0.00009765625\"/>\n    <p e=\"13\" v=\"0\" sc=\"20\"/>\n    <p e=\"13\" v=\"3\" sc=\"0.00009765625\"/>\n  </o>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "AOP : comparaison et filtrage"
 },
 {
  "id": "attenuateur",
  "titre": "Atténuateur : mesurer 0-12 V avec un Arduino",
  "niveau": "1re SI / Terminale SIN",
  "duree": "45 min",
  "objectifs": "Adapter une tension trop grande pour l'entrée analogique d'un Arduino (5 V maximum).",
  "consignes": [
   "Le potentiomètre simule une tension d'entrée de 0 à 12 V. Le pont R1 = 15 kΩ / R2 = 10 kΩ la réduit pour l'entrée A0.",
   "Calculez le coefficient d'atténuation K = R2 / (R1 + R2) et la tension maximale sur A0.",
   "Onglet Programmer : lancez le programme et déplacez le curseur du potentiomètre.",
   "Vérifiez que le programme retrouve bien la tension d'entrée (comparez avec V(Ventree) dans l'onglet Mesures)."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Coefficient d'atténuation K :",
    "type": "nombre",
    "reponse": 0.4,
    "tol": 2
   },
   {
    "id": "q2",
    "texte": "Tension maximale sur A0 pour 12 V en entrée (V) :",
    "type": "nombre",
    "reponse": 4.8,
    "tol": 2,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Valeur N lue par l'Arduino pour 12 V en entrée :",
    "type": "nombre",
    "reponse": 982,
    "tol": 1
   },
   {
    "id": "q4",
    "texte": "Pourquoi ne pas brancher directement 12 V sur A0 ?",
    "type": "texte"
   }
  ],
  "code": {
   "board": "uno",
   "source": "// Mesure d'une tension 0-12 V avec un pont diviseur (R1 = 15 k, R2 = 10 k)\nconst float K = 10.0 / (15.0 + 10.0);   // coefficient d'atténuation\n\nvoid setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int n = analogRead(A0);              // 0 à 1023\n  float ua0 = n * 5.0 / 1023;          // tension sur A0\n  float ue = ua0 / K;                  // tension d'entrée reconstituée\n  Serial.print(\"N = \");\n  Serial.print(n);\n  Serial.print(\"   U(A0) = \");\n  Serial.print(ua0, 2);\n  Serial.print(\" V   U entrée = \");\n  Serial.print(ue, 2);\n  Serial.println(\" V\");\n  delay(500);\n}\n"
  },
  "onglets": [
   "activite",
   "code",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0002\" ic=\"31.41906602856942\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <R x=\"96 96 96 64\" f=\"16\" wf=\"0\" maxv=\"12\"/>\n  <pt x=\"96 96 128 224\" f=\"1\" ma=\"10000\" po=\"0.5\" sl=\"Tension d&amp;apos;entrée\"/>\n  <g x=\"96 224 96 256\" f=\"0\"/>\n  <w x=\"128 160 192 160\" f=\"0\"/>\n  <ln x=\"192 160 192 112\" f=\"0\" te=\"Ventree\"/>\n  <r x=\"192 160 288 160\" f=\"0\" r=\"15000\"/>\n  <r x=\"288 160 288 256\" f=\"0\" r=\"10000\"/>\n  <g x=\"288 256 288 288\" f=\"0\"/>\n  <ln x=\"288 160 336 160\" f=\"0\" te=\"A0\"/>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "Capteurs et conditionnement"
 },
 {
  "id": "wheatstone",
  "titre": "Pont de Wheatstone et amplificateur différentiel",
  "niveau": "Terminale SIN",
  "duree": "1 h",
  "objectifs": "Mesurer une petite variation de résistance d'un capteur avec un pont et un AOP.",
  "consignes": [
   "Les trois résistances valent 10 kΩ, la CTN vaut 10 kΩ à 25 °C : le pont est équilibré.",
   "Relevez V(A), V(B) et Vs à 25 °C.",
   "Montez la température à 40 °C avec le curseur et relevez à nouveau les trois tensions.",
   "Remarquez que V(A) change aussi : l'amplificateur charge le pont. Comment l'éviter ?"
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Vs à 25 °C (V) :",
    "type": "nombre",
    "reponse": 0,
    "tol": 5,
    "unite": "V"
   },
   {
    "id": "q2",
    "texte": "Vs à 40 °C (V) :",
    "type": "nombre",
    "reponse": 5.4,
    "tol": 8,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Gain théorique de l'amplificateur différentiel (100 kΩ / 10 kΩ) :",
    "type": "nombre",
    "reponse": 10,
    "tol": 2
   },
   {
    "id": "q4",
    "texte": "Pour ne pas charger le pont, on peut ajouter :",
    "type": "qcm",
    "choix": [
     "deux montages suiveurs",
     "un condensateur",
     "une diode"
    ],
    "reponse": "deux montages suiveurs"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <R x=\"96 96 96 64\" f=\"16\" wf=\"0\" maxv=\"5\"/>\n  <r x=\"96 96 96 192\" f=\"0\" r=\"10000\"/>\n  <r x=\"96 192 96 288\" f=\"0\" r=\"10000\"/>\n  <g x=\"96 288 96 320\" f=\"0\"/>\n  <ln x=\"96 192 48 192\" f=\"0\" te=\"A\"/>\n  <R x=\"224 96 224 64\" f=\"16\" wf=\"0\" maxv=\"5\"/>\n  <ThermistorNTC x=\"224 96 224 192\" f=\"0\" r25=\"10000\" r50=\"3605\" mnt=\"-40\" mxt=\"150\" ps=\"0.3416\" st=\"Température\"/>\n  <r x=\"224 192 224 288\" f=\"0\" r=\"10000\"/>\n  <g x=\"224 288 224 320\" f=\"0\"/>\n  <ln x=\"224 192 272 192\" f=\"0\" te=\"B\"/>\n  <ln x=\"368 208 320 208\" f=\"0\" te=\"A\"/>\n  <r x=\"368 208 448 208\" f=\"0\" r=\"10000\"/>\n  <w x=\"448 208 480 208\" f=\"0\"/>\n  <w x=\"448 208 448 144\" f=\"0\"/>\n  <r x=\"448 144 576 144\" f=\"0\" r=\"100000\"/>\n  <w x=\"576 144 576 224\" f=\"0\"/>\n  <a x=\"480 224 576 224\" f=\"8\" ma=\"12\" mi=\"-12\" ga=\"100000\"/>\n  <ln x=\"368 272 320 272\" f=\"0\" te=\"B\"/>\n  <r x=\"368 272 448 272\" f=\"0\" r=\"10000\"/>\n  <r x=\"448 272 448 368\" f=\"0\" r=\"100000\"/>\n  <g x=\"448 368 448 400\" f=\"0\"/>\n  <w x=\"448 272 480 272\" f=\"0\"/>\n  <w x=\"480 272 480 240\" f=\"0\"/>\n  <w x=\"576 224 640 224\" f=\"0\"/>\n  <ln x=\"640 224 688 224\" f=\"0\" te=\"Vs\"/>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "Capteurs et conditionnement"
 },
 {
  "id": "ctn_arduino",
  "titre": "Thermomètre à CTN avec Arduino",
  "niveau": "1re SI / Terminale SIN",
  "duree": "1 h",
  "objectifs": "Convertir une mesure de CTN en température et déclencher une alarme par programme.",
  "consignes": [
   "La CTN est en pont diviseur avec une résistance de 10 kΩ ; la tension est lue sur A0.",
   "Lancez le programme (onglet Programmer) et lisez la température dans le moniteur série.",
   "Faites varier la température avec le curseur : la LED (D13) s'allume au-dessus de 30 °C.",
   "Modifiez le programme pour allumer l'alarme au-dessus de 40 °C."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Valeur N lue à 25 °C :",
    "type": "nombre",
    "reponse": 512,
    "tol": 2
   },
   {
    "id": "q2",
    "texte": "Résistance de la CTN à 25 °C (Ω) :",
    "type": "nombre",
    "reponse": 10000,
    "tol": 3,
    "unite": "Ω"
   },
   {
    "id": "q3",
    "texte": "Quand la température augmente, la tension sur A0 :",
    "type": "qcm",
    "choix": [
     "augmente",
     "diminue"
    ],
    "reponse": "diminue"
   }
  ],
  "code": {
   "board": "uno",
   "source": "// Thermomètre : CTN 10 k (B = 3950) en pont avec 10 k, alarme au-dessus de 30 °C\nconst float R0 = 10000.0;\nconst float B = 3950.0;\nconst int LED = 13;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int n = analogRead(A0);\n  float rctn = R0 * n / (1023.0 - n);                         // résistance de la CTN\n  float t = 1.0 / (1.0 / 298.15 + log(rctn / R0) / B) - 273.15;   // loi de Steinhart (B)\n  Serial.print(\"N = \");\n  Serial.print(n);\n  Serial.print(\"   R = \");\n  Serial.print(rctn, 0);\n  Serial.print(\" ohms   T = \");\n  Serial.print(t, 1);\n  Serial.println(\" °C\");\n  if (t > 30) {\n    digitalWrite(LED, HIGH);\n  } else {\n    digitalWrite(LED, LOW);\n  }\n  delay(500);\n}\n"
  },
  "onglets": [
   "activite",
   "code",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0002\" ic=\"31.41906602856942\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <R x=\"96 96 96 64\" f=\"16\" wf=\"0\" maxv=\"5\"/>\n  <r x=\"96 96 96 192\" f=\"0\" r=\"10000\"/>\n  <ln x=\"96 192 144 192\" f=\"0\" te=\"A0\"/>\n  <ThermistorNTC x=\"96 192 96 288\" f=\"0\" r25=\"10000\" r50=\"3605\" mnt=\"-40\" mxt=\"150\" ps=\"0.3416\" st=\"Température\"/>\n  <g x=\"96 288 96 320\" f=\"0\"/>\n  <ExtVoltage x=\"352 96 304 96\" f=\"16\" wf=\"1\" fr=\"60\" maxv=\"5\" nm=\"D13\"/>\n  <r x=\"352 96 448 96\" f=\"0\" r=\"220\"/>\n  <LED x=\"448 96 448 192\" f=\"0\" mo=\"LED-rouge\" cr=\"1\" cg=\"0\" cb=\"0\" mbc=\"0.01\"/>\n  <g x=\"448 192 448 224\" f=\"0\"/>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "Capteurs et conditionnement"
 },
 {
  "id": "ldr",
  "titre": "Éclairage automatique (photorésistance)",
  "niveau": "1re SI / Terminale SIN",
  "duree": "45 min",
  "objectifs": "Allumer un éclairage à la tombée de la nuit à partir d'une photorésistance (LDR).",
  "consignes": [
   "La LDR est en pont diviseur avec 10 kΩ : plus il fait clair, plus sa résistance baisse et plus V(A0) augmente.",
   "Lancez le programme et baissez la luminosité avec le curseur : repérez quand la LED s'allume.",
   "Ajoutez une hystérésis dans le programme (deux seuils) pour éviter le clignotement au crépuscule."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Seuil de nuit utilisé dans le programme (valeur N) :",
    "type": "nombre",
    "reponse": 150,
    "tol": 1
   },
   {
    "id": "q2",
    "texte": "Tension sur A0 correspondant à ce seuil (V) :",
    "type": "nombre",
    "reponse": 0.73,
    "tol": 4,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Décrivez votre programme avec hystérésis :",
    "type": "texte"
   }
  ],
  "code": {
   "board": "uno",
   "source": "// Éclairage automatique : la LED s'allume quand il fait sombre\nconst int LED = 9;\nconst int SEUIL = 150;     // en dessous : il fait nuit\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int lum = analogRead(A0);\n  Serial.print(\"Luminosité (0-1023) : \");\n  Serial.println(lum);\n  if (lum < SEUIL) {\n    digitalWrite(LED, HIGH);\n  } else {\n    digitalWrite(LED, LOW);\n  }\n  delay(300);\n}\n"
  },
  "onglets": [
   "activite",
   "code",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0002\" ic=\"31.41906602856942\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <R x=\"96 96 96 64\" f=\"16\" wf=\"0\" maxv=\"5\"/>\n  <LDR x=\"96 96 96 192\" f=\"0\" ps=\"0.49510000000000004\" st=\"Luminosité\"/>\n  <ln x=\"96 192 144 192\" f=\"0\" te=\"A0\"/>\n  <r x=\"96 192 96 288\" f=\"0\" r=\"10000\"/>\n  <g x=\"96 288 96 320\" f=\"0\"/>\n  <ExtVoltage x=\"352 96 304 96\" f=\"16\" wf=\"1\" fr=\"60\" maxv=\"5\" nm=\"D9\"/>\n  <r x=\"352 96 448 96\" f=\"0\" r=\"220\"/>\n  <LED x=\"448 96 448 192\" f=\"0\" mo=\"LED-blanche\" cr=\"1\" cg=\"1\" cb=\"1\" mbc=\"0.01\"/>\n  <g x=\"448 192 448 224\" f=\"0\"/>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "Capteurs et conditionnement"
 },
 {
  "id": "commutation",
  "titre": "Transistor en commutation : commande d'un moteur",
  "niveau": "1re SI / Terminale SIN",
  "duree": "45 min",
  "objectifs": "Commander une charge de puissance (moteur 12 V) depuis une sortie Arduino.",
  "consignes": [
   "La sortie D8 (5 V) commande la base du transistor 2N2222A à travers 1 kΩ.",
   "Lancez le programme. Onglet Mesures : relevez le courant de base et le courant dans le moteur.",
   "Calculez Ib = (5 - 0,7) / Rb.",
   "Supprimez la diode 1N4007 et observez la tension aux bornes du transistor à l'arrêt du moteur."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Courant de base calculé (mA) :",
    "type": "nombre",
    "reponse": 4.3,
    "tol": 8,
    "unite": "mA"
   },
   {
    "id": "q2",
    "texte": "Rôle de la diode en parallèle sur le moteur :",
    "type": "qcm",
    "choix": [
     "protéger le transistor de la surtension à la coupure",
     "augmenter la vitesse du moteur",
     "redresser le courant"
    ],
    "reponse": "protéger le transistor de la surtension à la coupure"
   },
   {
    "id": "q3",
    "texte": "Pourquoi ne pas brancher le moteur directement sur la sortie D8 ?",
    "type": "texte"
   }
  ],
  "code": {
   "board": "uno",
   "source": "// Commande d'un moteur par transistor (sortie D8)\nconst int MOTEUR = 8;\n\nvoid setup() {\n  pinMode(MOTEUR, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(MOTEUR, HIGH);\n  Serial.println(\"Moteur en marche\");\n  delay(2000);\n  digitalWrite(MOTEUR, LOW);\n  Serial.println(\"Moteur arrêté\");\n  delay(1000);\n}\n"
  },
  "onglets": [
   "activite",
   "code",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0001\" ic=\"40.34287934927352\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <R x=\"448 96 448 64\" f=\"16\" wf=\"0\" maxv=\"12\"/>\n  <DCMotor x=\"448 96 448 192\" f=\"0\" in=\"0.005\" rs=\"30\" k=\"0.02\" kb=\"0.02\" j=\"0.0001\" b=\"0.00005\" gr=\"1\" ta=\"0\"/>\n  <w x=\"448 96 528 96\" f=\"0\"/>\n  <d x=\"528 192 528 96\" f=\"0\" mo=\"1N4007\"/>\n  <w x=\"448 192 528 192\" f=\"0\"/>\n  <t x=\"352 208 448 208\" f=\"0\" pn=\"1\" be=\"150\" mo=\"2N2222A\" vBE=\"1.2014339987106693e-8\" vBC=\"-11.999999987231194\"/>\n  <g x=\"448 224 448 256\" f=\"0\"/>\n  <r x=\"256 208 352 208\" f=\"0\" r=\"1000\"/>\n  <ExtVoltage x=\"256 208 208 208\" f=\"16\" wf=\"1\" fr=\"60\" maxv=\"5\" nm=\"D8\"/>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "Transistors, puissance, temporisation"
 },
 {
  "id": "pushpull",
  "titre": "Amplificateur push-pull (classe B)",
  "niveau": "Terminale SIN",
  "duree": "1 h",
  "objectifs": "Observer la distorsion de croisement d'un push-pull et sa correction par un AOP.",
  "consignes": [
   "En haut : push-pull simple (NPN + PNP) sur un haut-parleur de 8 Ω. En bas : même étage piloté par un AOP contre-réactionné.",
   "Premier oscilloscope : comparez Ve et Vs1. Relevez l'amplitude de Vs1 et repérez la zone où Vs1 reste à 0.",
   "Second oscilloscope : comparez Ve et Vs2. La distorsion a-t-elle disparu ?",
   "Expliquez le rôle de la contre-réaction (Vs2 ramenée sur l'entrée - de l'AOP)."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Amplitude de Vs1 (V) :",
    "type": "nombre",
    "reponse": 4.24,
    "tol": 5,
    "unite": "V"
   },
   {
    "id": "q2",
    "texte": "Largeur de la zone morte autour de 0 (tension de Ve, en V) :",
    "type": "nombre",
    "reponse": 0.7,
    "tol": 25,
    "unite": "V"
   },
   {
    "id": "q3",
    "texte": "Cette déformation s'appelle :",
    "type": "qcm",
    "choix": [
     "distorsion de croisement",
     "saturation",
     "écrêtage"
    ],
    "reponse": "distorsion de croisement"
   },
   {
    "id": "q4",
    "texte": "Amplitude de Vs2 (V) :",
    "type": "nombre",
    "reponse": 5,
    "tol": 3,
    "unite": "V"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.000005\" ic=\"10.20027730826997\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <v x=\"96 400 96 240\" f=\"0\" wf=\"1\" fr=\"1000\" maxv=\"5\"/>\n  <g x=\"96 400 96 432\" f=\"0\"/>\n  <ln x=\"96 240 48 240\" f=\"0\" te=\"Ve\"/>\n  <w x=\"96 240 192 240\" f=\"0\"/>\n  <w x=\"192 208 192 240\" f=\"0\"/>\n  <w x=\"192 240 192 272\" f=\"0\"/>\n  <t x=\"192 208 288 208\" f=\"0\" pn=\"1\" be=\"100\" mo=\"BD139\" vBE=\"0.740564823072603\" vBC=\"-9.061073738540786\"/>\n  <t x=\"192 272 288 272\" f=\"0\" pn=\"-1\" be=\"100\" mo=\"default\" vBE=\"0.740564823072603\" vBC=\"14.938926261459214\"/>\n  <R x=\"288 192 288 160\" f=\"16\" wf=\"0\" maxv=\"12\"/>\n  <R x=\"288 288 288 320\" f=\"16\" wf=\"0\" maxv=\"-12\"/>\n  <w x=\"288 224 288 240\" f=\"0\"/>\n  <w x=\"288 240 288 256\" f=\"0\"/>\n  <w x=\"288 240 352 240\" f=\"0\"/>\n  <r x=\"352 240 352 336\" f=\"0\" r=\"8\"/>\n  <g x=\"352 336 352 368\" f=\"0\"/>\n  <ln x=\"352 240 400 240\" f=\"0\" te=\"Vs1\"/>\n  <a x=\"608 224 704 224\" f=\"9\" ma=\"12\" mi=\"-12\" ga=\"100000\" vd=\"0.00003686963300220114\"/>\n  <ln x=\"608 208 560 208\" f=\"0\" te=\"Ve\"/>\n  <ln x=\"608 240 560 240\" f=\"0\" te=\"Vs2\"/>\n  <w x=\"704 224 736 224\" f=\"0\"/>\n  <w x=\"736 192 736 224\" f=\"0\"/>\n  <w x=\"736 224 736 256\" f=\"0\"/>\n  <t x=\"736 192 832 192\" f=\"0\" pn=\"1\" be=\"100\" mo=\"BD139\" vBE=\"0.7480739083874983\" vBC=\"-8.31303669978629\"/>\n  <t x=\"736 256 832 256\" f=\"0\" pn=\"-1\" be=\"100\" mo=\"default\" vBE=\"0.7480739083874983\" vBC=\"15.68696330021371\"/>\n  <R x=\"832 176 832 144\" f=\"16\" wf=\"0\" maxv=\"12\"/>\n  <R x=\"832 272 832 304\" f=\"16\" wf=\"0\" maxv=\"-12\"/>\n  <w x=\"832 208 832 224\" f=\"0\"/>\n  <w x=\"832 224 832 240\" f=\"0\"/>\n  <w x=\"832 224 896 224\" f=\"0\"/>\n  <r x=\"896 224 896 320\" f=\"0\" r=\"8\"/>\n  <g x=\"896 320 896 352\" f=\"0\"/>\n  <ln x=\"896 224 944 224\" f=\"0\" te=\"Vs2\"/>\n  <o en=\"2\" sp=\"32\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"10\"/>\n    <p v=\"3\" sc=\"0.00625\"/>\n    <p e=\"15\" v=\"0\" sc=\"10\"/>\n    <p e=\"15\" v=\"3\" sc=\"0.00625\"/>\n  </o>\n  <o en=\"2\" sp=\"32\" f=\"x3\" p=\"1\">\n    <p v=\"0\" sc=\"10\"/>\n    <p v=\"3\" sc=\"0.00625\"/>\n    <p e=\"31\" v=\"0\" sc=\"10\"/>\n    <p e=\"31\" v=\"3\" sc=\"0.00625\"/>\n  </o>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "Transistors, puissance, temporisation"
 },
 {
  "id": "ne555",
  "titre": "NE555 en astable (clignotant)",
  "niveau": "1re SI / Terminale SIN",
  "duree": "45 min",
  "objectifs": "Calculer et mesurer la fréquence et le rapport cyclique d'un NE555 monté en astable.",
  "consignes": [
   "R1 = 1 kΩ, R2 = 10 kΩ, C = 10 µF, alimentation 9 V.",
   "Calculez f = 1,44 / ((R1 + 2 R2) C) et le rapport cyclique α = (R1 + R2) / (R1 + 2 R2).",
   "Observez à l'oscilloscope Vc (entre 3 et 6 V) et la sortie Vs. Mesurez la période avec l'onglet Mesures (courbes).",
   "Modifiez R2 pour faire clignoter la LED deux fois plus vite."
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "Fréquence calculée (Hz) :",
    "type": "nombre",
    "reponse": 6.86,
    "tol": 4,
    "unite": "Hz"
   },
   {
    "id": "q2",
    "texte": "Rapport cyclique calculé (%) :",
    "type": "nombre",
    "reponse": 52.4,
    "tol": 3,
    "unite": "%"
   },
   {
    "id": "q3",
    "texte": "Tension maximale de Vc (V) :",
    "type": "nombre",
    "reponse": 6,
    "tol": 3,
    "unite": "V"
   },
   {
    "id": "q4",
    "texte": "Nouvelle valeur de R2 pour doubler la fréquence (kΩ) :",
    "type": "nombre",
    "reponse": 4.75,
    "tol": 10,
    "unite": "kΩ"
   }
  ],
  "onglets": [
   "activite",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0001\" ic=\"61.195984441989225\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <Timer x=\"256 128 352 128\" f=\"6\"/>\n  <R x=\"320 96 320 64\" f=\"16\" wf=\"0\" maxv=\"9\"/>\n  <R x=\"384 160 384 128\" f=\"16\" wf=\"0\" maxv=\"9\"/>\n  <g x=\"352 288 352 320\" f=\"0\"/>\n  <c x=\"320 288 320 352\" f=\"0\" c=\"1e-8\" iv=\"0\" sr=\"0\" vd=\"6\"/>\n  <g x=\"320 352 320 384\" f=\"0\"/>\n  <R x=\"160 96 160 64\" f=\"16\" wf=\"0\" maxv=\"9\"/>\n  <r x=\"160 96 160 160\" f=\"0\" r=\"1000\"/>\n  <w x=\"160 160 256 160\" f=\"0\"/>\n  <r x=\"160 160 160 240\" f=\"0\" r=\"10000\"/>\n  <w x=\"256 224 224 224\" f=\"0\"/>\n  <w x=\"224 224 224 240\" f=\"0\"/>\n  <w x=\"224 240 224 256\" f=\"0\"/>\n  <w x=\"224 256 256 256\" f=\"0\"/>\n  <w x=\"160 240 224 240\" f=\"0\"/>\n  <c x=\"160 240 160 352\" f=\"0\" c=\"0.00001\" iv=\"0\" sr=\"0\" vd=\"4.243673040187504\"/>\n  <g x=\"160 352 160 384\" f=\"0\"/>\n  <ln x=\"160 240 112 240\" f=\"0\" te=\"Vc\"/>\n  <w x=\"384 192 448 192\" f=\"0\"/>\n  <r x=\"448 192 448 288\" f=\"0\" r=\"470\"/>\n  <LED x=\"448 288 448 384\" f=\"0\" mo=\"LED-rouge\" cr=\"1\" cg=\"0\" cb=\"0\" mbc=\"0.01\"/>\n  <g x=\"448 384 448 416\" f=\"0\"/>\n  <ln x=\"448 192 496 192\" f=\"0\" te=\"Vs\"/>\n  <o en=\"17\" sp=\"2048\" f=\"x3\" p=\"0\">\n    <p v=\"0\" sc=\"10\"/>\n    <p v=\"3\" sc=\"0.1\"/>\n    <p e=\"22\" v=\"0\" sc=\"10\"/>\n    <p e=\"22\" v=\"3\" sc=\"0.1\"/>\n  </o>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "Transistors, puissance, temporisation"
 },
 {
  "id": "ponth",
  "titre": "Pont en H : sens de rotation d'un moteur",
  "niveau": "Terminale SIN",
  "duree": "1 h",
  "objectifs": "Inverser le sens de rotation d'un moteur à courant continu avec quatre transistors commandés par un Arduino.",
  "consignes": [
   "Chaque bras du pont comporte un PNP (en haut) et un NPN (en bas) commandés par la même broche (D5 ou D6).",
   "Lancez le programme. Onglet Mesures : suivez le courant dans le moteur I(MCC1) pendant les phases sens 1, arrêt et sens 2.",
   "Complétez la table de vérité : D5, D6 → sens du courant dans le moteur.",
   "Que se passerait-il si le PNP et le NPN d'un même bras conduisaient en même temps ?"
  ],
  "questions": [
   {
    "id": "q1",
    "texte": "D5 = 1 et D6 = 0 : le courant dans le moteur est :",
    "type": "qcm",
    "choix": [
     "positif",
     "négatif",
     "nul"
    ],
    "reponse": "négatif"
   },
   {
    "id": "q2",
    "texte": "D5 = 0 et D6 = 0 : le moteur est :",
    "type": "qcm",
    "choix": [
     "en rotation",
     "à l'arrêt (freiné)"
    ],
    "reponse": "à l'arrêt (freiné)"
   },
   {
    "id": "q3",
    "texte": "Risque si les deux transistors d'un même bras conduisent :",
    "type": "texte"
   }
  ],
  "code": {
   "board": "uno",
   "source": "// Pont en H : sens de rotation commandé par D5 et D6\nconst int IN1 = 5;\nconst int IN2 = 6;\n\nvoid sens1()   { digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);  }\nvoid sens2()   { digitalWrite(IN1, LOW);  digitalWrite(IN2, HIGH); }\nvoid arreter() { digitalWrite(IN1, LOW);  digitalWrite(IN2, LOW);  }\n\nvoid setup() {\n  pinMode(IN1, OUTPUT);\n  pinMode(IN2, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  Serial.println(\"Sens 1\");\n  sens1();\n  delay(2000);\n  Serial.println(\"Arrêt\");\n  arreter();\n  delay(1000);\n  Serial.println(\"Sens 2\");\n  sens2();\n  delay(2000);\n  Serial.println(\"Arrêt\");\n  arreter();\n  delay(1000);\n}\n"
  },
  "onglets": [
   "activite",
   "code",
   "mesures",
   "composants"
  ],
  "circuit": "<cir f=\"1\" ts=\"0.0001\" ic=\"40.34287934927352\" cb=\"50\" pb=\"50\" vr=\"5\" mts=\"5e-11\">\n  <t x=\"224 144 320 144\" f=\"0\" pn=\"-1\" be=\"100\" mo=\"BC557B\" vBE=\"-0.7102016949039296\" vBC=\"-0.692273443045976\"/>\n  <R x=\"320 128 320 96\" f=\"16\" wf=\"0\" maxv=\"5\"/>\n  <t x=\"224 240 320 240\" f=\"0\" pn=\"1\" be=\"150\" mo=\"2N2222A\" vBE=\"4.9964117430938586e-9\" vBC=\"-4.982071743145634\"/>\n  <g x=\"320 256 320 288\" f=\"0\"/>\n  <w x=\"320 160 320 192\" f=\"0\"/>\n  <w x=\"320 192 320 224\" f=\"0\"/>\n  <r x=\"128 144 224 144\" f=\"0\" r=\"1000\"/>\n  <r x=\"128 240 224 240\" f=\"0\" r=\"1000\"/>\n  <w x=\"128 144 128 192\" f=\"0\"/>\n  <w x=\"128 192 128 240\" f=\"0\"/>\n  <ExtVoltage x=\"128 192 80 192\" f=\"16\" wf=\"1\" fr=\"60\" maxv=\"5\" nm=\"D5\"/>\n  <t x=\"544 144 640 144\" f=\"0\" pn=\"-1\" be=\"100\" mo=\"BC557B\" vBE=\"-0.7102016949039296\" vBC=\"-0.692273443045976\"/>\n  <R x=\"640 128 640 96\" f=\"16\" wf=\"0\" maxv=\"5\"/>\n  <t x=\"544 240 640 240\" f=\"0\" pn=\"1\" be=\"150\" mo=\"2N2222A\" vBE=\"4.9964117430938586e-9\" vBC=\"-4.982071743145634\"/>\n  <g x=\"640 256 640 288\" f=\"0\"/>\n  <w x=\"640 160 640 192\" f=\"0\"/>\n  <w x=\"640 192 640 224\" f=\"0\"/>\n  <r x=\"448 144 544 144\" f=\"0\" r=\"1000\"/>\n  <r x=\"448 240 544 240\" f=\"0\" r=\"1000\"/>\n  <w x=\"448 144 448 192\" f=\"0\"/>\n  <w x=\"448 192 448 240\" f=\"0\"/>\n  <ExtVoltage x=\"448 192 400 192\" f=\"16\" wf=\"1\" fr=\"60\" maxv=\"5\" nm=\"D6\"/>\n  <w x=\"320 192 384 192\" f=\"0\"/>\n  <w x=\"384 192 384 320\" f=\"0\"/>\n  <w x=\"384 320 480 320\" f=\"0\"/>\n  <DCMotor x=\"480 320 576 320\" f=\"0\" in=\"0.005\" rs=\"10\" k=\"0.02\" kb=\"0.02\" j=\"0.0001\" b=\"0.00005\" gr=\"1\" ta=\"0\"/>\n  <w x=\"576 320 704 320\" f=\"0\"/>\n  <w x=\"704 320 704 192\" f=\"0\"/>\n  <w x=\"704 192 640 192\" f=\"0\"/>\n</cir>\n",
  "editable": true,
  "allowed": null,
  "categorie": "Transistors, puissance, temporisation"
 },
{
 "id": "tri-direct",
 "titre": "Démarrage direct d'un moteur asynchrone triphasé",
 "niveau": "Terminale STI2D (EE / ITEC)",
 "duree": "1 h",
 "objectifs": "Comprendre le rôle de chaque appareil d'un départ moteur (sectionneur, contacteur, relais thermique) et le circuit de commande marche/arrêt avec auto-maintien.",
 "consignes": [
  "Repérez le **circuit de puissance** (à gauche : réseau, Q1, KM1, F2, M1) et le **circuit de commande** en 230 V (à droite : F2, S1, S2, bobine KM1).",
  "Lancez la simulation puis **maintenez le clic** sur le bouton marche S2 une seconde. Relâchez : le moteur reste alimenté.",
  "Attendez la fin du démarrage. Survolez le moteur M1 pour lire sa vitesse et son glissement ; l'ampèremètre A1 indique le courant en ligne.",
  "Arrêtez le moteur avec S1 (arrêt).",
  "Simulez un **rotor bloqué** : double-cliquez sur M1, réglez le couple résistant à 100 N·m, puis redémarrez avec S2. Observez l'échauffement de F2 (survol) jusqu'au déclenchement."
 ],
 "questions": [
  {
   "id": "q1",
   "texte": "Intensité du courant en ligne en régime établi (lue sur A1) :",
   "type": "nombre",
   "reponse": 2.53,
   "tol": 5,
   "unite": "A"
  },
  {
   "id": "q2",
   "texte": "Vitesse de rotation du moteur en régime établi :",
   "type": "nombre",
   "reponse": 1462,
   "tol": 2,
   "unite": "tr/min"
  },
  {
   "id": "q3",
   "texte": "Glissement du moteur en régime établi :",
   "type": "nombre",
   "reponse": 2.5,
   "tol": 20,
   "unite": "%"
  },
  {
   "id": "q4",
   "texte": "Rôle du contact KM1 placé en parallèle sur S2 :",
   "type": "qcm",
   "choix": [
    "assurer l'auto-maintien de la bobine KM1",
    "protéger le moteur contre les surcharges",
    "arrêter le moteur"
   ],
   "reponse": "assurer l'auto-maintien de la bobine KM1"
  },
  {
   "id": "q5",
   "texte": "Les bornes U2, V2 et W2 du moteur sont reliées entre elles : le moteur est couplé en…",
   "type": "qcm",
   "choix": [
    "étoile",
    "triangle"
   ],
   "reponse": "étoile"
  },
  {
   "id": "q6",
   "texte": "Rotor bloqué : quel appareil coupe l'alimentation du moteur ?",
   "type": "qcm",
   "choix": [
    "le relais thermique F2 (son contact 95-96 s'ouvre)",
    "les fusibles du sectionneur Q1",
    "le bouton S1"
   ],
   "reponse": "le relais thermique F2 (son contact 95-96 s'ouvre)"
  }
 ],
 "circuit": "<cir f=\"1\" ts=\"0.00002\" ic=\"20\" cb=\"50\" pb=\"50\" vr=\"300\" mts=\"5e-11\">\n  <Reseau3 x=\"96 144 96 144\" f=\"0\" vs=\"230\" fr=\"50\" nt=\"1\"/>\n  <w x=\"96 144 96 176\" f=\"0\"/>\n  <w x=\"128 144 128 176\" f=\"0\"/>\n  <w x=\"160 144 160 176\" f=\"0\"/>\n  <Sectionneur x=\"96 176 96 176\" f=\"0\" np=\"3\" in=\"4\" am=\"1\" ma=\"true\"/>\n  <w x=\"96 272 96 304\" f=\"0\"/>\n  <w x=\"128 272 128 304\" f=\"0\"/>\n  <w x=\"160 272 160 304\" f=\"0\"/>\n  <ContactPuissance x=\"96 304 96 304\" f=\"0\" np=\"3\" lb=\"KM1\"/>\n  <w x=\"96 400 96 432\" f=\"0\"/>\n  <w x=\"128 400 128 432\" f=\"0\"/>\n  <w x=\"160 400 160 432\" f=\"0\"/>\n  <RelaisThermique x=\"96 432 96 432\" f=\"0\" np=\"3\" ir=\"2.8\" cl=\"10\" lb=\"F2\"/>\n  <Ammeter x=\"96 528 96 576\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <w x=\"96 576 96 624\" f=\"0\"/>\n  <w x=\"128 528 128 624\" f=\"0\"/>\n  <w x=\"160 528 160 624\" f=\"0\"/>\n  <ThreePhaseMotor x=\"128 624 128 752\" f=\"0\" rs=\"3.5\" rr=\"2.4\" ls=\"0.6\" lr=\"0.6\" lm=\"0.585\" b=\"0.0005\" j=\"0.02\" tr=\"10\"/>\n  <w x=\"96 752 128 752\" f=\"0\"/>\n  <w x=\"128 752 160 752\" f=\"0\"/>\n  <w x=\"160 272 336 272\" f=\"0\"/>\n  <RelayContact x=\"336 272 336 336\" f=\"6\" lb=\"F2\"/>\n  <s x=\"336 336 336 400\" f=\"0\" mm=\"true\"/>\n  <s x=\"336 400 336 464\" f=\"0\" p=\"1\" mm=\"true\"/>\n  <w x=\"336 400 416 400\" f=\"0\"/>\n  <RelayContact x=\"416 400 416 464\" f=\"4\" lb=\"KM1\"/>\n  <w x=\"416 464 336 464\" f=\"0\"/>\n  <RelayCoil x=\"336 464 336 560\" f=\"0\" lb=\"KM1\" in=\"5\" cr=\"2000\" oc=\"0.05\" ofc=\"0.03\" swt=\"0.01\" tp=\"0\"/>\n  <w x=\"336 560 496 560\" f=\"0\"/>\n  <w x=\"192 144 496 144\" f=\"0\"/>\n  <w x=\"496 144 496 560\" f=\"0\"/>\n</cir>",
 "allowed": null,
 "editable": true,
 "onglets": [
  "activite",
  "composants",
  "mesures"
 ],
 "categorie": "Électrotechnique : triphasé"
},
{
 "id": "tri-inversion",
 "titre": "Inversion du sens de marche d'un moteur triphasé",
 "niveau": "Terminale STI2D (EE / ITEC)",
 "duree": "1 h",
 "objectifs": "Comprendre comment on inverse le sens de rotation d'un moteur asynchrone triphasé et pourquoi les deux contacteurs doivent être verrouillés.",
 "consignes": [
  "Observez le circuit de puissance : KM1 alimente le moteur dans le sens 1, KM2 dans le sens 2.",
  "Lancez la simulation et démarrez le moteur dans le sens 1 avec S2 (maintenir le clic une seconde). Survolez M1 : le sens de rotation est indiqué.",
  "Moteur en marche, appuyez sur S3 (sens 2). Observez KM1 et KM2.",
  "Arrêtez avec S1, puis démarrez dans le sens 2 avec S3. Relevez la vitesse."
 ],
 "questions": [
  {
   "id": "q1",
   "texte": "Quelles phases sont permutées par le contacteur KM2 ?",
   "type": "qcm",
   "choix": [
    "L1 et L3",
    "L1 et L2",
    "les trois phases"
   ],
   "reponse": "L1 et L3"
  },
  {
   "id": "q2",
   "texte": "Moteur en marche dans le sens 1, on appuie sur S3 : que se passe-t-il ?",
   "type": "qcm",
   "choix": [
    "rien : le contact NF de KM1 empêche KM2 de s'enclencher",
    "le moteur s'inverse immédiatement",
    "un court-circuit se produit entre phases"
   ],
   "reponse": "rien : le contact NF de KM1 empêche KM2 de s'enclencher"
  },
  {
   "id": "q3",
   "texte": "Pourquoi verrouiller électriquement KM1 et KM2 ?",
   "type": "qcm",
   "choix": [
    "pour éviter un court-circuit entre phases si les deux contacteurs se fermaient ensemble",
    "pour réduire le courant de démarrage",
    "pour protéger le moteur contre les surcharges"
   ],
   "reponse": "pour éviter un court-circuit entre phases si les deux contacteurs se fermaient ensemble"
  },
  {
   "id": "q4",
   "texte": "Vitesse de rotation dans le sens 2 :",
   "type": "nombre",
   "reponse": 1462,
   "tol": 2,
   "unite": "tr/min"
  },
  {
   "id": "q5",
   "texte": "Intensité du courant en ligne dans le sens 2 (A1) :",
   "type": "nombre",
   "reponse": 2.53,
   "tol": 5,
   "unite": "A"
  }
 ],
 "circuit": "<cir f=\"1\" ts=\"0.00002\" ic=\"20\" cb=\"50\" pb=\"50\" vr=\"300\" mts=\"5e-11\">\n  <Reseau3 x=\"96 144 96 144\" f=\"0\" vs=\"230\" fr=\"50\" nt=\"1\"/>\n  <w x=\"96 144 96 176\" f=\"0\"/>\n  <w x=\"128 144 128 176\" f=\"0\"/>\n  <w x=\"160 144 160 176\" f=\"0\"/>\n  <Sectionneur x=\"96 176 96 176\" f=\"0\" np=\"3\" in=\"4\" am=\"1\" ma=\"true\"/>\n  <w x=\"96 272 96 288\" f=\"0\"/>\n  <w x=\"96 288 96 336\" f=\"0\"/>\n  <w x=\"96 288 224 288\" f=\"0\"/>\n  <w x=\"224 288 224 336\" f=\"0\"/>\n  <w x=\"128 272 128 304\" f=\"0\"/>\n  <w x=\"128 304 128 336\" f=\"0\"/>\n  <w x=\"128 304 256 304\" f=\"0\"/>\n  <w x=\"256 304 256 336\" f=\"0\"/>\n  <w x=\"160 272 160 320\" f=\"0\"/>\n  <w x=\"160 320 160 336\" f=\"0\"/>\n  <w x=\"160 320 288 320\" f=\"0\"/>\n  <w x=\"288 320 288 336\" f=\"0\"/>\n  <ContactPuissance x=\"96 336 96 336\" f=\"0\" np=\"3\" lb=\"KM1\"/>\n  <ContactPuissance x=\"224 336 224 336\" f=\"0\" np=\"3\" lb=\"KM2\"/>\n  <w x=\"96 432 96 448\" f=\"0\"/>\n  <w x=\"96 448 96 496\" f=\"0\"/>\n  <w x=\"128 432 128 464\" f=\"0\"/>\n  <w x=\"128 464 128 496\" f=\"0\"/>\n  <w x=\"160 432 160 480\" f=\"0\"/>\n  <w x=\"160 480 160 496\" f=\"0\"/>\n  <w x=\"224 432 224 480\" f=\"0\"/>\n  <w x=\"224 480 160 480\" f=\"0\"/>\n  <w x=\"256 432 256 464\" f=\"0\"/>\n  <w x=\"256 464 128 464\" f=\"0\"/>\n  <w x=\"288 432 288 448\" f=\"0\"/>\n  <w x=\"288 448 96 448\" f=\"0\"/>\n  <RelaisThermique x=\"96 496 96 496\" f=\"0\" np=\"3\" ir=\"2.8\" cl=\"10\" lb=\"F2\"/>\n  <Ammeter x=\"96 592 96 640\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <w x=\"96 640 96 688\" f=\"0\"/>\n  <w x=\"128 592 128 688\" f=\"0\"/>\n  <w x=\"160 592 160 688\" f=\"0\"/>\n  <ThreePhaseMotor x=\"128 688 128 816\" f=\"0\" rs=\"3.5\" rr=\"2.4\" ls=\"0.6\" lr=\"0.6\" lm=\"0.585\" b=\"0.0005\" j=\"0.02\" tr=\"10\"/>\n  <w x=\"96 816 128 816\" f=\"0\"/>\n  <w x=\"128 816 160 816\" f=\"0\"/>\n  <w x=\"160 272 160 256\" f=\"0\"/>\n  <w x=\"160 256 400 256\" f=\"0\"/>\n  <RelayContact x=\"400 256 400 320\" f=\"6\" lb=\"F2\"/>\n  <s x=\"400 320 400 384\" f=\"0\" mm=\"true\"/>\n  <w x=\"400 384 400 400\" f=\"0\"/>\n  <s x=\"400 400 400 464\" f=\"0\" p=\"1\" mm=\"true\"/>\n  <w x=\"400 400 464 400\" f=\"0\"/>\n  <RelayContact x=\"464 400 464 464\" f=\"4\" lb=\"KM1\"/>\n  <w x=\"464 464 400 464\" f=\"0\"/>\n  <RelayContact x=\"400 464 400 528\" f=\"6\" lb=\"KM2\"/>\n  <RelayCoil x=\"400 528 400 624\" f=\"0\" lb=\"KM1\" in=\"5\" cr=\"2000\" oc=\"0.05\" ofc=\"0.03\" swt=\"0.01\" tp=\"0\"/>\n  <w x=\"400 384 560 384\" f=\"0\"/>\n  <w x=\"560 384 560 400\" f=\"0\"/>\n  <s x=\"560 400 560 464\" f=\"0\" p=\"1\" mm=\"true\"/>\n  <w x=\"560 400 624 400\" f=\"0\"/>\n  <RelayContact x=\"624 400 624 464\" f=\"4\" lb=\"KM2\"/>\n  <w x=\"624 464 560 464\" f=\"0\"/>\n  <RelayContact x=\"560 464 560 528\" f=\"6\" lb=\"KM1\"/>\n  <RelayCoil x=\"560 528 560 624\" f=\"0\" lb=\"KM2\" in=\"5\" cr=\"2000\" oc=\"0.05\" ofc=\"0.03\" swt=\"0.01\" tp=\"0\"/>\n  <w x=\"400 624 560 624\" f=\"0\"/>\n  <w x=\"560 624 720 624\" f=\"0\"/>\n  <w x=\"192 144 720 144\" f=\"0\"/>\n  <w x=\"720 144 720 624\" f=\"0\"/>\n</cir>",
 "allowed": null,
 "editable": true,
 "onglets": [
  "activite",
  "composants",
  "mesures"
 ],
 "categorie": "Électrotechnique : triphasé"
},
{
 "id": "tri-etoile-triangle",
 "titre": "Démarrage étoile-triangle",
 "niveau": "Terminale STI2D (EE)",
 "duree": "1 h 30",
 "objectifs": "Analyser un démarrage étoile-triangle : séquence des contacteurs, rôle de la temporisation, réduction du courant de démarrage.",
 "consignes": [
  "Le moteur (400/690 V) est prévu pour fonctionner en **triangle** sur ce réseau 230/400 V. KM2 réalise le couplage étoile, KM3 le couplage triangle, KA1 est un relais temporisé.",
  "Lancez la simulation et démarrez avec S2 (maintenir le clic une seconde). Observez l'ordre de fermeture des contacteurs.",
  "Pendant la phase étoile, relevez la vitesse de M1 (survol) juste avant le passage en triangle.",
  "En régime établi (triangle), relevez le courant en ligne (A1) et le courant dans un enroulement (survol de M1)."
 ],
 "questions": [
  {
   "id": "q1",
   "texte": "Pendant le démarrage, quel contacteur réalise le couplage étoile ?",
   "type": "qcm",
   "choix": [
    "KM2",
    "KM3",
    "KM1"
   ],
   "reponse": "KM2"
  },
  {
   "id": "q2",
   "texte": "Durée de la phase étoile (réglage de KA1) :",
   "type": "nombre",
   "reponse": 1.5,
   "tol": 10,
   "unite": "s"
  },
  {
   "id": "q3",
   "texte": "Vitesse en fin de phase étoile :",
   "type": "nombre",
   "reponse": 1373,
   "tol": 3,
   "unite": "tr/min"
  },
  {
   "id": "q4",
   "texte": "Courant en ligne en régime établi (triangle) :",
   "type": "nombre",
   "reponse": 2.53,
   "tol": 5,
   "unite": "A"
  },
  {
   "id": "q5",
   "texte": "Courant dans un enroulement en triangle :",
   "type": "nombre",
   "reponse": 1.46,
   "tol": 5,
   "unite": "A"
  },
  {
   "id": "q6",
   "texte": "Par rapport à un démarrage direct en triangle, le courant de démarrage en étoile est…",
   "type": "qcm",
   "choix": [
    "divisé par 3",
    "divisé par √3",
    "identique"
   ],
   "reponse": "divisé par 3"
  },
  {
   "id": "q7",
   "texte": "Pourquoi KM2 et KM3 sont-ils verrouillés (contacts NF croisés) ?",
   "type": "qcm",
   "choix": [
    "fermés ensemble, ils mettraient les phases en court-circuit",
    "pour que le moteur démarre plus vite",
    "pour économiser de l'énergie"
   ],
   "reponse": "fermés ensemble, ils mettraient les phases en court-circuit"
  }
 ],
 "circuit": "<cir f=\"1\" ts=\"0.00002\" ic=\"20\" cb=\"50\" pb=\"50\" vr=\"300\" mts=\"5e-11\">\n  <Reseau3 x=\"96 144 96 144\" f=\"0\" vs=\"230\" fr=\"50\" nt=\"1\"/>\n  <w x=\"96 144 96 176\" f=\"0\"/>\n  <w x=\"128 144 128 176\" f=\"0\"/>\n  <w x=\"160 144 160 176\" f=\"0\"/>\n  <Sectionneur x=\"96 176 96 176\" f=\"0\" np=\"3\" in=\"4\" am=\"1\" ma=\"true\"/>\n  <w x=\"96 272 96 304\" f=\"0\"/>\n  <w x=\"128 272 128 304\" f=\"0\"/>\n  <w x=\"160 272 160 304\" f=\"0\"/>\n  <ContactPuissance x=\"96 304 96 304\" f=\"0\" np=\"3\" lb=\"KM1\"/>\n  <w x=\"96 400 96 432\" f=\"0\"/>\n  <w x=\"128 400 128 432\" f=\"0\"/>\n  <w x=\"160 400 160 432\" f=\"0\"/>\n  <RelaisThermique x=\"96 432 96 432\" f=\"0\" np=\"3\" ir=\"2.8\" cl=\"10\" lb=\"F2\"/>\n  <Ammeter x=\"96 528 96 576\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <w x=\"96 576 96 608\" f=\"0\"/>\n  <w x=\"96 608 96 688\" f=\"0\"/>\n  <w x=\"128 528 128 640\" f=\"0\"/>\n  <w x=\"128 640 128 688\" f=\"0\"/>\n  <w x=\"160 528 160 624\" f=\"0\"/>\n  <w x=\"160 624 160 688\" f=\"0\"/>\n  <ThreePhaseMotor x=\"128 688 128 816\" f=\"0\" rs=\"10.5\" rr=\"7.2\" ls=\"1.8\" lr=\"1.8\" lm=\"1.755\" b=\"0.0005\" j=\"0.02\" tr=\"10\"/>\n  <w x=\"96 816 96 832\" f=\"0\"/>\n  <w x=\"96 832 96 880\" f=\"0\"/>\n  <w x=\"96 832 256 832\" f=\"0\"/>\n  <w x=\"256 832 256 880\" f=\"0\"/>\n  <w x=\"128 816 128 848\" f=\"0\"/>\n  <w x=\"128 848 128 880\" f=\"0\"/>\n  <w x=\"128 848 288 848\" f=\"0\"/>\n  <w x=\"288 848 288 880\" f=\"0\"/>\n  <w x=\"160 816 160 864\" f=\"0\"/>\n  <w x=\"160 864 160 880\" f=\"0\"/>\n  <w x=\"160 864 320 864\" f=\"0\"/>\n  <w x=\"320 864 320 880\" f=\"0\"/>\n  <ContactPuissance x=\"96 880 96 880\" f=\"0\" np=\"3\" lb=\"KM2\"/>\n  <w x=\"96 976 128 976\" f=\"0\"/>\n  <w x=\"128 976 160 976\" f=\"0\"/>\n  <ContactPuissance x=\"256 880 256 880\" f=\"0\" np=\"3\" lb=\"KM3\"/>\n  <w x=\"256 976 256 1008\" f=\"0\"/>\n  <w x=\"256 1008 384 1008\" f=\"0\"/>\n  <w x=\"384 1008 384 608\" f=\"0\"/>\n  <w x=\"384 608 96 608\" f=\"0\"/>\n  <w x=\"288 976 288 1024\" f=\"0\"/>\n  <w x=\"288 1024 416 1024\" f=\"0\"/>\n  <w x=\"416 1024 416 624\" f=\"0\"/>\n  <w x=\"416 624 160 624\" f=\"0\"/>\n  <w x=\"320 976 320 1040\" f=\"0\"/>\n  <w x=\"320 1040 448 1040\" f=\"0\"/>\n  <w x=\"448 1040 448 640\" f=\"0\"/>\n  <w x=\"448 640 128 640\" f=\"0\"/>\n  <w x=\"160 272 160 256\" f=\"0\"/>\n  <w x=\"160 256 512 256\" f=\"0\"/>\n  <RelayContact x=\"512 256 512 320\" f=\"6\" lb=\"F2\"/>\n  <s x=\"512 320 512 384\" f=\"0\" mm=\"true\"/>\n  <s x=\"512 384 512 448\" f=\"0\" p=\"1\" mm=\"true\"/>\n  <w x=\"512 384 576 384\" f=\"0\"/>\n  <RelayContact x=\"576 384 576 448\" f=\"4\" lb=\"KM1\"/>\n  <w x=\"576 448 512 448\" f=\"0\"/>\n  <RelayCoil x=\"512 480 512 576\" f=\"0\" lb=\"KM1\" in=\"5\" cr=\"2000\" oc=\"0.05\" ofc=\"0.03\" swt=\"0.01\" tp=\"0\"/>\n  <w x=\"512 448 512 480\" f=\"0\"/>\n  <w x=\"512 576 512 688\" f=\"0\"/>\n  <w x=\"576 448 640 448\" f=\"0\"/>\n  <w x=\"640 448 640 480\" f=\"0\"/>\n  <RelayCoil x=\"640 480 640 576\" f=\"0\" lb=\"KA1\" in=\"5\" cr=\"2000\" oc=\"0.05\" ofc=\"0.03\" swt=\"1.5\" tp=\"1\"/>\n  <w x=\"640 576 640 688\" f=\"0\"/>\n  <w x=\"640 448 768 448\" f=\"0\"/>\n  <w x=\"768 448 768 464\" f=\"0\"/>\n  <RelayContact x=\"768 464 768 528\" f=\"6\" lb=\"KA1\"/>\n  <RelayContact x=\"768 528 768 592\" f=\"6\" lb=\"KM3\"/>\n  <RelayCoil x=\"768 592 768 656\" f=\"0\" lb=\"KM2\" in=\"5\" cr=\"2000\" oc=\"0.05\" ofc=\"0.03\" swt=\"0.01\" tp=\"0\"/>\n  <w x=\"768 656 768 688\" f=\"0\"/>\n  <w x=\"768 448 896 448\" f=\"0\"/>\n  <w x=\"896 448 896 464\" f=\"0\"/>\n  <RelayContact x=\"896 464 896 528\" f=\"4\" lb=\"KA1\"/>\n  <RelayContact x=\"896 528 896 592\" f=\"6\" lb=\"KM2\"/>\n  <RelayCoil x=\"896 592 896 656\" f=\"0\" lb=\"KM3\" in=\"5\" cr=\"2000\" oc=\"0.05\" ofc=\"0.03\" swt=\"0.01\" tp=\"0\"/>\n  <w x=\"896 656 896 688\" f=\"0\"/>\n  <w x=\"512 688 640 688\" f=\"0\"/>\n  <w x=\"640 688 768 688\" f=\"0\"/>\n  <w x=\"768 688 896 688\" f=\"0\"/>\n  <w x=\"896 688 960 688\" f=\"0\"/>\n  <w x=\"192 144 960 144\" f=\"0\"/>\n  <w x=\"960 144 960 688\" f=\"0\"/>\n</cir>",
 "allowed": null,
 "editable": true,
 "onglets": [
  "activite",
  "composants",
  "mesures"
 ],
 "categorie": "Électrotechnique : triphasé"
},
{
 "id": "tri-recepteurs",
 "titre": "Récepteurs triphasés : couplage étoile et triangle",
 "niveau": "1re / Terminale STI2D",
 "duree": "1 h",
 "objectifs": "Mesurer tensions simples et composées, courants en ligne et dans les récepteurs, et comparer les puissances absorbées en étoile et en triangle.",
 "consignes": [
  "Le réseau 230/400 V alimente deux récepteurs identiques (trois résistances de 230 Ω) : à gauche en **étoile** avec neutre, à droite en **triangle**.",
  "Lancez la simulation. Relevez la tension simple V (V1, entre L1 et N) et la tension composée U (V2, entre L1 et L2).",
  "Relevez les courants en ligne des deux couplages et le courant dans le neutre.",
  "Déséquilibrez l'étoile : remplacez la résistance de la phase L3 par 115 Ω et relevez le nouveau courant de neutre."
 ],
 "questions": [
  {
   "id": "q1",
   "texte": "Tension simple V :",
   "type": "nombre",
   "reponse": 230,
   "tol": 2,
   "unite": "V"
  },
  {
   "id": "q2",
   "texte": "Tension composée U :",
   "type": "nombre",
   "reponse": 400,
   "tol": 2,
   "unite": "V"
  },
  {
   "id": "q3",
   "texte": "Courant en ligne, couplage étoile :",
   "type": "nombre",
   "reponse": 1,
   "tol": 3,
   "unite": "A"
  },
  {
   "id": "q4",
   "texte": "Courant en ligne, couplage triangle :",
   "type": "nombre",
   "reponse": 3,
   "tol": 3,
   "unite": "A"
  },
  {
   "id": "q5",
   "texte": "Courant J dans une résistance du triangle (calcul : U / R) :",
   "type": "nombre",
   "reponse": 1.73,
   "tol": 3,
   "unite": "A"
  },
  {
   "id": "q6",
   "texte": "Puissance absorbée en étoile (P = 3 V I) :",
   "type": "nombre",
   "reponse": 690,
   "tol": 3,
   "unite": "W"
  },
  {
   "id": "q7",
   "texte": "Puissance absorbée en triangle :",
   "type": "nombre",
   "reponse": 2070,
   "tol": 3,
   "unite": "W"
  },
  {
   "id": "q8",
   "texte": "Courant de neutre après le déséquilibre (L3 à 115 Ω) :",
   "type": "nombre",
   "reponse": 1,
   "tol": 5,
   "unite": "A"
  },
  {
   "id": "q9",
   "texte": "Pour un même récepteur, passer d'étoile en triangle multiplie la puissance par…",
   "type": "qcm",
   "choix": [
    "3",
    "√3",
    "2"
   ],
   "reponse": "3"
  }
 ],
 "circuit": "<cir f=\"1\" ts=\"0.00002\" ic=\"40\" cb=\"50\" pb=\"50\" vr=\"300\" mts=\"5e-11\">\n  <Reseau3 x=\"96 144 96 144\" f=\"0\" vs=\"230\" fr=\"50\" nt=\"1\"/>\n  <w x=\"96 144 96 208\" f=\"0\"/>\n  <w x=\"96 208 256 208\" f=\"0\"/>\n  <w x=\"256 208 288 208\" f=\"0\"/>\n  <w x=\"288 208 352 208\" f=\"0\"/>\n  <w x=\"352 208 656 208\" f=\"0\"/>\n  <w x=\"656 208 880 208\" f=\"0\"/>\n  <w x=\"128 144 128 240\" f=\"0\"/>\n  <w x=\"128 240 288 240\" f=\"0\"/>\n  <w x=\"288 240 416 240\" f=\"0\"/>\n  <w x=\"416 240 752 240\" f=\"0\"/>\n  <w x=\"752 240 880 240\" f=\"0\"/>\n  <w x=\"160 144 160 272\" f=\"0\"/>\n  <w x=\"160 272 480 272\" f=\"0\"/>\n  <w x=\"480 272 848 272\" f=\"0\"/>\n  <w x=\"848 272 880 272\" f=\"0\"/>\n  <w x=\"192 144 192 304\" f=\"0\"/>\n  <w x=\"192 304 256 304\" f=\"0\"/>\n  <w x=\"256 304 544 304\" f=\"0\"/>\n  <w x=\"544 304 880 304\" f=\"0\"/>\n  <p x=\"256 208 256 304\" f=\"0\" me=\"1\" sc=\"0\" re=\"10000000.0\"/>\n  <p x=\"288 208 288 240\" f=\"0\" me=\"1\" sc=\"0\" re=\"10000000.0\"/>\n  <Ammeter x=\"352 208 352 400\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <r x=\"352 400 352 496\" f=\"0\" r=\"230\"/>\n  <Ammeter x=\"416 240 416 400\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <r x=\"416 400 416 496\" f=\"0\" r=\"230\"/>\n  <Ammeter x=\"480 272 480 400\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <r x=\"480 400 480 496\" f=\"0\" r=\"230\"/>\n  <w x=\"352 496 416 496\" f=\"0\"/>\n  <w x=\"416 496 480 496\" f=\"0\"/>\n  <w x=\"480 496 544 496\" f=\"0\"/>\n  <Ammeter x=\"544 496 544 368\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <w x=\"544 368 544 304\" f=\"0\"/>\n  <Ammeter x=\"656 208 656 400\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <w x=\"656 400 656 432\" f=\"0\"/>\n  <Ammeter x=\"752 240 752 400\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <w x=\"752 400 752 432\" f=\"0\"/>\n  <Ammeter x=\"848 272 848 400\" f=\"3\" me=\"1\" sc=\"0\"/>\n  <w x=\"848 400 848 432\" f=\"0\"/>\n  <r x=\"656 432 752 432\" f=\"0\" r=\"230\"/>\n  <r x=\"752 432 848 432\" f=\"0\" r=\"230\"/>\n  <w x=\"656 432 656 512\" f=\"0\"/>\n  <r x=\"656 512 848 512\" f=\"0\" r=\"230\"/>\n  <w x=\"848 512 848 432\" f=\"0\"/>\n</cir>",
 "allowed": null,
 "editable": true,
 "onglets": [
  "activite",
  "composants",
  "mesures"
 ],
 "categorie": "Électrotechnique : triphasé"
},
{
 "id": "enr-site-isole",
 "titre": "Site isolé : panneau, régulateur MPPT, batterie et onduleur",
 "niveau": "1re / Terminale STI2D (EE)",
 "duree": "1 h",
 "objectifs": "Suivre la chaîne d'énergie d'un site isolé et faire un bilan de puissances avec les rendements.",
 "consignes": [
  "Repérez la chaîne : panneau PV1 (100 Wc) → régulateur MPPT REG1 → batterie BAT1 (12 V) → onduleur OND1 → récepteur 230 V de 60 W (R1, mis en service par K1).",
  "Lancez la simulation, éclairement à 1000 W/m² (curseur ci-dessus). Survolez chaque composant pour lire tensions, courants et puissances.",
  "Réglez l'éclairement à 400 W/m², puis à 200 W/m² : observez si la batterie se charge ou se décharge.",
  "Revenez à 1000 W/m² et réglez la température des cellules à 60 °C : observez la puissance du panneau."
 ],
 "questions": [
  {
   "id": "q1",
   "texte": "Puissance fournie par le panneau à 1000 W/m² et 25 °C :",
   "type": "nombre",
   "reponse": 105,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q2",
   "texte": "Tension du panneau au point de puissance maximale :",
   "type": "nombre",
   "reponse": 18.7,
   "tol": 5,
   "unite": "V"
  },
  {
   "id": "q3",
   "texte": "Rendement du régulateur (puissance de sortie / puissance d'entrée) :",
   "type": "nombre",
   "reponse": 95,
   "tol": 3,
   "unite": "%"
  },
  {
   "id": "q4",
   "texte": "Courant de charge de la batterie à 1000 W/m² :",
   "type": "nombre",
   "reponse": 2.4,
   "tol": 10,
   "unite": "A"
  },
  {
   "id": "q5",
   "texte": "Puissance du panneau à 400 W/m² :",
   "type": "nombre",
   "reponse": 39.5,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q6",
   "texte": "À 200 W/m², lampe allumée, la batterie…",
   "type": "qcm",
   "choix": [
    "se décharge",
    "se charge",
    "ne débite aucun courant"
   ],
   "reponse": "se décharge"
  },
  {
   "id": "q7",
   "texte": "Puissance du panneau à 1000 W/m² et 60 °C :",
   "type": "nombre",
   "reponse": 88,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q8",
   "texte": "Quand la température des cellules augmente, la puissance du panneau…",
   "type": "qcm",
   "choix": [
    "diminue",
    "augmente",
    "ne change pas"
   ],
   "reponse": "diminue"
  }
 ],
 "circuit": "<cir f=\"1\" ts=\"0.00002\" ic=\"20\" cb=\"50\" pb=\"50\" vr=\"30\" mts=\"5e-11\">\n  <PanneauPV x=\"96 96 96 160\" f=\"0\" g=\"1000\" pc=\"100\" voc=\"22\" isc=\"6\" ns=\"36\" tc=\"25\" np=\"1\"/>\n  <w x=\"96 96 192 96\" f=\"0\"/>\n  <w x=\"96 160 192 160\" f=\"0\"/>\n  <g x=\"96 160 96 192\" f=\"0\"/>\n  <RegulateurMPPT x=\"192 96 192 96\" f=\"0\" un=\"12\" eta=\"0.95\" imax=\"20\" vmx=\"50\"/>\n  <w x=\"320 96 416 96\" f=\"0\"/>\n  <w x=\"320 160 416 160\" f=\"0\"/>\n  <BatterieSti x=\"416 96 416 160\" f=\"0\" un=\"12\" cap=\"100\" s0=\"60\" ri=\"0.02\"/>\n  <g x=\"416 160 416 192\" f=\"0\"/>\n  <w x=\"416 96 512 96\" f=\"0\"/>\n  <w x=\"416 160 512 160\" f=\"0\"/>\n  <Onduleur x=\"512 96 512 96\" f=\"0\" mode=\"0\" uac=\"230\" fr=\"50\" eta=\"0.92\" udc=\"12\" pmax=\"1000\"/>\n  <w x=\"640 96 736 96\" f=\"0\"/>\n  <w x=\"640 160 736 160\" f=\"0\"/>\n  <s x=\"736 96 736 128\" f=\"0\"/>\n  <r x=\"736 128 736 160\" f=\"0\" r=\"882\"/>\n  <w x=\"736 160 736 160\" f=\"0\"/>\n  <g x=\"640 160 640 192\" f=\"0\"/>\n</cir>",
 "env": {
  "G": 1000,
  "T": 25
 },
 "allowed": null,
 "editable": true,
 "onglets": [
  "activite",
  "composants",
  "mesures"
 ],
 "categorie": "Énergies renouvelables"
},
{
 "id": "enr-injection",
 "titre": "Installation photovoltaïque raccordée au réseau",
 "niveau": "Terminale STI2D (EE)",
 "duree": "45 min",
 "objectifs": "Étudier un onduleur d'injection avec suivi du point de puissance maximale et le partage de la puissance entre consommation et réseau.",
 "consignes": [
  "Trois panneaux de 330 Wc en parallèle alimentent un onduleur d'injection OND1. Une charge locale de 100 W est branchée côté 230 V ; l'interrupteur K1 représente le raccordement au réseau.",
  "Lancez la simulation à 1000 W/m². Survolez PV1 et OND1 pour relever les puissances.",
  "Réglez l'éclairement à 500 W/m² et relevez la puissance injectée.",
  "Ouvrez K1 (coupure du réseau) et observez l'onduleur."
 ],
 "questions": [
  {
   "id": "q1",
   "texte": "Puissance produite par les panneaux à 1000 W/m² :",
   "type": "nombre",
   "reponse": 1010,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q2",
   "texte": "Puissance alternative fournie par l'onduleur :",
   "type": "nombre",
   "reponse": 957,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q3",
   "texte": "Rendement de l'onduleur :",
   "type": "nombre",
   "reponse": 95,
   "tol": 3,
   "unite": "%"
  },
  {
   "id": "q4",
   "texte": "Puissance envoyée sur le réseau (onduleur moins consommation locale de 100 W) :",
   "type": "nombre",
   "reponse": 857,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q5",
   "texte": "Puissance alternative fournie à 500 W/m² :",
   "type": "nombre",
   "reponse": 459,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q6",
   "texte": "Réseau coupé (K1 ouvert), l'onduleur…",
   "type": "qcm",
   "choix": [
    "s'arrête : il ne peut pas injecter sans réseau (protection de découplage)",
    "continue d'alimenter la charge locale",
    "injecte plus de puissance"
   ],
   "reponse": "s'arrête : il ne peut pas injecter sans réseau (protection de découplage)"
  }
 ],
 "circuit": "<cir f=\"1\" ts=\"0.00002\" ic=\"20\" cb=\"50\" pb=\"50\" vr=\"350\" mts=\"5e-11\">\n  <PanneauPV x=\"96 96 96 160\" f=\"0\" g=\"1000\" pc=\"330\" voc=\"40\" isc=\"10.4\" ns=\"60\" tc=\"25\" np=\"3\"/>\n  <w x=\"96 96 192 96\" f=\"0\"/>\n  <w x=\"96 160 192 160\" f=\"0\"/>\n  <g x=\"96 160 96 192\" f=\"0\"/>\n  <Onduleur x=\"192 96 192 96\" f=\"0\" mode=\"1\" uac=\"230\" fr=\"50\" eta=\"0.95\" udc=\"32\" pmax=\"3000\"/>\n  <w x=\"320 96 512 96\" f=\"0\"/>\n  <w x=\"512 96 544 96\" f=\"0\"/>\n  <s x=\"544 96 608 96\" f=\"0\"/>\n  <v x=\"608 160 608 96\" f=\"0\" wf=\"1\" fr=\"50\" maxv=\"325.27\"/>\n  <w x=\"320 160 512 160\" f=\"0\"/>\n  <w x=\"512 160 608 160\" f=\"0\"/>\n  <r x=\"512 96 512 160\" f=\"0\" r=\"529\"/>\n  <g x=\"608 160 608 192\" f=\"0\"/>\n</cir>",
 "env": {
  "G": 1000,
  "T": 25
 },
 "allowed": null,
 "editable": true,
 "onglets": [
  "activite",
  "composants",
  "mesures"
 ],
 "categorie": "Énergies renouvelables"
},
{
 "id": "enr-eolienne",
 "titre": "Petite éolienne et régulateur de charge",
 "niveau": "1re / Terminale STI2D",
 "duree": "45 min",
 "objectifs": "Relier la puissance d'une éolienne à la vitesse du vent et identifier ses vitesses caractéristiques.",
 "consignes": [
  "L'éolienne EOL1 (400 W) charge la batterie BAT1 à travers le régulateur MPPT REG1 ; une charge de 30 W est branchée sur la batterie.",
  "Lancez la simulation. Réglez la vitesse du vent à 6, 8 puis 12 m/s et relevez à chaque fois la puissance fournie par l'éolienne (survol de EOL1).",
  "Réglez le vent à 2 m/s puis à 26 m/s : observez la puissance produite."
 ],
 "questions": [
  {
   "id": "q1",
   "texte": "Puissance fournie à 6 m/s :",
   "type": "nombre",
   "reponse": 44.4,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q2",
   "texte": "Puissance fournie à 8 m/s :",
   "type": "nombre",
   "reponse": 114,
   "tol": 5,
   "unite": "W"
  },
  {
   "id": "q3",
   "texte": "Puissance fournie à 12 m/s :",
   "type": "nombre",
   "reponse": 400,
   "tol": 3,
   "unite": "W"
  },
  {
   "id": "q4",
   "texte": "Entre 6 et 12 m/s (vent doublé), la puissance est multipliée par environ…",
   "type": "qcm",
   "choix": [
    "9",
    "2",
    "4"
   ],
   "reponse": "9"
  },
  {
   "id": "q5",
   "texte": "À 26 m/s, la puissance est nulle car…",
   "type": "qcm",
   "choix": [
    "l'éolienne est mise en sécurité (vent trop fort)",
    "le vent est trop faible pour la faire tourner",
    "la batterie est pleine"
   ],
   "reponse": "l'éolienne est mise en sécurité (vent trop fort)"
  },
  {
   "id": "q6",
   "texte": "Rendement du régulateur à 8 m/s (puissance de sortie / puissance d'entrée) :",
   "type": "nombre",
   "reponse": 95,
   "tol": 3,
   "unite": "%"
  }
 ],
 "circuit": "<cir f=\"1\" ts=\"0.0001\" ic=\"20\" cb=\"50\" pb=\"50\" vr=\"30\" mts=\"5e-11\">\n  <Eolienne x=\"96 96 96 160\" f=\"0\" pn=\"400\" vn=\"12\" vd=\"3\" vx=\"25\" e0=\"30\" v=\"8\"/>\n  <w x=\"96 96 192 96\" f=\"0\"/>\n  <w x=\"96 160 192 160\" f=\"0\"/>\n  <g x=\"96 160 96 192\" f=\"0\"/>\n  <RegulateurMPPT x=\"192 96 192 96\" f=\"0\" un=\"12\" eta=\"0.95\" imax=\"40\" vmx=\"50\"/>\n  <w x=\"320 96 416 96\" f=\"0\"/>\n  <w x=\"320 160 416 160\" f=\"0\"/>\n  <BatterieSti x=\"416 96 416 160\" f=\"0\" un=\"12\" cap=\"200\" s0=\"50\" ri=\"0.01\"/>\n  <g x=\"416 160 416 192\" f=\"0\"/>\n  <w x=\"416 96 512 96\" f=\"0\"/>\n  <w x=\"416 160 512 160\" f=\"0\"/>\n  <r x=\"512 96 512 160\" f=\"0\" r=\"4.8\"/>\n</cir>",
 "env": {
  "vent": 8
 },
 "allowed": null,
 "editable": true,
 "onglets": [
  "activite",
  "composants",
  "mesures"
 ],
 "categorie": "Énergies renouvelables"
},
{
 "id": "enr-journee",
 "titre": "Bilan énergétique d'une journée (site isolé)",
 "niveau": "Terminale STI2D (EE)",
 "duree": "1 h",
 "objectifs": "Faire le bilan énergétique d'une installation autonome sur 24 h : production, consommation, état de charge et autonomie.",
 "consignes": [
  "La journée est **accélérée : 1 s de simulation = 1 h**. L'heure simulée s'affiche ci-dessus ; la simulation démarre à minuit.",
  "Installation : 3 panneaux de 100 Wc, régulateur MPPT, batterie 12 V 200 Ah chargée à 40 %, consommation constante d'environ 33 W (résistance de 4,8 Ω).",
  "Onglet Mesures : cochez P(PV1) et charge(BAT1), lancez l'enregistrement et laissez tourner jusqu'à 24 h (24 s de simulation).",
  "À la fin de la journée, survolez PV1 et BAT1 pour relever les énergies et l'état de charge."
 ],
 "questions": [
  {
   "id": "q1",
   "texte": "Vers quelle heure la batterie commence-t-elle à se charger ?",
   "type": "qcm",
   "choix": [
    "vers 7 h",
    "vers 12 h",
    "vers 17 h"
   ],
   "reponse": "vers 7 h"
  },
  {
   "id": "q2",
   "texte": "Énergie produite par les panneaux sur 24 h :",
   "type": "nombre",
   "reponse": 2.16,
   "tol": 8,
   "unite": "kWh"
  },
  {
   "id": "q3",
   "texte": "Énergie consommée par la charge sur 24 h (P × 24 h) :",
   "type": "nombre",
   "reponse": 790,
   "tol": 6,
   "unite": "Wh"
  },
  {
   "id": "q4",
   "texte": "État de charge de la batterie à la fin de la journée :",
   "type": "nombre",
   "reponse": 82.7,
   "tol": 5,
   "unite": "%"
  },
  {
   "id": "q5",
   "texte": "Autonomie sans soleil si l'on n'utilise que la moitié de la capacité (12 V × 200 Ah × 50 % / consommation journalière) :",
   "type": "nombre",
   "reponse": 1.5,
   "tol": 10,
   "unite": "jour(s)"
  },
  {
   "id": "q6",
   "texte": "Sur cette journée ensoleillée, le bilan énergétique de la batterie est…",
   "type": "qcm",
   "choix": [
    "positif : elle termine plus chargée qu'au départ",
    "négatif : elle termine moins chargée",
    "nul"
   ],
   "reponse": "positif : elle termine plus chargée qu'au départ"
  }
 ],
 "circuit": "<cir f=\"1\" ts=\"0.001\" ic=\"40\" cb=\"50\" pb=\"50\" vr=\"30\" mts=\"5e-11\">\n  <PanneauPV x=\"96 96 96 160\" f=\"0\" g=\"1000\" pc=\"100\" voc=\"22\" isc=\"6\" ns=\"36\" tc=\"25\" np=\"3\"/>\n  <w x=\"96 96 192 96\" f=\"0\"/>\n  <w x=\"96 160 192 160\" f=\"0\"/>\n  <g x=\"96 160 96 192\" f=\"0\"/>\n  <RegulateurMPPT x=\"192 96 192 96\" f=\"0\" un=\"12\" eta=\"0.95\" imax=\"30\" vmx=\"50\"/>\n  <w x=\"320 96 416 96\" f=\"0\"/>\n  <w x=\"320 160 416 160\" f=\"0\"/>\n  <BatterieSti x=\"416 96 416 160\" f=\"0\" un=\"12\" cap=\"200\" s0=\"40\" ri=\"0.01\"/>\n  <g x=\"416 160 416 192\" f=\"0\"/>\n  <w x=\"416 96 512 96\" f=\"0\"/>\n  <w x=\"416 160 512 160\" f=\"0\"/>\n  <r x=\"512 96 512 160\" f=\"0\" r=\"4.8\"/>\n</cir>",
 "env": {
  "journee": 1,
  "accel": 3600,
  "h0": 0,
  "Gmax": 1000
 },
 "allowed": null,
 "editable": true,
 "onglets": [
  "activite",
  "composants",
  "mesures"
 ],
 "categorie": "Énergies renouvelables"
}
];
window.CODE_EXEMPLES = {
 "Clignotement (Uno)": {
  "board": "uno",
  "source": "// Clignotement d'une LED sur la broche 13\nconst int LED = 13;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(LED, HIGH);\n  Serial.println(\"LED allumée\");\n  delay(500);\n  digitalWrite(LED, LOW);\n  Serial.println(\"LED éteinte\");\n  delay(500);\n}\n"
 },
 "Potentiomètre et PWM (Uno)": {
  "board": "uno",
  "source": "// Le potentiomètre (A0) règle la luminosité de la LED (D9, PWM)\nconst int POT = A0;\nconst int LED = 9;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int n = analogRead(POT);          // 0 à 1023\n  float u = n * 5.0 / 1023;         // tension en volts\n  int rapport = map(n, 0, 1023, 0, 255);\n  analogWrite(LED, rapport);        // 0 à 255\n  Serial.print(\"N = \");\n  Serial.print(n);\n  Serial.print(\"   U = \");\n  Serial.print(u, 2);\n  Serial.println(\" V\");\n  delay(200);\n}\n"
 },
 "Bouton et LED (ESP32)": {
  "board": "esp32",
  "source": "# ESP32 - MicroPython : le bouton (GPIO4) allume la LED (GPIO2)\nfrom machine import Pin\nimport time\n\nled = Pin(2, Pin.OUT)\nbouton = Pin(4, Pin.IN)\nappuis = 0\netat_prec = 0\n\nwhile True:\n    etat = bouton.value()\n    led.value(etat)\n    if etat == 1 and etat_prec == 0:\n        appuis += 1\n        print(\"Appui n°\", appuis)\n    etat_prec = etat\n    time.sleep_ms(20)\n"
 }
};
