```mermaid
---
title: History of Cultural Anthropology
---
%% source: image00101.jpg, image00102.jpg; book pages: 104, 105
%% Dotted lines are not in the source. They were added from context and research.
%% The era arrow on the left of the source (early period → early 20th century → 1930s–1960s → after the 1960s) is shown as era nodes. The Korean label of the first era literally reads "heyday", but it stands at the start of the timeline.
%% The source writes Ratzel's name as "Russell".
%% Reference: https://en.wikipedia.org/wiki/Alfred_Radcliffe-Brown
%% Reference: https://en.wikipedia.org/wiki/Abram_Kardiner
%% Date corrected: Hertz printed (1882–1915) -> (1881–1915). Source: Wikidata Q1972058
%% Date corrected: Van Wouden printed (1908–) -> (1908–1987). Source: Wikidata Q111707806
flowchart TB
    EraPre["Early period of cultural anthropology"]
    Era20C["Early 20th century"]
    Era1930["1930s–1960s"]
    Era1960["After the 1960s"]
    EraPre --> Era20C --> Era1930 --> Era1960
    Spencer["Spencer's sociology"]
    Condorcet["Condorcet's Enlightenment thought"]
    Evolution["Classical evolutionary ethnology"]
    Spencer --> Evolution
    Condorcet --> Evolution
    EraPre -.- Evolution
    Bachofen["Bachofen (Switzerland, 1815–1887)<br/>Mother Right (1861)"]
    Morgan["L. H. Morgan (US, 1818–1881)<br/>Ancient Society (1877)"]
    Tylor["Tylor (UK, 1832–1917)<br/>Animism"]
    McLennan["McLennan (UK, 1827–1881)"]
    Maine["Maine (UK, 1822–1888)<br/>Ancient Law"]
    Engels["Engels (Germany, 1820–1895)<br/>The Origin of the Family, Private Property and the State (1884)"]
    Ratzel["Ratzel (Germany, 1844–1904)<br/>Human geography"]
    Bastian["Bastian (Germany, 1826–1905)<br/>Elementary ideas: Psychic unity of humankind"]
    GermanDiffusion["Austrian and German diffusionism<br/>Schmidt (Austria, 1868–1954): Application of formal criteria<br/>Graebner (Germany, 1877–1934): Method of Ethnology (1911)<br/>Frobenius (Germany, 1873–1938): Concept of culture circles"]
    Evolution --- Morgan
    Bachofen --- Morgan
    Morgan --- Tylor
    McLennan --- Tylor
    Morgan --- Engels
    Morgan --- Ratzel
    Morgan --- Maine
    Ratzel --- Bastian
    Ratzel --- GermanDiffusion
    Bastian --- GermanDiffusion
    Frazer["Frazer (UK, 1854–1941)<br/>The Golden Bough (1890)"]
    Marett["Marett (UK, 1866–1943)<br/>Development of animist theory"]
    Boas["American historical school<br/>Boas (Germany, 1858–1942)<br/>Historical particularism"]
    Tylor --- Frazer & Marett & Boas
    Diffusion["British hyperdiffusionist school<br/>Smith (UK, 1871–1937): Pan-Egyptian theory<br/>Perry (UK, 1887–1949): The Children of the Sun (1931)"]
    Functional["British structural functionalism<br/>Radcliffe-Brown (UK, 1881–1955)<br/>Theory of social structure"]
    Malinowski["Malinowski (Poland, 1884–1942)<br/>Functionalism: Established fieldwork methods"]
    Pritchard["Evans-Pritchard (UK, 1902–1973)<br/>Anthropology and History"]
    Gluckman["Gluckman (UK, 1911–1975)"]
    Frazer <--> Diffusion
    Frazer --- Functional
    Era20C -.- Functional
    Functional --- Malinowski
    Functional --- Gluckman
    Malinowski --- Pritchard
    Kroeber["Kroeber (US, 1876–1960)<br/>The superorganic"]
    Psychological["Psychological anthropology<br/>Study of culture and personality"]
    Sapir["Sapir's theory of language"]
    Benedict["Benedict (US, 1887–1948)<br/>Patterns of Culture (1934)"]
    Mead["Mead (US, 1901–1978)<br/>Sex and Temperament in Three Primitive Societies (1935)"]
    Boas --- Kroeber
    Boas --- Psychological
    Sapir --> Psychological
    Era1930 -.- Psychological
    Psychological --- Benedict --- Mead
    Symbolic["Symbolic anthropology"]
    Hertz["Hertz (France, 1881–1915)<br/>The Pre-eminence of the Right Hand (1960)"]
    Leach["Leach (UK, 1910–1989)<br/>Linguistic symbolism"]
    Turner["Turner (UK, 1920–1983)<br/>Social symbolism"]
    Needham["Needham (1923–2006)<br/>Study of symbolic classification"]
    Douglas["Douglas (US, 1921–2007)<br/>Comparative religion"]
    Geertz["Geertz (US, 1926–2006)<br/>Interpretive anthropology"]
    Malinowski --> Symbolic
    Hertz --> Symbolic
    Era1960 -.- Symbolic
    Symbolic --- Leach
    Leach --- Turner
    Mead --- Turner
    Turner --- Douglas
    Needham --- Douglas --- Geertz
    Wissler["Wissler (US, 1870–1947)<br/>Concept of culture areas"]
    Lowie["Lowie (US, 1883–1957)<br/>Primitive Society (1920)"]
    Boas --- Wissler --- Lowie
    NeoEvolution["Neoevolutionism"]
    White["White (US, 1900–1975)<br/>Universal evolution"]
    Steward["Steward (US, 1902–1972)<br/>Multilinear evolution"]
    Sahlins["Service (US, 1915–1996)<br/>Five-stage theory"]
    Boas <--> NeoEvolution
    NeoEvolution --- White & Steward
    Steward --- Sahlins
    Durkheim["Durkheim's sociology (France, 1858–1917)"]
    French["French sociological tradition<br/>Mauss (France, 1872–1950): The Gift (1925)"]
    LevyBruhl["Lévy-Bruhl (France, 1857–1939)<br/>Study of what he called primitive mentality"]
    Gennep["Van Gennep (France, 1873–1957)<br/>The Rites of Passage (1909)"]
    Dutch["Dutch structuralism<br/>Leiden School"]
    DeJong["De Josselin de Jong (Netherlands, 1886–1964)<br/>Principle of double descent"]
    VanBaal["Van Wouden (Netherlands, 1908–1987)<br/>Structural principles of kinship"]
    Durkheim --> French
    Durkheim --> Dutch
    Durkheim -.->|"Influenced Radcliffe-Brown's structural functionalism"| Functional
    French --- LevyBruhl
    French --- Gennep
    Dutch --- DeJong --- VanBaal
    Freud["Freud's psychoanalysis"]
    Linton["Linton (US, 1893–1953)"]
    Kardiner["Kardiner (US, 1891–1981)<br/>Psychoanalytic theory of personality"]
    DuBois["Du Bois (US, 1903–1991)<br/>Modal personality"]
    Freud --> Linton
    Linton -.-|"Joint seminar at Columbia University (1930s)"| Kardiner
    Kardiner --- DuBois
    Linton -.-|"Culture and personality studies"| Psychological
    Structural["Structuralism<br/>Lévi-Strauss (France, 1908–2009)<br/>The Savage Mind (1962)"]
    Jakobson["Jakobson (Russia, 1896–1982)"]
    French --- Structural
    Jakobson --- Structural
    Ethnoscience["Cognitive anthropology"]
    Goodenough["Goodenough (US, 1919–2013)<br/>Analysis of systems of knowledge"]
    Conklin["Conklin (US, 1926–2016)<br/>Research on color terms"]
    Berlin["Berlin (US, born 1936)<br/>Berlin system"]
    Jakobson --> Ethnoscience
    Ethnoscience --- Goodenough
    Goodenough --- Conklin --- Berlin
    Bogatyrev["Bogatyrev (Russia, 1893–1971)<br/>Analysis of folk costume"]
    Semiotics["Cultural semiotics"]
    Sperber["Sperber (France, born 1942)<br/>Cognitive theory of symbolism"]
    Bouissac["Bouissac (France, born 1934)<br/>Semiotics of acrobats and performing animals (1984)"]
    Bogatyrev --> Semiotics
    Jakobson --> Semiotics
    Semiotics --- Sperber
    Semiotics --- Bouissac
```