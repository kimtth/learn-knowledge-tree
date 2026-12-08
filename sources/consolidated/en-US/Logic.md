```mermaid
---
title: History of Logic (Complete)
---
%% source: en.wikipedia "History of logic"; en.wikipedia "Logic"; en.wikipedia "Mathematical logic"
%% Reference: https://en.wikipedia.org/wiki/History_of_logic
%% Reference: https://en.wikipedia.org/wiki/Logic
%% Reference: https://en.wikipedia.org/wiki/Mathematical_logic
%% Reference: https://en.wikipedia.org/wiki/Organon
%% Reference: https://en.wikipedia.org/wiki/Term_logic
%% Reference: https://en.wikipedia.org/wiki/Diodorus_Cronus
%% Reference: https://en.wikipedia.org/wiki/Chrysippus
%% Reference: https://en.wikipedia.org/wiki/Mohism
%% Reference: https://en.wikipedia.org/wiki/Gongsun_Long
%% Reference: https://en.wikipedia.org/wiki/Nyaya
%% Reference: https://en.wikipedia.org/wiki/Dignāga
%% Reference: https://en.wikipedia.org/wiki/Dharmakirti
%% Reference: https://en.wikipedia.org/wiki/Gaṅgeśa
%% Reference: https://en.wikipedia.org/wiki/William_of_Ockham
%% Reference: https://en.wikipedia.org/wiki/Jean_Buridan
%% Reference: https://en.wikipedia.org/wiki/Port-Royal_Logic
%% Reference: https://en.wikipedia.org/wiki/Augustus_De_Morgan
%% Reference: https://en.wikipedia.org/wiki/Ernst_Schröder_(mathematician)
%% Reference: https://en.wikipedia.org/wiki/Begriffsschrift
%% Reference: https://en.wikipedia.org/wiki/Giuseppe_Peano
%% Reference: https://en.wikipedia.org/wiki/Principia_Mathematica
%% Reference: https://en.wikipedia.org/wiki/Löwenheim–Skolem_theorem
%% Reference: https://en.wikipedia.org/wiki/Thoralf_Skolem
%% Reference: https://en.wikipedia.org/wiki/Kurt_Gödel
%% Reference: https://en.wikipedia.org/wiki/Gerhard_Gentzen
%% Reference: https://en.wikipedia.org/wiki/Alan_Turing
%% Reference: https://en.wikipedia.org/wiki/L._E._J._Brouwer
%% Reference: https://en.wikipedia.org/wiki/Arend_Heyting
%% Reference: https://en.wikipedia.org/wiki/Jan_Łukasiewicz
%% Reference: https://en.wikipedia.org/wiki/Many-valued_logic
%% Reference: https://en.wikipedia.org/wiki/C._I._Lewis
%% Reference: https://en.wikipedia.org/wiki/Modal_logic
%% Reference: https://en.wikipedia.org/wiki/Saul_Kripke
%% Reference: https://en.wikipedia.org/wiki/Fuzzy_logic
%% The chart is grouped into six regions and periods. Solid lines are relations described in the sources. Dotted lines are not described directly in the sources. They were added from context and research.
%% Dates of ancient and medieval figures are uncertain and are marked with ? or by century.
flowchart TB
    subgraph P1["Ancient Greece: syllogistic and Stoic logic (5th–3rd century BC)"]
        Zeno["Zeno of Elea (490?–430? BC)<br/>Pupil of Parmenides · reductio ad absurdum · paradoxes of motion"]
        Aristotle["Aristotle (384–322 BC)<br/>First formal logician · syllogism · non-contradiction and excluded middle"]
        Organon["Organon<br/>Categories · On Interpretation · Prior and Posterior Analytics<br/>Topics · Sophistical Refutations"]
        Diodorus["Diodorus Cronus (?–284? BC)<br/>Megarian dialectician · Master argument<br/>Debate with Philo on the conditional"]
        Chrysippus["Chrysippus (279?–206? BC)<br/>Third head of the Stoa · propositional logic<br/>Stoic lekton (proposition) · over 300 works on logic"]
    end

    subgraph P2["India and China (5th century BC–14th century)"]
        Mozi["Mozi (470?–391? BC)<br/>Founder of Mohism · later Mohist canons<br/>on valid inference and correct conclusions"]
        GongsunLong["Gongsun Long (320?–250? BC)<br/>School of Names (the Logicians)<br/>'A white horse is not a horse'"]
        Nyaya["Akṣapāda Gautama (2nd century?)<br/>Nyāya Sūtras · Nyāya school<br/>Five-member schema of inference"]
        Dignaga["Dignaga (480?–540?)<br/>Buddhist logic and epistemology · Wheel of reason<br/>Apoha · perception and inference only"]
        Dharmakirti["Dharmakirti (600?–670?)<br/>Teacher at Nalanda · Pramāṇavārttika<br/>Height of Buddhist logic"]
        Gangesa["Gaṅgeśa (14th century)<br/>Founder of Navya-Nyāya ('New Logic')<br/>Tattvacintāmaṇi"]
    end

    subgraph P3["Islamic world and medieval Europe (6th–14th century)"]
        Boethius["Boethius (480?–524)<br/>Latin translations and commentaries<br/>Old Logic (Logica vetus)"]
        AlFarabi["al-Farabi (870?–950)<br/>'Second Master' · future contingents<br/>Conditional syllogisms and analogy"]
        Avicenna["Avicenna (980?–1037)<br/>Avicennian logic · temporally modalized syllogistic<br/>Hypothetical syllogism"]
        Abelard["Peter Abelard (1079–1142)<br/>Logica Ingredientibus · problem of universals"]
        Supposition["Logica nova and terminist logic (13th–14th century)<br/>Rest of the Organon recovered<br/>Supposition · syncategoremata · consequences"]
        Ockham["William of Ockham (1287?–1347)<br/>Summa Logicae (1323?) · material and formal consequence<br/>Mental terms (intentio)"]
        Buridan["Jean Buridan (1301?–1359?)<br/>Paris arts faculty · Summulae de Dialectica<br/>Treatise on Consequences"]
        Llull["Ramon Llull (1232?–1316?)<br/>Ars · conclusions drawn mechanically<br/>by concentric rings"]
    end

    subgraph P4["Early modern and algebraic logic (17th–19th century)"]
        Bacon["Francis Bacon (1561–1626)<br/>Novum Organum (1620) · rejects the syllogism<br/>Inductive method"]
        PortRoyal["Port-Royal Logic (1662)<br/>Arnauld and Nicole · Logic, or the Art of Thinking<br/>Intension and extension"]
        Leibniz["Gottfried Wilhelm Leibniz (1646–1716)<br/>Characteristica universalis · calculus ratiocinator<br/>'Let us calculate'"]
        Mill["John Stuart Mill (1806–1873)<br/>A System of Logic (1843) · Mill's methods of induction<br/>Foundations of logic in introspection"]
        DeMorgan["Augustus De Morgan (1806–1871)<br/>Formal Logic (1847) · De Morgan's laws"]
        Boole["George Boole (1815–1864)<br/>Mathematical Analysis of Logic (1847)<br/>The Laws of Thought (1854) · algebra of logic"]
        Peirce["Charles Sanders Peirce (1839–1914)<br/>Logic of relations · quantifiers (1885)<br/>Single connective 'neither…nor' (1880)"]
        Schroder["Ernst Schröder (1841–1902)<br/>Lectures on the Algebra of Logic (1890–1905)"]
    end

    subgraph P5["Logicism and metamathematics (1879–1940)"]
        Frege["Gottlob Frege (1848–1925)<br/>Begriffsschrift (1879) · quantifiers and variables<br/>Logicism · Grundgesetze (1893–1903)"]
        Peano["Giuseppe Peano (1858–1932)<br/>Peano axioms (1889) · logical notation"]
        Russell["Bertrand Russell (1872–1970)<br/>Russell's paradox (1901) · logicism<br/>The Principles of Mathematics (1903)"]
        PM["Principia Mathematica (1910–1913)<br/>Whitehead and Russell · theory of types"]
        Hilbert["David Hilbert (1862–1943)<br/>Hilbert's program (1920s) · finitist consistency proofs<br/>Entscheidungsproblem"]
        LowenheimSkolem["Löwenheim–Skolem theorem<br/>Löwenheim (1915) · Skolem (1920)<br/>Starting point of model theory"]
        Godel["Kurt Gödel (1906–1978)<br/>Completeness theorem (1929)<br/>Incompleteness theorems (1931)"]
        Tarski["Alfred Tarski (1901–1983)<br/>Semantic theory of truth (1933)<br/>Logical consequence · model theory"]
        Gentzen["Gerhard Gentzen (1909–1945)<br/>Natural deduction · sequent calculus<br/>Consistency of Peano arithmetic (1936)"]
        Church["Alonzo Church (1903–1995)<br/>Lambda calculus · undecidability (1936)"]
        Turing["Alan Turing (1912–1954)<br/>Turing machine (1936) · halting problem<br/>Church–Turing thesis"]
    end

    subgraph P6["Non-classical logic and logic after World War II (20th century)"]
        Lukasiewicz["Jan Łukasiewicz (1878–1956)<br/>Three-valued logic (1917, 1920) · Polish notation<br/>Lwów–Warsaw school"]
        Lewis["C. I. Lewis (1883–1964)<br/>Strict implication (1912) · first modal systems<br/>Symbolic Logic (1932)"]
        Brouwer["L. E. J. Brouwer (1881–1966)<br/>Intuitionism · doubts the law of excluded middle<br/>Brouwer–Hilbert controversy"]
        Heyting["Arend Heyting (1898–1980)<br/>First formal intuitionistic logic (1930)"]
        Kripke["Saul Kripke (1940–2022)<br/>Possible-world semantics (1959, 1963)<br/>Naming and Necessity (1980)"]
        Zadeh["Lotfi A. Zadeh (1921–2017)<br/>Fuzzy sets and fuzzy logic (1965)"]
        PostWar["Four branches of mathematical logic (after 1945)<br/>Model theory · proof theory<br/>Computability theory · set theory"]
    end

    Zeno -.->|"Eleatic dialectic"| Diodorus
    Zeno -.-> Aristotle
    Aristotle --> Organon
    Aristotle -->|"future contingents → Master argument"| Diodorus
    Diodorus -->|"Stoics systematize Megarian logic"| Chrysippus

    Mozi -->|"offshoot: School of Names"| GongsunLong
    Nyaya ---|"rival Buddhist and Nyāya logicians"| Dignaga
    Dignaga --> Dharmakirti
    Nyaya -->|"Navya-Nyāya"| Gangesa
    Dharmakirti -.->|"influence on Nyāya"| Gangesa

    Organon -->|"Old Logic in Latin"| Boethius
    Boethius --> Abelard
    Organon -->|"Aristotelian logic in Arabic"| AlFarabi
    Chrysippus -.->|"Stoic conditional syllogisms"| AlFarabi
    AlFarabi --> Avicenna
    Organon -->|"Logica nova recovered"| Supposition
    Abelard -.-> Supposition
    Avicenna -->|"intentio · conceptualism"| Ockham
    Supposition -->|"theory of consequences"| Ockham
    Ockham ---|"similar accounts of consequences"| Buridan

    Organon -->|"Novum Organum answers the Organon"| Bacon
    Supposition -->|"term-logic framework"| PortRoyal
    PortRoyal -->|"intension and extension"| Leibniz
    Llull -->|"Leibniz read Llull"| Leibniz
    Bacon -.->|"inductive logic"| Mill
    Avicenna -.->|"methods of agreement and difference"| Mill
    Dignaga -.-|"compared with Mill's methods"| Mill
    DeMorgan -->|"friend · published the same week (1847)"| Boole
    Organon -->|"under, over and beyond Aristotle"| Boole
    Leibniz -.->|"same conception of logic"| Boole
    Boole -->|"algebraic school"| Peirce
    Boole --> Schroder
    Peirce -->|"relations and quantifiers"| Schroder

    Leibniz -.->|"calculus ratiocinator"| Frege
    Boole -->|"critique of Boole's calculus"| Frege
    Mill -->|"psychologism rejected"| Frege
    Peirce ---|"quantifiers independently"| Frege
    Boole & Schroder -->|"logical apparatus"| Peano
    Peano -->|"1900 Paris congress"| Russell
    Frege -->|"Russell's paradox"| Russell
    Russell --> PM
    Schroder -->|"Peirce–Schröder notation"| LowenheimSkolem
    Hilbert -->|"program refuted"| Godel
    LowenheimSkolem -->|"completeness implicit in Skolem"| Godel
    Godel -.-|"dominate the 1930s"| Tarski
    Hilbert -->|"assistant (1935–1939)"| Gentzen
    Hilbert -->|"Entscheidungsproblem"| Church
    Hilbert -->|"Entscheidungsproblem"| Turing
    Godel -->|"starting point"| Turing
    Church -->|"doctoral advisor"| Turing

    Organon -->|"sea-battle argument"| Lukasiewicz
    Lukasiewicz -->|"teacher"| Tarski
    PM -->|"critique of material implication"| Lewis
    Organon -.->|"beginnings of modal logic"| Lewis
    Lewis -.->|"semantics for modal systems"| Kripke
    Brouwer ---|"Brouwer–Hilbert controversy"| Hilbert
    Brouwer -->|"student · formalizes intuitionism"| Heyting
    Kripke -.->|"Kripke models for intuitionistic logic"| Heyting
    Lukasiewicz -->|"infinite-valued logic (1920s)"| Zadeh
    Tarski -->|"model theory"| PostWar
    Gentzen -->|"proof theory"| PostWar
    Turing & Church -->|"computability theory"| PostWar
    Godel -->|"constructible sets"| PostWar
```
