```mermaid
---
title: History of Mathematics (Complete)
---
%% consolidated from: The Origins of Mathematics.md; Mathematics.md
%% source: image00249.jpg, image00251.jpg; book pages: 256, 258
%% Dotted lines are not in the source. They were added from context and research.
%% ① Two lines below Viète continue elsewhere. Their endpoints are not visible on this page.
%% ① The vertical era line on the left runs from "The age of ancient Greek geometry" to "The age of algebra".
%% ② Lines at the top continue from an earlier chart. Starting points not visible here are omitted.
%% ② The vertical era line on the left is marked "Age of arithmetic" and "Age of abstract mathematics".
%% The two lines leaving Viète are joined with solid lines to the two lines that enter Fermat and Descartes at the top of page 258.
%% Reference: https://mathshistory.st-andrews.ac.uk/Chronology/8/
%% Reference: https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/
%% Reference: https://mathshistory.st-andrews.ac.uk/Biographies/Noether_Emmy/
flowchart TB
    subgraph P1["The Origins of Mathematics"]
        p1_era["The age of ancient Greek geometry"]
        p1_algebra["The age of algebra"]
        p1_egypt["Egyptian surveying methods"]
        p1_thales["Thales<br/>(624?–546? BC)<br/>Pioneer of geometry"]
        p1_pyth["Pythagoras<br/>(582–496 BC)<br/>Pythagorean theorem"]
        p1_soph["Sophists"]
        p1_plato["Platonic school"]
        p1_elea["Eleatic school<br/>Zeno (490?–430? BC)<br/>Parmenides (500? BC–unknown)<br/>Paradoxes"]
        p1_eudox["Eudoxus<br/>(400?–347? BC)<br/>Theory of proportions"]
        p1_nature["Aristotle’s natural philosophy"]
        p1_arab["Arabic mathematics"]
        p1_schol["Scholasticism<br/>Aristotle (384–322 BC)<br/>Mathematical treatment of natural philosophy"]
        p1_school["Pythagorean school"]
        p1_euclid["Euclid<br/>(330?–275? BC)<br/>Systematization of geometry"]
        p1_arch["Archimedes<br/>(287–212 BC)<br/>Quadrature<br/>Apollonius (262?–190? BC)<br/>Theory of conic sections"]
        p1_khwar["Al-Khwarizmi<br/>(800–845?)<br/>Notation for unknown quantities"]
        p1_rame["Petrus Ramus<br/>(France, 1515–1572)<br/>From geometry to analysis"]
        p1_viete["François Viète<br/>(France, 1540–1603)<br/>Algebraic notation"]
    end
    subgraph P2["History of Mathematics"]
        p2_ArithEra["Age of arithmetic"]
        p2_AbstractEra["Age of abstract mathematics"]
        p2_Renaissance["Italian Renaissance"]
        p2_Pacioli["Pacioli (Italy, 1445?–1517)<br/>Systematic bookkeeping"]
        p2_Cardano["Cardano (Italy, 1501–1576)<br/>Solution of cubic equations<br/>Published solutions in Ars Magna (1545)"]
        p2_DelFerro["Scipione del Ferro (Italy, 1465–1526)<br/>Solved one type of cubic equation"]
        p2_Tartaglia["Niccolò Tartaglia (Italy, c. 1500–1557)<br/>Independently found a solution to a cubic equation"]
        p2_Ferrari["Ferrari (Italy, 1522–1565)<br/>General solution of quartic equations"]
        p2_Bombelli["Bombelli (Italy, 1526–1572)<br/>Higher-degree equations"]
        p2_Fermat["Fermat (France, 1607?–1665)<br/>Independently developed analytic geometry"]
        p2_Descartes["Descartes (France, 1596–1650)<br/>Analytic geometry"]
        p2_Leibniz["Leibniz (Germany, 1646–1716)<br/>Established calculus"]
        p2_Kepler["Kepler (Germany, 1571–1630)<br/>Laws of planetary motion"]
        p2_Newton["Newton (1643–1727, Gregorian calendar)<br/>Calculus · Differential equations"]
        p2_Euler["Euler (Switzerland, 1707–1783)<br/>Introduction to the Analysis of the Infinite (1748)"]
        p2_DAlambert["D'Alembert (France, 1717–1783)<br/>Motion of a vibrating string"]
        p2_Gauss["Gauss (Germany, 1777–1855)<br/>Number theory"]
        p2_Cauchy["Cauchy (France, 1789–1857)<br/>Complex analysis"]
        p2_Galois["Galois (France, 1811–1832)<br/>Group theory"]
        p2_Weierstrass["Weierstrass (Germany, 1815–1897)<br/>Arithmetization of analysis"]
        p2_Bolzano["Bolzano (Czech lands, 1781–1848)<br/>Intermediate value theorem"]
        p2_Fourier["Fourier (France, 1768–1830)<br/>Fourier analysis"]
        p2_Dedekind["Dedekind (Germany, 1831–1916)<br/>Theory of the real numbers"]
        p2_Lobachevsky["Lobachevsky (Russia, 1792–1856)<br/>Non-Euclidean geometry"]
        p2_Bolyai["János Bolyai (Hungary, 1802–1860)"]
        p2_Cantor["Georg Cantor (born in the Russian Empire, worked in Germany, 1845–1918)<br/>Set theory"]
        p2_Frege["Frege (Germany, 1848–1925)"]
        p2_Hilbert["Hilbert (Germany, 1862–1943)<br/>Abstract mathematics"]
        p2_Godel["Gödel (Czech lands, 1906–1978)<br/>Incompleteness theorems"]
        p2_Russell["Russell (UK, 1872–1970)<br/>Foundations of mathematics"]
        p2_Noether["Emmy Noether (Germany, 1882–1935)<br/>Abstract algebra · Structure of rings and ideals"]
    end
    p1_era --- p1_algebra
    p1_egypt --> p1_thales
    p1_thales --- p1_pyth
    p1_soph --- p1_pyth
    p1_plato --- p1_elea
    p1_soph --- p1_elea
    p1_nature --- p1_arab
    p1_nature --- p1_schol
    p1_elea --- p1_schol
    p1_pyth --- p1_school --- p1_euclid
    p1_euclid --- p1_schol
    p1_euclid --- p1_arch
    p1_khwar --- p1_rame
    p1_schol --- p1_rame
    p1_rame --- p1_viete
    p1_era -.-|"Start of the age of geometry"| p1_thales
    p1_algebra -.-|"Center of the age of algebra"| p1_arab
    p1_plato -.-|"Worked at Plato's Academy"| p1_eudox
    p1_eudox -.->|"His theory of proportions underlies Book V of the Elements"| p1_euclid
    p2_ArithEra --- p2_AbstractEra
    p2_Cardano --- p2_Pacioli --- p2_Ferrari
    p2_Cardano --- p2_Bombelli --- p2_Ferrari
    p2_Bombelli --- p2_Newton
    p2_Descartes --- p2_Leibniz
    p2_Descartes --- p2_Kepler
    p2_Newton --- p2_Euler
    p2_Newton --- p2_DAlambert
    p2_Leibniz --- p2_DAlambert
    p2_Leibniz --- p2_Gauss --- p2_Cauchy --- p2_Galois
    p2_Galois --- p2_Weierstrass
    p2_DAlambert --- p2_Fourier
    p2_Weierstrass --- p2_Bolzano --- p2_Fourier --- p2_Euler
    p2_Weierstrass --- p2_Dedekind --- p2_Cantor
    p2_Cantor --- p2_Lobachevsky --- p2_Frege
    p2_Cantor --- p2_Frege
    p2_Cantor --- p2_Hilbert --- p2_Godel
    p2_Renaissance -.-|"Algebra in Renaissance Italy"| p2_Pacioli & p2_Cardano
    p2_DelFerro & p2_Tartaglia -.->|"Solutions to cubic equations"| p2_Cardano
    p2_Ferrari -.->|"Cardano's student · His quartic solution appeared in Ars Magna"| p2_Cardano
    p2_Fermat -.-|"Independently developed analytic geometry"| p2_Descartes
    p2_Kepler -.->|"Laws of planetary motion explained by universal gravitation"| p2_Newton
    p2_Newton -.-|"Independently developed calculus"| p2_Leibniz
    p2_Lobachevsky -.-|"Independently published non-Euclidean geometry"| p2_Bolyai
    p2_Frege -.-|"Russell told him of a paradox by letter (1902)"| p2_Russell
    p2_Hilbert -.-|"Mathematicians active in Göttingen"| p2_Noether
    p2_ArithEra -.-|"Arithmetization of analysis"| p2_Weierstrass
    p2_AbstractEra -.-|"Abstract mathematics"| p2_Hilbert
    p1_algebra --- p2_ArithEra
    p1_viete --- p2_Fermat
    p1_viete --- p2_Descartes
    p1_arab -.->|"Arabic algebra reached Renaissance Italy through medieval Europe"| p2_Renaissance
```
