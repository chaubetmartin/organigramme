// Disposition de départ de l’organigramme (affichée à la première ouverture).
// Pour la mettre à jour : exporter le localStorage depuis le navigateur et remplacer ce contenu.
var DEFAULT_STATE = {
 "people": [
  {
   "id": "imx7z9juo18",
   "name": "KERGOAT Thomas"
  },
  {
   "id": "imx7z9juo19",
   "name": "KOUASSI Antoine"
  },
  {
   "id": "imx7z9juo20",
   "name": "LACOMBE Clara"
  },
  {
   "id": "imx7z9juo21",
   "name": "LAPOUGE Edgar"
  },
  {
   "id": "imx7z9juo22",
   "name": "LARBI Ayoub"
  },
  {
   "id": "imx7z9juo23",
   "name": "LEREMON Erwan"
  },
  {
   "id": "imx7z9juo24",
   "name": "LOPEZ Matthieu"
  },
  {
   "id": "imx7z9juo25",
   "name": "MANCINELLI Andreas"
  },
  {
   "id": "imx7z9juo26",
   "name": "MEGUERHI Lyna"
  },
  {
   "id": "imx7z9juo27",
   "name": "MONTEIRO Raphaël"
  },
  {
   "id": "imx7z9juo28",
   "name": "MUNOZ Julie"
  },
  {
   "id": "imx7z9juo29",
   "name": "NAAMOUN Rayane"
  },
  {
   "id": "imx7z9juo30",
   "name": "OUENZAR Nour"
  },
  {
   "id": "imx7z9juo31",
   "name": "OULD KHAL Rania"
  },
  {
   "id": "imx7z9juo32",
   "name": "QUEFFELEAN Océane"
  },
  {
   "id": "imx7z9juo33",
   "name": "TABIASCO Andrea"
  },
  {
   "id": "imx7z9juo34",
   "name": "WADJA Cassandra"
  },
  {
   "id": "imx7z9juo35",
   "name": "WOLFF Vincent"
  },
  {
   "id": "imx7z9juo36",
   "name": "ZERROUKI Baya"
  },
  {
   "id": "imx7z9juo37",
   "name": "CATHELAIN Pierre"
  },
  {
   "id": "imx7z9juo38",
   "name": "CAYZAC Edgar"
  },
  {
   "id": "imx7z9juo39",
   "name": "CHAUBET Martin"
  },
  {
   "id": "imx7z9juo40",
   "name": "DELTREL Esteban"
  },
  {
   "id": "imx7z9juo41",
   "name": "DIEUX Clément"
  },
  {
   "id": "imx7z9juo42",
   "name": "FERMEAUX Julian"
  },
  {
   "id": "imx7z9juo43",
   "name": "BALET Orlane"
  },
  {
   "id": "imx7z9juo44",
   "name": "BEL-MANCOUR Mohamed"
  }
 ],
 "posts": [
  {
   "id": "imx7z9juo0",
   "title": "Chargé Technique SI",
   "pole": "ActiCo",
   "x": 534,
   "y": 753,
   "pids": []
  },
  {
   "id": "imx7z9juo1",
   "title": "Chargé·e d’affaires",
   "pole": "ActiCo",
   "x": 1315,
   "y": 727,
   "pids": []
  },
  {
   "id": "imx7z9juo2",
   "title": "Directeur Technique",
   "pole": "ActiCo",
   "x": 955,
   "y": 579,
   "pids": []
  },
  {
   "id": "imx7z9juo3",
   "title": "Responsable Développement Commercial",
   "pole": "ActiCo",
   "x": 1116,
   "y": 369,
   "pids": []
  },
  {
   "id": "imx7z9juo4",
   "title": "Responsable Études",
   "pole": "ActiCo",
   "x": 1226,
   "y": 527,
   "pids": []
  },
  {
   "id": "imx7z9juo5",
   "title": "Responsable Technique",
   "pole": "ActiCo",
   "x": 689,
   "y": 583,
   "pids": []
  },
  {
   "id": "imx7z9juo6",
   "title": "DSI",
   "pole": "Activité Commerciale",
   "x": 605,
   "y": 330,
   "pids": []
  },
  {
   "id": "imx7z9juo7",
   "title": "Vice-Président mandat",
   "pole": "Activité Commerciale",
   "x": 803,
   "y": 429,
   "pids": []
  },
  {
   "id": "imx7z9juo8",
   "title": "Chargé(e) Design",
   "pole": "Marketing",
   "x": 317,
   "y": 0,
   "pids": []
  },
  {
   "id": "imx7z9juo9",
   "title": "Chargé(e) Marketing",
   "pole": "Marketing",
   "x": 126,
   "y": 77,
   "pids": []
  },
  {
   "id": "imx7z9juo10",
   "title": "Responsable Marketing",
   "pole": "Marketing",
   "x": 355,
   "y": 203,
   "pids": []
  },
  {
   "id": "imx7z9juo11",
   "title": "Président",
   "pole": "Présidence",
   "x": 1414,
   "y": 59,
   "pids": []
  },
  {
   "id": "imx7z9juo12",
   "title": "Chargé Qualité",
   "pole": "Qualité",
   "x": 619,
   "y": -22,
   "pids": []
  },
  {
   "id": "imx7z9juo13",
   "title": "Responsable Qualité",
   "pole": "Qualité",
   "x": 607,
   "y": 146,
   "pids": []
  },
  {
   "id": "imx7z9juo14",
   "title": "Chargé·e RH mandat",
   "pole": "RH",
   "x": 189,
   "y": 579,
   "pids": []
  },
  {
   "id": "imx7z9juo15",
   "title": "Secrétaire Général·e",
   "pole": "RH",
   "x": 323,
   "y": 404,
   "pids": []
  },
  {
   "id": "imx7z9juo16",
   "title": "Trésorier",
   "pole": "Trésorerie",
   "x": 866,
   "y": 213,
   "pids": []
  },
  {
   "id": "imx7z9juo17",
   "title": "Vice Trésorier·e",
   "pole": "Trésorerie",
   "x": 990,
   "y": 35,
   "pids": []
  }
 ],
 "links": [
  {
   "from": "imx7z9juo17",
   "to": "imx7z9juo16"
  },
  {
   "from": "imx7z9juo12",
   "to": "imx7z9juo13"
  },
  {
   "from": "imx7z9juo8",
   "to": "imx7z9juo10"
  },
  {
   "from": "imx7z9juo9",
   "to": "imx7z9juo10"
  },
  {
   "from": "imx7z9juo10",
   "to": "imx7z9juo6"
  },
  {
   "from": "imx7z9juo13",
   "to": "imx7z9juo6"
  },
  {
   "from": "imx7z9juo16",
   "to": "imx7z9juo6"
  },
  {
   "from": "imx7z9juo15",
   "to": "imx7z9juo14"
  },
  {
   "from": "imx7z9juo6",
   "to": "imx7z9juo7"
  },
  {
   "from": "imx7z9juo6",
   "to": "imx7z9juo15"
  },
  {
   "from": "imx7z9juo2",
   "to": "imx7z9juo0"
  },
  {
   "from": "imx7z9juo2",
   "to": "imx7z9juo5"
  },
  {
   "from": "imx7z9juo6",
   "to": "imx7z9juo0"
  },
  {
   "from": "imx7z9juo4",
   "to": "imx7z9juo1"
  },
  {
   "from": "imx7z9juo7",
   "to": "imx7z9juo3"
  },
  {
   "from": "imx7z9juo4",
   "to": "imx7z9juo2"
  },
  {
   "from": "imx7z9juo3",
   "to": "imx7z9juo4"
  },
  {
   "from": "imx7z9juo7",
   "to": "imx7z9juo4"
  },
  {
   "from": "imx7z9juo2",
   "to": "imx7z9juo1"
  },
  {
   "from": "imx7z9juo5",
   "to": "imx7z9juo0"
  }
 ],
 "pan": {
  "x": 66.78,
  "y": 52.01
 },
 "zoom": 0.69
};
