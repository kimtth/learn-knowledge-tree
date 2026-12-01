```mermaid
---
title: History of Geography
---
%% source: image00297.jpg; book page: 304
%% Dotted lines are not in the source. They were added from context and research.
%% The vertical era line on the left passes "Ancient Greece", "Roman era", "Middle Ages", "Renaissance", "Modern era", and "Contemporary era" and continues downward.
%% "Age of Exploration" is a label on the arrow from Marco Polo to Columbus.
%% Reference: https://en.wikipedia.org/wiki/Strabo
%% Reference: https://en.wikipedia.org/wiki/Paul_Vidal_de_La_Blache
%% Date corrected: Strabo printed (63–23? BC) -> (63 BC–AD 23). Source: Wikidata Q45936
%% Misprint corrected: printed "Hägerstrand (Denmark, 1916–2004)" -> "Hägerstrand (Sweden, 1916–2004)". Torsten Hägerstrand was Swedish.
flowchart TB
    EraGreece["Ancient Greece"]
    EraRome["Roman era"]
    EraMedieval["Middle Ages"]
    EraRen["Renaissance"]
    EraModern["Modern era"]
    EraContemporary["Contemporary era"]
    EraGreece --- EraRome --- EraMedieval --- EraRen --- EraModern --> EraContemporary
    Regional["Regional geography<br/>Herodotus (484?–424? BC)<br/>Histories (431 BC–unfinished)"]
    General["General geography<br/>Ionian natural philosophy"]
    Eratosthenes["Eratosthenes (275–195? BC)<br/>Measurement of Earth"]
    Strabo["Strabo (63 BC–AD 23)<br/>Geography"]
    Posidonius["Posidonius (c. 2nd century BC)<br/>Descriptions of geographical phenomena"]
    Hipparchus["Hipparchus (190–125? BC)<br/>Development of map projections"]
    Ptolemy["Claudius Ptolemy (83?–168?)<br/>Geography (150?)"]
    Regional --> Strabo
    General --- Eratosthenes
    Eratosthenes --- Posidonius
    Eratosthenes --- Hipparchus --- Ptolemy
    Travels["Carpini's mission to the Mongols (1245)<br/>William of Rubruck's account of his journey east (1253)"]
    MarcoPolo["Marco Polo (Italy, 1254–1324)<br/>The Travels of Marco Polo (1295?)"]
    Strabo --- Travels --- MarcoPolo
    Maps["Emergence of portolan charts (c. 13th century)<br/>Invention of the compass (late 11th century)"]
    FraMauro["Fra Mauro's world map (1459)"]
    Behaim["Behaim's globe (1492)"]
    Maps --- FraMauro --- Behaim
    Exploration["Age of Exploration"]
    Columbus["Columbus reaches the Americas (1492)"]
    Vasco["Vasco da Gama finds a sea route to India (1498)"]
    Magellan["Magellan's expedition circumnavigates the globe (1519–1522)"]
    MarcoPolo --- Exploration
    Exploration --> Columbus
    Columbus --- Vasco --- Magellan
    Hibeiro["Ribeiro's world map (1529)"]
    Mercator["Mercator's modern world map (1569)"]
    Munster["Münster<br/>Cosmographia (1544)"]
    Copernicus["Copernicus<br/>On the Revolutions of the Heavenly Spheres (1543)"]
    Varenius["Varenius (Germany, 1622–1650)<br/>General Geography (1650)"]
    Behaim --- Hibeiro --- Mercator
    Mercator --- Munster
    Magellan --- Munster
    Munster --- Copernicus
    Magellan --> Varenius
    Munster --> Varenius
    Humboldt["Humboldt (Germany, 1769–1859)<br/>Principles of modern geography"]
    Ritter["Ritter (Germany, 1779–1859)<br/>Established modern geography"]
    Hettner["Hettner (Germany, 1859–1941)<br/>Continued the geographical tradition"]
    Peschel["Peschel (Germany, 1826–1875)<br/>Introduced scientific methods"]
    Richthofen["Richthofen (Germany, 1833–1905)<br/>Geological approach"]
    Vidal["Vidal de la Blache (France, 1845–1918)<br/>Ecological view of the environment"]
    Mackinder["Mackinder (UK, 1861–1947)"]
    Davis["Davis (US, 1850–1934)<br/>Established geomorphology"]
    Christaller["Christaller (Germany, 1893–1969)<br/>Central place theory"]
    Sauer["Sauer (US, 1889–1975)<br/>Cultural landscape theory"]
    Hagerstrand["Hägerstrand (Sweden, 1916–2004)<br/>Behavioral geography"]
    Schaefer["Schaefer (US, 1904–1953)<br/>Quantitative geography"]
    Varenius --- Humboldt --- Ritter
    Ritter --> Hettner
    Ritter --- Peschel --- Mackinder
    Ritter --> Richthofen
    Hettner --> Christaller
    Davis --> Christaller
    Christaller --- Sauer
    Christaller --- Schaefer
    Hagerstrand --- Schaefer
    Strabo -.-|"Strabo cited the work of Posidonius"| Posidonius
    Ptolemy -.-|"Mapmaking tradition"| Maps
    Hettner -.-|"Same period · Regional geography"| Vidal
    Richthofen -.-|"Same period · Landform research"| Davis
    EraGreece -.-|"Ancient Greece"| Regional
    EraRome -.-|"Roman era"| Strabo
    EraMedieval -.-|"Middle Ages"| Travels
    EraRen -.-|"Renaissance"| Exploration
    EraModern -.-|"Modern era"| Varenius
    EraContemporary -.-|"Contemporary era"| Christaller
```
