```mermaid
---
title: History of Myth Studies
---
%% source: image00111.jpg; book page: 114
%% Dotted lines are not in the source. They were added from context and research.
%% The era arrow on the left of the source (ancient Greece → Middle Ages → modern era → contemporary era) is shown as era nodes.
%% The body text (image00110.jpg, page 113) says that Jung published works on mythology together with Kerényi.
%% Reference: https://en.wikipedia.org/wiki/Herbert_Spencer
%% Misprint corrected: printed "Euhemerus (427?–347? BC)" -> "Euhemerus (late 4th–early 3rd century BC)". 427?~347? are Plato's years. Euhemerus was active around 300 BC; his exact years are unknown.
flowchart TB
    EraAncient["Ancient Greece"]
    EraMedieval["Middle Ages"]
    EraModern["Modern era"]
    EraContemporary["Contemporary era"]
    EraAncient --> EraMedieval --> EraModern --> EraContemporary
    Allegory["Allegory: Interpreting myths<br/>Xenophanes (560?–478? BC)<br/>Theagenes (dates unknown): Myths are allegories"]
    Metrodorus["Parmenides (515–450 BC)<br/>Empedocles (493–433 BC)<br/>Aristotle (384–322 BC)"]
    Stoic["Stoicism"]
    Schelling["Schelling (Germany, 1775–1854)<br/>Philosophy of myth"]
    Kuhn["Kuhn (1812–1881)<br/>Nature-myth school"]
    Muller["M. Müller (Germany, 1823–1900)<br/>Comparative mythology"]
    Comparative["Comparative linguistics"]
    Japanese["Siecke · Böklen · Hüsing<br/>Society for Comparative Myth Research"]
    Philology["Philology"]
    Nietzsche["Nietzsche (Germany, 1844–1900)<br/>Philological interpretation"]
    Otto["Otto (Germany, 1874–1958)<br/>Compared Greek myths with myths from nonindustrial societies"]
    Kerenyi["Kerényi (Hungary, 1897–1973)<br/>Interpretation of myth and ritual"]
    Dumezil["Dumézil (France, 1898–1986)<br/>Trifunctional hypothesis"]
    EraAncient -.- Allegory
    EraMedieval -.- Stoic
    EraModern -.- Schelling
    EraContemporary -.- Philology
    Allegory --> Metrodorus --- Stoic --> Schelling
    Schelling --- Kuhn --- Muller
    Comparative --> Muller
    Muller --- Japanese --> Philology
    Philology --- Nietzsche --- Otto --- Kerenyi
    Kerenyi --- Dumezil
    Hero["Myths as allegories of the inner life<br/>Psychological analysis of myths"]
    Epicurus["Epicurus (341–270 BC)"]
    Vico["Vico (Italy, 1668–1744)<br/>Mystical stories"]
    Herder["Herder (Germany, 1744–1803)<br/>Founder of myth studies"]
    Creuzer["Creuzer (Germany, 1771–1858)<br/>Symbolism and Mythology of the Ancient Peoples"]
    OMuller["O. Müller (Germany, 1797–1840)"]
    Psychology["Psychology<br/>Freud (Austria, 1856–1939): Interpretation through depth psychology<br/>Jung (Switzerland, 1875–1961): Psychological patterns and myth"]
    Hero --- Epicurus --- Vico
    Vico --- Herder --- Creuzer
    Creuzer --- OMuller --> Psychology
    Epicurus --- OMuller
    Psychology -.-|"Jung and Kerényi wrote on mythology together"| Kerenyi
    Moral["Ethical explanations<br/>Herodotus (485?–425? BC)<br/>Histories (431 BC–unfinished)"]
    Plato["Plato (427–347 BC)"]
    Euhemerus["Euhemerus (late 4th–early 3rd century BC)<br/>Sacred History (c. 300 BC)"]
    Christian["Christian apologists"]
    Spencer["Spencer (UK, 1820–1903)"]
    Ethnology["Ethnology"]
    Anthropology["Anthropology and ethnology"]
    Tylor["Tylor (UK, 1832–1917)<br/>Primitive Culture (1871)"]
    Lang["Lang (UK, 1844–1912)<br/>Myth, ritual, and religion"]
    Malinowski["Malinowski (Poland, 1884–1942)<br/>Cultural-anthropological approach"]
    LeviStrauss["Lévi-Strauss (France, 1908–2009)<br/>Structural analysis of myth"]
    Jensen["Jensen (Germany, 1899–1965)<br/>Historical folklore studies"]
    Moral --> Plato --- Euhemerus
    Euhemerus --- Christian --> Spencer
    Ethnology --> Spencer
    Spencer -.->|"Social evolutionism influenced evolutionist anthropology"| Anthropology
    Anthropology --- Tylor --- Lang
    Lang --- Malinowski
    Malinowski --- LeviStrauss --> Jensen
    Lang --- Dumezil
```