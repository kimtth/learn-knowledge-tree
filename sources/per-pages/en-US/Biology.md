```mermaid
---
title: The Origins of Biology
---
%% source: image00227.jpg, image00228.jpg; book page: 234–235
%% Dotted lines are not in the source. They were added from context and research.
%% Reference: https://www.linnean.org/learning/who-was-linnaeus/career-and-legacy
%% Reference: https://www.linnean.org/the-society/history-of-science/alfred-russel-wallace
%% Reference: https://www.kcl.ac.uk/the-story-behind-photograph-51
%% Reference: https://www.britannica.com/biography/Leonhart-Fuchs
%% Reference: https://www.britannica.com/biography/Marcello-Malpighi
%% Date corrected: Bock printed (1489–1554) -> (1498–1554). Source: Wikidata Q60769
%% Date corrected: Moufet printed (1553–1603) -> (1553–1604). Source: Wikidata Q668763
%% Date corrected: Rivinus printed (1652–1725) -> (1652–1723). Source: Wikidata Q64018
%% Date corrected: Watson printed (1928–) -> (1928–2025). Source: Wikidata Q83333
%% Date corrected: Weaver printed (1894–1961) -> (1894–1978). Source: Wikidata Q510591
%% Misprint corrected: printed "Weaver (UK, 1894–1978)" -> "Weaver (US, 1894–1978)". Warren Weaver was American.
%% Misprint corrected: printed "Malpighi (UK, 1628–1694)" -> "Malpighi (Italy, 1628–1694)". Marcello Malpighi was Italian.
flowchart TB
    EraGreece["Ancient Greece"] --> EraRome["Ancient Rome"] --> EraRenaissance["Renaissance"] --> Era1618["16th–18th centuries"] --> Era19["19th century"] --> Era20["20th century"]
    NaturalHistory["Natural history"]
    Theophrastus["Theophrastus (371?–287? BC)<br/>Enquiry into Plants (350–287 BC)"]
    Aristotle["Aristotle (384–322 BC)<br/>Founder of all fields of learning"]
    Life["Theories of life<br/>Alcmaeon (500? BC)<br/>Founder of anatomy"]
    Dioscorides["Dioscorides (40?–90?)<br/>Selection of medicinal animals"]
    Pliny["Pliny (23?–79?)<br/>Natural History (77)"]
    Hildegard["Hildegard (Germany, 1098–1179)<br/>Physica (1151–1158)"]
    Magnus["Albertus Magnus (Germany, 1193–1280)<br/>On Animals (publication year unknown)"]
    Conrad["Konrad (France, 1309–1374)<br/>Book of Nature (1349–1350)"]
    Beauvais["Vincent of Beauvais (France, 1190–1264)<br/>Mirror of Nature (1250)"]
    EraGreece -.- Aristotle
    EraRome -.- Pliny
    EraRenaissance -.- Hildegard
    NaturalHistory -.- Theophrastus
    NaturalHistory -.- Pliny
    Theophrastus --- Aristotle
    Aristotle --- Dioscorides
    Pliny --- Hildegard
    Hildegard --- Magnus
    Magnus --- Conrad --- Beauvais
    Hippocrates["Hippocrates (460?–370? BC)<br/>Father of medicine"]
    Galen["Galen (129–199?)<br/>Ancient Roman medicine"]
    IbnSina["Ibn Sina (980–1037)<br/>Medieval Arabic medicine"]
    Life --- Hippocrates
    Dioscorides --- Hippocrates
    Hippocrates -.-|"Medical tradition passed on"| Galen
    Galen -.-|"Summarized Galen's medicine"| IbnSina
    Botanists["Three German fathers of botany<br/>Brunfels (Germany, 1488–1534)<br/>Bock (Germany, 1498–1554)<br/>Fuchs (Germany, 1501–1566)"]
    Gessner["Gessner (Switzerland, 1516–1565)<br/>Father of zoology"]
    Belon["Belon (France, 1517–1564)<br/>History of Birds (1555)"]
    Aldrovandi["Aldrovandi (Italy, 1522–1605)<br/>Ornithology and entomology"]
    Moufet["Moufet (1553–1604)<br/>The Theater of Insects (1658)"]
    Bauhin["Bauhin (Switzerland, 1560–1624)<br/>Distinguished species from genera"]
    Ray["Ray (UK, 1627–1705)<br/>Definition of species"]
    Rivinus["Rivinus (Germany, 1652–1723)<br/>Plant classification and naming"]
    Era1618 -.- Botanists
    Dioscorides -.->|"German botanists continued the herbal studies of De Materia Medica"| Botanists
    Botanists --- Gessner --- Aldrovandi --- Moufet
    Botanists --- Bauhin --- Ray --- Rivinus
    Moufet --- Bauhin
    Moufet --- Ray
    Gessner -.-|"Same period · books on animals in the 1550s"| Belon
    Classification["Establishment of taxonomy<br/>Carl Linnaeus (Sweden, 1707–1778)<br/>Systema Naturae (1735)"]
    Evolution["Emergence of evolutionary theory"]
    Rivinus --- Classification
    Rivinus --- Evolution
    Classification --- Fabre["Fabre (France, 1823–1915)<br/>Entomological Recollections"]
    Buffon["Buffon (France, 1707–1788)<br/>Natural History (1749)"]
    Classification --- Buffon
    Evolution --- Buffon
    Enlightenment["Enlightenment"] --> Buffon
    Biology["Birth of biology"]
    Buffon --- Biology
    Lamarck["Lamarck (France, 1744–1829)<br/>Lamarck's two laws"]
    Darwin["Charles Darwin (UK, 1809–1882)<br/>Established evolutionary theory: Natural selection · On the Origin of Species (1859)"]
    Wallace["Alfred Russel Wallace (UK, 1823–1913)<br/>Independently proposed natural selection"]
    Classification --- Darwin
    Fabre --> Darwin
    Lamarck --- Darwin
    Era19 -.- Darwin
    Darwin -.-|"Papers by both were presented together at the Linnean Society (1858)"| Wallace
    Social["Spencer's theory of society as an organism"] --> Darwin
    Cuvier["Cuvier (France, 1769–1832)<br/>Opposed evolutionary theories"]
    Lamarck --- Cuvier
    Naudin["Naudin (France, 1815–1899)<br/>Law of segregation"]
    Genetics["Genetics<br/>Mendel (Czech lands, 1822–1884)<br/>Mendel's laws"]
    Correns["Correns (Germany, 1864–1933)<br/>Rediscovery of Mendel's laws"]
    Genetics --- Naudin
    Genetics --- Correns
    Vesalius["Vesalius (Belgium, 1514–1564)<br/>On the Fabric of the Human Body (1543)"]
    IbnSina --- Vesalius
    Microscope["Microscopists"]
    Vesalius --- Microscope
    Microscope --- Leeuwenhoek["Leeuwenhoek (Netherlands, 1632–1723)<br/>Microscope discoveries: Observed and reported microorganisms"]
    Microscope --- Hooke["Hooke (UK, 1635–1703)<br/>Discovery of cells"]
    Microscope --- Swammerdam["Swammerdam (Netherlands, 1637–1680)<br/>Structure of insects"]
    Alchemy["Alchemical science"]
    Paracelsus["Paracelsus (Switzerland, 1493–1541)<br/>Chemical theory of life"]
    DescartesMachine["Descartes's idea of the body as a machine"]
    Malpighi["Malpighi (Italy, 1628–1694)<br/>Study of the structure of living things"]
    Alchemy --- Paracelsus --- DescartesMachine
    DescartesMachine --> Microscope
    Malpighi -.-|"Pioneer of microscopic anatomy"| Microscope
    Grew["Grew (UK, 1641–1712)<br/>Comparative anatomy"]
    Wolff["Wolff (Germany, 1733–1794)<br/>Epigenesis"]
    Hooke --- Grew
    Swammerdam --- Grew
    Biology --- Grew
    Cuvier --- Grew
    Cuvier --- Wolff
    Naudin --- Wolff
    Liebig["Liebig's theory of fermentation"]
    Microbiology["Microbiology"]
    Liebig --> Microbiology
    Pasteur["Pasteur (France, 1822–1895)"]
    Koch["Koch (Germany, 1843–1910)<br/>Bacteriology"]
    Microbiology --- Pasteur --- Koch
    Leeuwenhoek -.->|"Tradition of observing microorganisms"| Microbiology
    DNA["Watson (US, 1928–2025) · Crick (UK, 1916–2004)<br/>Explained the double-helix structure of DNA (1953)"]
    Franklin["Rosalind Franklin · Raymond Gosling<br/>X-ray diffraction studies of DNA structure and Photo 51 (1952)"]
    Wilkins["Maurice Wilkins and colleagues<br/>X-ray diffraction studies of DNA"]
    Correns --- DNA
    Era20 -.- DNA
    Franklin -.->|"Provided key experimental evidence for the model"| DNA
    Wilkins -.-|"Related papers were published in the same issue (1953)"| DNA
    MolBio["Molecular biology<br/>Weaver (US, 1894–1978)"]
    GeneEng["Genetic engineering"]
    DNA --- MolBio
    DNA --- GeneEng
```
