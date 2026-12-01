```mermaid
---
title: The Origins of Archaeology
---
%% source: image00117.jpg; book page: 120
%% The source gives Mortillet the same nationality and dates as Lubbock ("UK 1834–1913"). The real Gabriel de Mortillet was French (1821–1898).
%% In the source, the line below Schliemann's portrait passes next to L. H. Morgan and leads to the methodological foundations of archaeology.
%% Date corrected: Mortillet printed (1834–1913) -> (1821–1898). Source: Wikidata Q740782
%% Misprint corrected: printed "Mortillet (UK, 1821–1898)" -> "Mortillet (France, 1821–1898)". Gabriel de Mortillet was French.
flowchart TB
    Europe["European prehistory<br/>Christian Jürgensen Thomsen (Denmark, 1788–1865)<br/>Proposed the 3-age system: Stone Age, Bronze Age, and Iron Age"]
    Lartet["Édouard Lartet (France, 1801–1871)<br/>Research on the Stone Age"]
    Classical["Classical archaeology: Study of Greece and Rome<br/>J. J. Winckelmann (Germany, 1717–1768)<br/>〈History of the Art of Antiquity〉 (1764)"]
    Orient["Oriental studies: Egyptology, Assyriology"]
    Champollion["Jean-François Champollion (France, 1790–1832)<br/>Deciphered Egyptian hieroglyphs"]
    Rawlinson["Henry Rawlinson (UK, 1810–1895)<br/>Deciphered cuneiform"]
    Schliemann["Heinrich Schliemann (Germany, 1822–1890)<br/>Excavated the ruins of Troy"]
    Mortillet["Mortillet (France, 1821–1898)<br/>Established the stratigraphic method"]
    Lubbock["John Lubbock (UK, 1834–1913)<br/>Distinguished the Paleolithic and Neolithic"]
    Morgan["Jacques de Morgan (France, 1857–1924)<br/>Proposed the Mesolithic period"]
    Montelius["Oscar Montelius (Sweden, 1843–1921)<br/>Established the typological method"]
    Darwin["Charles Darwin (UK, 1809–1882)<br/>〈On the Origin of Species〉 (1859)"]
    LHMorgan["Lewis Henry Morgan (US, 1818–1881)<br/>〈Ancient Society〉 (1877)"]
    Five["Establishment of the five stages of prehistory<br/>Paleolithic, Mesolithic, Neolithic, Bronze Age, and Iron Age"]
    Methods["Establishment of the methodological foundations of archaeology"]
    Mauss["Marcel Mauss (France, 1872–1950)<br/>〈The Gift〉 (1925)"]
    Cultural["Cultural anthropology"]
    Childe["V. Gordon Childe (Australia, 1892–1957)<br/>〈The Dawn of European Civilization〉 (1925)"]
    Clark["J. G. D. Clark (UK, 1907–1995)<br/>Ethnographic model"]
    Libby["Willard Libby (US, 1908–1980)<br/>Radiocarbon dating"]
    Binford["Lewis Binford (US, 1931–2011)<br/>New Archaeology"]
    Systems["General systems theory and statistics"]
    Europe --- Lartet --- Mortillet
    Classical --- Mortillet
    Classical --- Schliemann
    Orient --- Champollion --- Rawlinson
    Mortillet --- Lubbock --- Morgan
    Lubbock --> Montelius
    Darwin --> Montelius
    Mortillet --> Montelius
    Morgan --> Five
    Five --> Methods
    Montelius --> Methods
    Schliemann --> Methods
    LHMorgan --> Methods
    Five --- Mauss --> Cultural
    Five --> Childe
    Rawlinson --> Childe
    Childe --> Clark
    Libby --> Clark
    Clark --> Binford
    Systems --> Binford
```