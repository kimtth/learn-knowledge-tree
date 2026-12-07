```mermaid
---
title: History of the Bible (Complete)
---
%% source: en.wikipedia "Bible"; en.wikipedia "Book of Genesis"; en.wikipedia "The Exodus"; en.wikipedia "Development of the New Testament canon"
%% Reference: https://en.wikipedia.org/wiki/Bible
%% Reference: https://en.wikipedia.org/wiki/Book_of_Genesis
%% Reference: https://en.wikipedia.org/wiki/The_Exodus
%% Reference: https://en.wikipedia.org/wiki/Books_of_Samuel
%% Reference: https://en.wikipedia.org/wiki/Books_of_Kings
%% Reference: https://en.wikipedia.org/wiki/Development_of_the_Hebrew_Bible_canon
%% Reference: https://en.wikipedia.org/wiki/Development_of_the_New_Testament_canon
%% Reference: https://en.wikipedia.org/wiki/Acts_of_the_Apostles
%% Reference: https://en.wikipedia.org/wiki/Septuagint
%% Reference: https://en.wikipedia.org/wiki/Masoretic_Text
%% Reference: https://en.wikipedia.org/wiki/Vulgate
%% Reference: https://en.wikipedia.org/wiki/Gutenberg_Bible
%% Reference: https://en.wikipedia.org/wiki/Luther_Bible
%% Reference: https://en.wikipedia.org/wiki/Moses_(Michelangelo)
%% The chart is grouped into five parts. Parts 1 and 2 follow the order of the biblical narrative, not a historical timeline, so their figures have no dates. Parts 3 to 5 follow the writing, collection and transmission of the texts. Solid lines are relations described in the sources. Dotted lines are not described directly in the sources. They were added from context and research.
%% Dates of composition follow the scholarly views reported in the sources and are approximate. Traditional attributions are marked as tradition.
flowchart TB
    subgraph P1["Genesis: primeval history and the ancestors (narrative)"]
        Creation["Creation and Eden<br/>Genesis 1–3 · Adam and Eve"]
        Noah["Noah<br/>The flood · covenant with all humanity"]
        Abraham["Abraham<br/>Called to Canaan · covenant and promise"]
        Isaac["Isaac<br/>Son of Abraham"]
        Jacob["Jacob<br/>Renamed Israel · ancestor of the twelve tribes"]
        Joseph["Joseph<br/>Official in Egypt · the family settles in Egypt"]
    end

    subgraph P2["Exodus, kingdom and exile (narrative)"]
        Moses["Moses<br/>Leads the Israelites out of Egypt · covenant at Sinai"]
        Samuel["Samuel<br/>Prophet · anoints Saul, Israel's first king"]
        David["David<br/>King in Jerusalem · brings the Ark · promise of a lasting dynasty"]
        Solomon["Solomon<br/>Builds the First Temple"]
        Exile["Divided kingdoms and Babylonian exile<br/>Israel and Judah · destruction of Judah (c. 586 BC)"]
    end

    subgraph P3["Hebrew Bible: writing and collection (c. 1200 BC–2nd century AD)"]
        Oral["Oral tradition<br/>Songs and stories passed down · oldest parts as early as c. 1200 BC"]
        Torah["Torah (Pentateuch)<br/>Genesis–Deuteronomy · by tradition, Moses<br/>Scholars: many authors, final form c. 5th century BC"]
        DtrH["Deuteronomistic history (c. 630–540 BC)<br/>Joshua · Judges · Samuel · Kings"]
        Tanakh["Tanakh<br/>Torah · Nevi'im (Prophets) · Ketuvim (Writings) · 24 books"]
        Septuagint["Septuagint (3rd–2nd century BC)<br/>Greek translation in Alexandria · the Torah first"]
        DSS["Dead Sea Scrolls (3rd century BC–1st century AD)<br/>Found 1946–1956 · Great Isaiah Scroll"]
        Canon["Closing of the Hebrew canon<br/>After 164 BC · Hasmonean era or 2nd century AD (debated)"]
    end

    subgraph P4["Jesus and the New Testament (1st–4th century)"]
        Jesus["Jesus (1st century)<br/>Jewish preacher in Roman Judaea · central figure of Christianity"]
        Gospels["The four Gospels<br/>Matthew · Mark · Luke · John · the words and deeds of Jesus"]
        Acts["Acts of the Apostles (c. 80–90)<br/>Sequel to Luke · from Jerusalem to Rome"]
        Paul["Paul the Apostle (1st century)<br/>Founds communities in Asia Minor and Europe · letters"]
        ChristianBible["Christian Bible<br/>Old Testament + New Testament (27 books in Koine Greek)"]
    end

    subgraph P5["Transmission, translation and reception (4th century on)"]
        Jerome["Jerome (347–420)<br/>Vulgate: revises the Latin Gospels from 382 · translates most books"]
        Masoretic["Masoretic Text (7th–10th century)<br/>Masoretes add vowels and accents · Leningrad Codex (1009)"]
        Gutenberg["Gutenberg Bible (1450s)<br/>Latin Vulgate · earliest major book printed with movable type in Europe"]
        Michelangelo["Michelangelo (Italy 1475–1564)<br/>Sistine Chapel: The Creation of Adam (1508–1512) · statue of Moses"]
        Luther["M. Luther (Germany 1483–1546)<br/>German Bible: New Testament 1522, full Bible 1534"]
        Trent["Council of Trent (1545–1563)<br/>Affirms the Vulgate as the official Latin Bible"]
        Canons["Canons today<br/>Hebrew Bible 24 · Protestant 66 · Catholic 73 · Orthodox 76 books"]
        Translations["Translation worldwide<br/>Translated, or being translated, into about half of the world's languages"]
    end

    Creation --> Noah -->|"descendant"| Abraham
    Abraham -->|"son"| Isaac -->|"son"| Jacob -->|"son"| Joseph
    Joseph -->|"the Israelites in Egypt"| Moses
    Moses -->|"Joshua and Judges follow"| Samuel
    Samuel -->|"anoints"| David -->|"son and successor"| Solomon --> Exile

    Oral --> Torah
    Moses -->|"traditional author"| Torah
    Exile -->|"explains the fall of Judah"| DtrH
    Torah -->|"first division"| Tanakh
    DtrH -->|"Former Prophets"| Tanakh
    Torah -->|"translated first"| Septuagint
    Tanakh --> Canon
    DSS -.->|"texts before the canon closed"| Canon

    Jesus -->|"words and deeds narrated"| Gospels
    Gospels -->|"Luke continues as Acts"| Acts
    Acts -->|"follows his missions"| Paul
    Jesus -->|"spreads his teachings"| Paul
    Gospels --> ChristianBible
    Acts --> ChristianBible
    Paul -->|"letters"| ChristianBible
    Septuagint -->|"called the Old Testament by Christians"| ChristianBible

    ChristianBible -->|"Latin translation"| Jerome
    Canon -->|"24-book text"| Masoretic
    Jerome -->|"printed edition"| Gutenberg
    Jerome -->|"official Latin Bible"| Trent
    Jerome -->|"horns of Moses from the Vulgate"| Michelangelo
    Creation -->|"Creation of Adam"| Michelangelo
    Moses -->|"statue for the tomb of Julius II"| Michelangelo
    Gutenberg -.->|"printed Bibles"| Luther
    Luther -->|"66-book Protestant canon"| Canons
    Trent -->|"Catholic canon"| Canons
    Masoretic -->|"Hebrew Bible"| Canons
    Canons --> Translations
```
