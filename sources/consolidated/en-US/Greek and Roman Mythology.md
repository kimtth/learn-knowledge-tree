```mermaid
---
title: History of Greek and Roman Mythology (Complete)
---
%% source: en.wikipedia "Greek mythology"; en.wikipedia "Roman mythology"
%% Reference: https://en.wikipedia.org/wiki/Greek_mythology
%% Reference: https://en.wikipedia.org/wiki/Roman_mythology
%% Reference: https://en.wikipedia.org/wiki/Theogony
%% Reference: https://en.wikipedia.org/wiki/Founding_of_Rome
%% Reference: https://en.wikipedia.org/wiki/Bibliotheca_(Pseudo-Apollodorus)
%% Reference: https://en.wikipedia.org/wiki/The_Birth_of_Venus
%% The chart is grouped into five parts. Parts 1 to 4 follow the mythical order (the origins, the gods, the heroes and Rome's legendary past), not a historical timeline, so gods and heroes have no dates. Part 5 shows the poets, writers and artists who preserved and retold the myths, with historical dates. Solid lines are relations described in the sources. Dotted lines are not described directly in the sources. They were added from context and research.
%% Versions of many myths differ between authors. The origins follow Hesiod's Theogony.
flowchart TB
    subgraph P1["Origins of the world and the gods (Hesiod's Theogony)"]
        Chaos["Chaos<br/>The first to come into being · then Gaia, Tartarus and Eros"]
        Gaia["Gaia<br/>Earth · gives birth to Uranus (Sky)"]
        Uranus["Uranus<br/>Sky · with Gaia, father of the Titans"]
        Cronus["Cronus<br/>Youngest Titan · overthrows Uranus · swallows his children"]
        Zeus["Zeus<br/>Hidden by Rhea · defeats the Titans · king of the gods"]
    end

    subgraph P2["Olympian gods and the age of gods and mortals"]
        Hera["Hera<br/>Sister and wife of Zeus"]
        Poseidon["Poseidon<br/>God of the sea"]
        Hades["Hades<br/>Ruler of the underworld"]
        Demeter["Demeter<br/>Agriculture · searches for Persephone · Eleusinian Mysteries"]
        Athena["Athena<br/>Wisdom and courage · born from the head of Zeus"]
        Apollo["Apollo<br/>Healing, prophecy, music and archery"]
        Aphrodite["Aphrodite<br/>Love and beauty"]
        Dionysus["Dionysus<br/>Punishes Pentheus, who rejects his rites"]
        Prometheus["Prometheus<br/>Steals fire for humans · Pandora"]
    end

    subgraph P3["The age of heroes"]
        Heracles["Heracles<br/>Son of Zeus and Alcmene · ancestor of the Dorian kings"]
        Jason["Jason<br/>Leads the Argonauts · the Golden Fleece · Medea"]
        Oedipus["Oedipus<br/>King of Thebes · the Theban cycle"]
        TrojanWar["Trojan War<br/>The last and greatest heroic legend"]
        Achilles["Achilles<br/>Greatest of the Greek warriors"]
        Odysseus["Odysseus<br/>King of Ithaca · ten-year journey home"]
        Aeneas["Aeneas<br/>Trojan prince · son of Aphrodite and Anchises"]
    end

    subgraph P4["Rome: gods and founding legends"]
        Identified["Greek and Roman gods identified<br/>Zeus–Jupiter · Hera–Juno · Athena–Minerva · Aphrodite–Venus · Heracles–Hercules"]
        Janus["Janus<br/>Beginnings, gates and doorways · two faces"]
        Mars["Mars<br/>War and agriculture · festivals in March and October"]
        Triad["Capitoline Triad<br/>Jupiter · Juno · Minerva · centre of state religion"]
        Romulus["Romulus and Remus<br/>Sons of Mars · Rome founded in 753 BC (Varro's date)"]
        Numa["Numa Pompilius<br/>Second king · founds Roman religion with the nymph Egeria"]
    end

    subgraph P5["Poets, writers and artists (8th century BC on)"]
        Homer["Homer (8th century BC)<br/>Iliad · Odyssey"]
        Hesiod["Hesiod (700? BC)<br/>Theogony (c. 730–700 BC) · Works and Days"]
        Aeschylus["Aeschylus<br/>Prometheus Bound (traditionally attributed)"]
        Sophocles["Sophocles<br/>Oedipus Rex · Oedipus at Colonus · Antigone"]
        Euripides["Euripides<br/>Medea (431 BC) · The Bacchae (405 BC)"]
        Virgil["Virgil<br/>Aeneid (29–19 BC)"]
        Livy["Livy<br/>History of Rome (27–9 BC) · from Aeneas to the founding of Rome"]
        Ovid["Ovid<br/>Metamorphoses (AD 8) · Fasti"]
        Bibliotheca["Bibliotheca (1st–2nd century AD)<br/>Only surviving Greek handbook of myths · falsely attributed to Apollodorus"]
        Venus["The Birth of Venus (mid-1480s)<br/>Botticelli · Uffizi, Florence"]
        Moreau["Moreau (France 1826–1898)<br/>Prometheus (1868)"]
    end

    Chaos -->|"then"| Gaia -->|"gives birth to"| Uranus
    Gaia -->|"with Uranus, the Titans"| Cronus
    Uranus -->|"overthrown by his son"| Cronus
    Cronus -->|"overthrown by his son"| Zeus
    Cronus -->|"children swallowed, freed by Zeus"| Hera & Poseidon & Hades & Demeter
    Zeus -->|"born from his head"| Athena
    Zeus -->|"son, with Leto"| Apollo
    Zeus -->|"son, with Alcmene"| Heracles
    Aphrodite -->|"son, with Anchises"| Aeneas
    TrojanWar --> Achilles
    TrojanWar -->|"aftermath"| Odysseus
    TrojanWar -->|"flees fallen Troy"| Aeneas

    Zeus & Aphrodite & Heracles -->|"Roman names"| Identified
    Identified --> Triad
    Janus ---|"earliest Roman gods"| Mars
    Mars -.->|"Archaic Triad, later replaced"| Triad
    Mars -->|"father"| Romulus
    Aeneas -->|"distant ancestor"| Romulus
    Romulus -->|"successor"| Numa

    TrojanWar -->|"Iliad"| Homer
    Odysseus -->|"Odyssey"| Homer
    Homer ---|"near contemporaries"| Hesiod
    Cronus & Zeus -->|"Theogony"| Hesiod
    Prometheus -->|"Theogony · Works and Days"| Hesiod
    Prometheus -->|"tragedy"| Aeschylus
    Oedipus -->|"Theban plays"| Sophocles
    Jason -->|"Medea"| Euripides
    Dionysus -->|"The Bacchae"| Euripides
    Aeneas -->|"Aeneid"| Virgil
    Romulus -->|"early books"| Livy
    Hesiod -->|"Ovid follows Hesiod's ages"| Ovid
    Identified -.->|"Greek myths under Roman names"| Ovid
    Hesiod -->|"reconciles the poets' versions"| Bibliotheca
    Aphrodite -->|"Venus arrives from the sea"| Venus
    Ovid -.->|"Roman versions shaped later art"| Venus
    Prometheus -->|"painting"| Moreau
```
