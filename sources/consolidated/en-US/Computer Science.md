```mermaid
---
title: History of Computer Science (Complete)
---
%% source: en.wikipedia "History of computer science"; en.wikipedia "History of computing hardware"; en.wikipedia "History of artificial intelligence"
%% Reference: https://en.wikipedia.org/wiki/History_of_computer_science
%% Reference: https://en.wikipedia.org/wiki/History_of_computing_hardware
%% Reference: https://en.wikipedia.org/wiki/History_of_artificial_intelligence
%% Reference: https://en.wikipedia.org/wiki/History_of_the_Internet
%% Reference: https://en.wikipedia.org/wiki/History_of_programming_languages
%% Solid lines are relations described in the sources. Dotted lines are contextual and research links.
%% Life dates were checked against each person's English Wikipedia article.
flowchart TB
    subgraph P1["Period 1: Foundations of calculation and logic (17th century–1936)"]
        Pascal["Blaise Pascal (1623–1662)<br/>Pascaline mechanical calculator (1642)"]
        Leibniz["Gottfried Wilhelm Leibniz (1646–1716)<br/>Stepped reckoner · binary numbers · a universal symbolic language"]
        Jacquard["Joseph Marie Jacquard (1752–1834)<br/>Jacquard loom (1804): patterns woven from punched cards"]
        Babbage["Charles Babbage (1791–1871)<br/>Difference Engine · Analytical Engine (1837): a general-purpose mechanical computer design"]
        Lovelace["Ada Lovelace (1815–1852)<br/>Notes on the Analytical Engine (1843): often called the first program"]
        Boole["George Boole (1815–1864)<br/>The Laws of Thought (1854): Boolean algebra"]
        Frege["Gottlob Frege (1848–1925)<br/>Begriffsschrift (1879): predicate logic"]
        Hilbert["David Hilbert (1862–1943)<br/>Hilbert's program · the Entscheidungsproblem (1928)"]
        Godel["Kurt Gödel (1906–1978)<br/>Incompleteness theorems (1931)"]
        Church["Alonzo Church (1903–1995)<br/>Lambda calculus · negative answer to the Entscheidungsproblem (1936)"]
        Turing["Alan Turing (1912–1954)<br/>Turing machine (1936) · computability<br/>Computing Machinery and Intelligence (1950): the Turing test"]
    end

    subgraph P2["Period 2: Birth of the electronic computer (1937–1959)"]
        Shannon["Claude Shannon (1916–2001)<br/>Switching circuits designed with Boolean algebra (1937)<br/>A Mathematical Theory of Communication (1948): information theory"]
        Zuse["Konrad Zuse (1910–1995)<br/>Z3 (1941): programmable electromechanical computer"]
        Atanasoff["John Vincent Atanasoff (1903–1995)<br/>Atanasoff–Berry Computer (1942): vacuum-tube digital calculator"]
        ENIAC["ENIAC (1946)<br/>J. Presper Eckert (1919–1995)<br/>John Mauchly (1907–1980)<br/>First general-purpose electronic digital computer"]
        VonNeumann["John von Neumann (1903–1957)<br/>First Draft of a Report on the EDVAC (1945): stored program · von Neumann architecture"]
        Wiener["Norbert Wiener (1894–1964)<br/>Cybernetics (1948): control and feedback"]
        Transistor["Transistor (1947, Bell Labs)<br/>William Shockley (1910–1989)<br/>John Bardeen (1908–1991)<br/>Walter Brattain (1902–1987)"]
        Kilby["Jack Kilby (1923–2005)<br/>Integrated circuit (1958, Texas Instruments)"]
        Noyce["Robert Noyce (1927–1990)<br/>Silicon planar integrated circuit (1959) · co-founds Intel"]
        Hopper["Grace Hopper (1906–1992)<br/>A-0 compiler (1952) · influence on COBOL (1959)"]
        Backus["John Backus (1924–2007)<br/>FORTRAN (1957) · Backus–Naur form"]
        McCarthy["John McCarthy (1927–2011)<br/>Coins artificial intelligence · Lisp (1958)"]
        Dartmouth["Dartmouth workshop (1956)<br/>Founding of AI as a research field"]
        Minsky["Marvin Minsky (1927–2016)<br/>Co-founds the MIT AI Lab<br/>Perceptrons (1969, with Papert)"]
        NewellSimon["Allen Newell (1927–1992)<br/>Herbert A. Simon (1916–2001)<br/>Logic Theorist (1956) · General Problem Solver"]
        Rosenblatt["Frank Rosenblatt (1928–1971)<br/>Perceptron (1958): a learning artificial neural network"]
    end

    subgraph P3["Period 3: Software and theory take shape (1960–1979)"]
        Licklider["J. C. R. Licklider (1915–1990)<br/>Man-Computer Symbiosis (1960) · the Intergalactic Computer Network"]
        Baran["Paul Baran (1926–2011)<br/>Distributed networks and message blocks (early 1960s)"]
        Davies["Donald Davies (1924–2000)<br/>Coins packet switching (1965) · NPL network"]
        ARPANET["ARPANET (1969)<br/>First large packet-switched network"]
        Moore["Gordon Moore (1929–2023)<br/>Moore's law (1965): exponential growth in transistor count"]
        Engelbart["Douglas Engelbart (1925–2013)<br/>Computer mouse · NLS demo (1968): the Mother of All Demos"]
        Dijkstra["Edsger W. Dijkstra (1930–2002)<br/>Shortest-path algorithm · Go To Statement Considered Harmful (1968)<br/>Structured programming"]
        Knuth["Donald Knuth (born 1938)<br/>The Art of Computer Programming (1968–) · analysis of algorithms · TeX"]
        Hoare["Tony Hoare (1934–2026)<br/>Quicksort (1959) · Hoare logic (1969) · CSP"]
        Codd["Edgar F. Codd (1923–2003)<br/>Relational data model (1970)"]
        Cook["Stephen Cook (born 1939)<br/>NP-completeness · Cook's theorem (1971)"]
        Karp["Richard Karp (born 1935)<br/>Karp's 21 NP-complete problems (1972)"]
        Unix["Unix (1969) · C language (1972)<br/>Dennis Ritchie (1941–2011)<br/>Ken Thompson (born 1943)"]
        PARC["Xerox PARC (founded 1970)<br/>Alto (1973): GUI · Ethernet · laser printer"]
        Kay["Alan Kay (born 1940)<br/>Smalltalk · object-oriented programming · the Dynabook"]
        TCPIP["TCP/IP (1974)<br/>Vint Cerf (born 1943)<br/>Bob Kahn (born 1938)"]
        DH["Diffie–Hellman key exchange (1976)<br/>Whitfield Diffie (born 1944)<br/>Martin Hellman (born 1945)"]
        RSA["RSA cryptosystem (1977)<br/>Ron Rivest (born 1947)<br/>Adi Shamir (born 1952)<br/>Leonard Adleman (born 1945)"]
        Apple["Apple (founded 1976)<br/>Steve Jobs (1955–2011)<br/>Steve Wozniak (born 1950)<br/>Apple II (1977) · Macintosh (1984)"]
        Gates["Bill Gates (born 1955)<br/>Microsoft (1975) · MS-DOS (1981) · Windows"]
        AIWinter1["First AI winter (1974–1980)<br/>Lighthill report (1973) · funding cuts"]
    end

    subgraph P4["Period 4: Personal computers and the Internet (1980–1999)"]
        Stallman["Richard Stallman (born 1953)<br/>GNU Project (1983) · Free Software Foundation · GPL"]
        Stroustrup["Bjarne Stroustrup (born 1950)<br/>C++ (1985)"]
        BernersLee["Tim Berners-Lee (born 1955)<br/>Proposes the World Wide Web (1989) · HTTP · HTML"]
        Torvalds["Linus Torvalds (born 1969)<br/>Linux kernel (1991)"]
        VanRossum["Guido van Rossum (born 1956)<br/>Python (1991)"]
        Gosling["James Gosling (born 1955)<br/>Java (1995): write once, run anywhere"]
        Hinton["Geoffrey Hinton (born 1947)<br/>Popularizes backpropagation (1986, with Rumelhart and Williams)"]
        LeCun["Yann LeCun (born 1960)<br/>Convolutional neural networks · LeNet (1989)"]
        Bengio["Yoshua Bengio (born 1964)<br/>Neural language model (2003)"]
        AIWinter2["Second AI winter (1987–1993)<br/>Collapse of the expert-system market"]
    end

    subgraph P5["Period 5: Deep learning and large language models (2000–present)"]
        DeepLearning["Rise of deep learning<br/>AlexNet (2012): wins the ImageNet challenge<br/>Turing Award for Hinton, LeCun and Bengio (2018)"]
        Transformer["Transformer (2017)<br/>Attention Is All You Need: an attention-based neural network"]
        LLM["Large language models<br/>GPT-3 (2020) · ChatGPT (2022)"]
    end

    Pascal --> Leibniz
    Leibniz -->|"idea of a logical calculus"| Boole
    Jacquard -->|"punched cards borrowed"| Babbage
    Babbage --> Lovelace
    Boole --> Frege
    Frege --> Hilbert
    Hilbert -->|"limits of Hilbert's program"| Godel
    Hilbert -->|"Entscheidungsproblem"| Church
    Hilbert -->|"Entscheidungsproblem"| Turing
    Godel -.-> Turing
    Church <-->|"Church–Turing thesis"| Turing
    Lovelace -.->|"Lady Lovelace's objection"| Turing

    Boole -->|"applied to switching circuits"| Shannon
    Turing -->|"universal machine"| VonNeumann
    Atanasoff -->|"Mauchly's visit"| ENIAC
    ENIAC --> VonNeumann
    Zuse -.-|"same period · developed independently"| ENIAC
    Babbage -.->|"forerunner of general-purpose computers"| Zuse
    Shannon -.-|"information and control theory in the same year"| Wiener
    VonNeumann -.-> Wiener
    ENIAC -->|"replaces vacuum tubes"| Transistor
    Transistor --> Kilby
    Transistor --> Noyce
    Kilby <-.->|"independent invention"| Noyce
    ENIAC -.-> Hopper
    Hopper -->|"the compiler idea"| Backus
    Turing -.->|"machine intelligence"| Dartmouth
    Shannon -->|"co-proposes the workshop"| Dartmouth
    McCarthy -->|"organizes the workshop"| Dartmouth
    Minsky --> Dartmouth
    Dartmouth --> NewellSimon
    Church -.->|"lambda calculus"| McCarthy
    Backus -.-|"high-level languages of the same period"| McCarthy
    Wiener -.-> Rosenblatt
    Rosenblatt <-->|"critique of perceptrons"| Minsky

    Noyce --> Moore
    Kilby -.-> Moore
    Licklider -->|"ARPA Information Processing Techniques Office"| ARPANET
    Baran --> ARPANET
    Davies --> ARPANET
    Baran <-.->|"devised independently"| Davies
    ARPANET --> TCPIP
    Licklider -.-> Engelbart
    Engelbart -->|"researchers move"| PARC
    PARC --> Kay
    Kay -.-|"object orientation"| Stroustrup
    PARC -->|"GUI adopted"| Apple
    Apple <-->|"rivalry and partnership"| Gates
    Moore -.->|"microprocessors and personal computers"| Apple
    Backus -.-> Dijkstra
    Dijkstra -.-|"structured programming · program verification"| Hoare
    Knuth -.-|"analysis of algorithms"| Hoare
    Turing -.->|"basis of computational complexity"| Cook
    Cook --> Karp
    Knuth -.-> Cook
    Frege -.->|"predicate logic"| Codd
    Unix -.-|"Bell Labs"| Shannon
    Unix --> Stroustrup
    ARPANET -.->|"security on open networks"| DH
    DH --> RSA
    Dartmouth -.-> AIWinter1
    Minsky -->|"neural network research declines"| AIWinter1

    Unix -->|"a Unix replacement"| Stallman
    Stallman -->|"combined with GNU tools"| Torvalds
    Unix -.-> Torvalds
    TCPIP --> BernersLee
    Engelbart -.->|"hypertext"| BernersLee
    Stroustrup -.-> Gosling
    Unix -.-> VanRossum
    Rosenblatt -.->|"extended to multilayer networks"| Hinton
    AIWinter1 --> AIWinter2
    Hinton --> LeCun
    Hinton -.- Bengio
    LeCun -.- Bengio

    Hinton --> DeepLearning
    LeCun --> DeepLearning
    Bengio --> DeepLearning
    AIWinter2 -.->|"revival of connectionism"| DeepLearning
    DeepLearning --> Transformer
    Bengio -.->|"attention mechanism (2014)"| Transformer
    Transformer --> LLM
    BernersLee -.->|"web-scale training data"| LLM
    VanRossum -.->|"main language of deep learning research"| DeepLearning
```
