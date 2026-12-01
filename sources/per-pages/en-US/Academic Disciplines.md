```mermaid
---
title: The Origins of the Academic Disciplines
---
%% source: image00025.jpg, image00026.jpg; book pages: 26, 27
%% Horizontal lines from the two pages are joined. Timeline marks are not nodes in the chart.
%% Vertical lines pass behind the boxes in between and end at the discipline boxes at the bottom. Boxes that touch the same line are linked.
%% A horizontal line starts at the architecture treatise box on page 26 and runs to the Christian studies and natural history boxes on page 27. Modern linguistics, classical economics, modern political science, education, and modern legal scholarship branch off it. The line to Hobbes is hidden in the binding, so it is assumed to branch off the same line.
%% The Greek philosophy box has no drawn line.
%% Dotted lines are not in the source. They were added from context and research.
%% Date corrected: Civil engineering: Bélidor printed (1693–1761) -> (1698–1761). Source: Wikidata Q767329
flowchart TB
    EraAncient["Age of ancient civilizations"]
    Ancient["Ancient civilizations (Mesopotamia, Egypt)<br/>Astronomy, surveying, medicine, and alchemy"]
    Greek["Roots of the academic disciplines: Ancient Greece"]
    Established["Era in which the disciplines took shape"]
    EraAncient --- Greek --- Established
    EraAncient -.-|"Period"| Ancient
    Homer["Greek literature<br/>Epic poetry: Homer (c. 800 BC)"]
    Herodotus["Pioneer of history<br/>Herodotus (484–424 BC)"]
    Vitruvius["Treatise on architecture<br/>Vitruvius (25 BC)"]
    Philosophy["Greek philosophy<br/>Pioneer of philosophy: Socrates (470–399 BC)<br/>Systematization of knowledge: Aristotle (384–322 BC)"]
    Ionia["Ionian natural philosophy<br/>Pioneer of geometry: Thales (624–546 BC)<br/>Foundations of learning: Plato (427–347 BC)"]
    Hippocrates["Greek medicine<br/>Pioneer of medicine: Hippocrates (460–375 BC)"]
    Augustine["Christian studies<br/>Augustine (354–430)"]
    Pliny["Natural history<br/>Pliny (23–79)"]
    BaconLiterature["Literary history: Bacon (1561–1626)"]
    Bach["Modern music: Bach (1685–1750)"]
    Corbusier["Modern architecture: Le Corbusier (1887–1965)"]
    Boeckh["History of texts: Boeckh (1785–1867)"]
    Winckelmann["Art history and classical archaeology: Winckelmann (1717–1768)"]
    Ranke["Modern historiography: Ranke (1795–1886)"]
    Bopp["Modern linguistics: Bopp (1791–1867)"]
    Smith["Classical economics: Smith (1723–1790)"]
    Hobbes["Modern political science: Hobbes (1588–1679)"]
    Morgan["Anthropology: Morgan (1818–1881)"]
    Montelius["Modern archaeology: Montelius (1843–1921)"]
    Muller["Modern religious studies: Müller (1823–1900)"]
    Dumezil["Myth studies: Dumézil (1898–1986)"]
    Walras["Modern economics: Walras (1834–1910)"]
    Peirce["Semiotics: Peirce (1839–1914)"]
    Taylor["Management studies: Taylor (1856–1915)"]
    Grotius["Modern legal scholarship: Grotius (1583–1645)"]
    Humboldt["Modern geography: Humboldt (1769–1859)"]
    Herbart["Educational theory: Herbart (1776–1841)"]
    Descartes["Modern philosophy and mathematics: Descartes (1596–1650)"]
    Quetelet["Statistics: Quetelet (1796–1874)"]
    Cantor["Modern mathematics: Cantor (1845–1918)"]
    Copernicus["Astronomy: Copernicus (1473–1543)"]
    Newton["Classical physics: Newton (1642–1727)"]
    Planck["Modern physics: Planck (1858–1947)"]
    Paracelsus["Alchemy: Paracelsus (1493–1541)"]
    Vesalius["Anatomy: Vesalius (1514–1564)"]
    Lavoisier["Modern chemistry: Lavoisier (1743–1794)"]
    Harvey["Experimental physiology: Harvey (1578–1657)"]
    Wundt["Experimental psychology: Wundt (1832–1920)"]
    Freud["Psychoanalysis: Freud (1856–1939)"]
    Linnaeus["Taxonomy: Linnaeus (Sweden, 1707–1778)"]
    Lamarck["Biology: Lamarck (1744–1829)"]
    Daguerre["Photography: Daguerre (1787–1851)"]
    Lumiere["Cinema: Lumière (1864–1948)"]
    Verri["Civil engineering: Bélidor (1698–1761)"]
    Rankine["Mechanical engineering: Rankine (1820–1872)"]
    Architecture["Architecture"]
    Music["Music"]
    Literature["Literature"]
    Archaeology["Archaeology"]
    Art["Art"]
    Anthropology["Cultural anthropology"]
    Religion["Religious studies"]
    Mythology["Myth studies"]
    History["History"]
    Linguistics["Linguistics"]
    Semiotics["Semiotics"]
    Economics["Economics"]
    Management["Management studies"]
    Politics["Political science"]
    Education["Education"]
    Law["Legal scholarship"]
    Geography["Geography"]
    PhilosophyNow["Philosophy"]
    Statistics["Statistics"]
    Mathematics["Mathematics"]
    Physics["Physics"]
    Chemistry["Chemistry"]
    Medicine["Medicine"]
    Psychology["Psychology"]
    Psychoanalysis["Psychoanalysis"]
    Biology["Biology"]
    Photography["Photography"]
    Cinema["Cinema"]
    Engineering["Engineering"]
    Greek -.-|"Period"| Homer
    Greek -.-|"Period"| Herodotus
    Greek -.-|"Period"| Philosophy
    Greek -.-|"Period"| Ionia
    Greek -.-|"Study of ancient Greek art"| Winckelmann
    Philosophy -.->|"Greek philosophy joined with Christian thought"| Augustine
    Homer --- BaconLiterature --- Boeckh --- Literature
    Vitruvius --- Bach --- Music
    Vitruvius --- Corbusier --- Architecture
    Herodotus --- Ranke --- History
    Vitruvius --- Augustine --- Pliny
    Vitruvius --- Bopp
    Vitruvius --- Smith
    Vitruvius --- Hobbes
    Augustine --- Herbart
    Augustine --- Grotius
    Winckelmann --- Art
    Winckelmann --- Morgan
    Morgan --- Anthropology
    Morgan --- Montelius --- Archaeology
    Morgan --- Muller --- Religion
    Muller --- Dumezil --- Mythology
    Bopp --- Linguistics
    Bopp --- Peirce --- Semiotics
    Smith --- Walras --- Economics
    Walras --- Taylor --- Management
    Hobbes --- Politics
    Grotius --- Law
    Herbart --- Education
    Ancient --- Augustine
    Augustine --- Descartes --- PhilosophyNow
    Augustine --- Humboldt --- Geography
    Descartes --- Quetelet --- Statistics
    Descartes --- Newton
    Ancient --- Ionia --- Hippocrates
    Ionia --- Copernicus
    Copernicus --- Newton
    Copernicus --- Paracelsus
    Paracelsus --- Newton
    Newton --- Cantor --- Mathematics
    Newton --- Planck --- Physics
    Hippocrates --- Paracelsus
    Paracelsus --- Vesalius
    Paracelsus --- Lavoisier --- Chemistry
    Vesalius --- Medicine
    Vesalius --- Harvey
    Harvey --- Wundt --- Psychology
    Wundt --- Freud --- Psychoanalysis
    Pliny --- Linnaeus
    Harvey --- Linnaeus
    Linnaeus --- Lamarck
    Lamarck -.->|"Coined the term biology"| Biology
    Harvey --- Daguerre
    Harvey --- Biology
    Daguerre --- Photography
    Daguerre --- Lumiere --- Cinema
    Ancient --- Verri --- Rankine --- Engineering
```
