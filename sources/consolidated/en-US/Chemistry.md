```mermaid
---
title: History of Chemistry (Complete)
---
%% consolidated from: The Origins of Chemistry.md; Chemistry 1.md; Chemistry 2.md
%% source: image00237.jpg, image00239.jpg, image00241.jpg; book pages: 244, 246, 248
%% Dotted lines are not in the source. They were added from context and research.
%% ② The lines entering at the top continue from the earlier chart "The Origins of Chemistry" (Boyle, Van Helmont, Torricelli). The line leaving at the lower left continues to Gay-Lussac in "History of Chemistry 2".
%% ③ The line entering at the upper left continues from "History of Chemistry 1". The line entering above Berzelius has no visible starting point, so it was not guessed.
%% Reference: https://www.britannica.com/science/oxygen
%% Reference: https://www.britannica.com/science/chemistry/The-chemical-revolution
%% Reference: https://www.sciencehistory.org/education/scientific-biographies/jons-jakob-berzelius/
%% Reference: https://www.nobelprize.org/prizes/chemistry/1903/arrhenius/facts/
%% Reference: https://www.nobelprize.org/prizes/physics/1901/rontgen/facts/
%% Reference: https://www.nobelprize.org/prizes/physics/1903/summary/
%% Reference: https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/
%% Reference: https://arxiv.org/abs/2511.01132
%% Misprint corrected: printed "X-ray discovery (as in the source) · Discovery of natural radioactivity (1896)" -> "Discovery of natural radioactivity (1896)". Becquerel discovered radioactivity; X-rays were discovered by Röntgen.
flowchart TB
    subgraph P1["The Origins of Chemistry"]
        p1_EraRoots["Roots of chemistry"]
        p1_EraAlchemy["Age of alchemy"]
        EraDawn["Dawn of modern chemistry"]
        p1_Egypt["Chemical techniques in Egypt<br/>Fermentation and metallurgy"]
        p1_Arabia["Arabic chemistry<br/>Jabir ibn Hayyan (720?–815?)"]
        p1_Aristotle["Ancient Greece<br/>Aristotle (384–322 BC)<br/>Theory of the four elements"]
        p1_Democritus["Democritus (460–370 BC)<br/>Atomic theory"]
        p1_Magnus["Albertus Magnus (Germany, 1193–1280)<br/>Wrote about arsenic"]
        p1_Roger["Roger Bacon (England, 1214–1294)<br/>Experimental research"]
        p1_Alchemy["Alchemy<br/>Agricola (Germany, 1494–1555)<br/>Compiled the knowledge of metallurgy"]
        p1_Paracelsus["Paracelsus (Switzerland, 1493–1541)"]
        Torricelli["Torricelli (Italy, 1608–1647)<br/>Theory of the vacuum"]
        Helmont["Van Helmont (Belgium, 1579–1644)<br/>Discovery of carbon dioxide"]
        Boyle["Boyle (Ireland, 1627–1691)<br/>The Sceptical Chymist (1661)"]
        Becher["Becher (Germany, 1635–1682)<br/>Research on combustible substances"]
    end
    subgraph P2["History of Chemistry 1"]
        p2_EraEstablish["Establishment of modern chemistry"]
        p2_Stahl["Stahl (Germany, 1660–1734)<br/>Phlogiston theory"]
        p2_Cavendish["Henry Cavendish (UK, 1731–1810)<br/>Discovery of gas production · Study of the properties of hydrogen"]
        p2_Black["Joseph Black (Scottish chemist, 1728–1799)<br/>Study of carbon dioxide"]
        p2_Priestley["Joseph Priestley (UK, 1733–1804)<br/>Dephlogisticated air: Independently obtained oxygen (1774)"]
        p2_Scheele["Carl Wilhelm Scheele (1742–1786)<br/>Obtained oxygen before Priestley but published later"]
        p2_Rutherford["Daniel Rutherford (UK, 1749–1819)<br/>Phlogisticated air: Isolated and reported nitrogen (1772)"]
        p2_Pascal["Pascal (France, 1623–1662)<br/>Vacuum experiments"]
        p2_Boscovich["Boscovich (born in the Republic of Ragusa, 1711–1787)<br/>Particle theory"]
        p2_Lavoisier["Antoine Lavoisier (France, 1743–1794)<br/>Established chemical method: Explained combustion with oxygen and refuted phlogiston theory"]
        p2_Richter["Richter (Germany, 1762–1807)<br/>Quantitative chemistry"]
        p2_Proust["Joseph Louis Proust (France, 1754–1826)<br/>Law of definite proportions"]
        p2_Dalton["Dalton (UK, 1766–1844)<br/>Table of atomic weights"]
    end
    subgraph P3["History of Chemistry 2"]
        p3_Era20["20th-century chemistry"]
        p3_GayLussac["Gay-Lussac (France, 1778–1850)<br/>Law of combining volumes"]
        p3_Avogadro["Avogadro (Italy, 1776–1856)<br/>Molecular hypothesis"]
        p3_Berzelius["Jöns Jakob Berzelius (Sweden, 1779–1848)<br/>Established chemical symbols · Measured atomic weights<br/>Separated organic and inorganic chemistry"]
        p3_Hess["Hess (Switzerland, 1802–1850)<br/>Hess's law"]
        p3_Helmholtz["Helmholtz (Germany, 1821–1894)<br/>Chemical thermodynamics"]
        p3_Arrhenius["Arrhenius (Sweden, 1859–1927)<br/>Theory of electrolytic dissociation"]
        p3_Ostwald["Ostwald (Germany, 1853–1932)<br/>Established physical chemistry"]
        p3_Kekule["Kekulé (Germany, 1829–1896)<br/>Theory of valence"]
        p3_Couper["Couper (UK, 1831–1892)<br/>Structural formulas"]
        p3_Organic["Organic chemistry"]
        p3_Inorganic["Inorganic chemistry"]
        p3_Staudinger["Staudinger (Germany, 1881–1965)<br/>Macromolecular theory"]
        p3_Polymer["Polymer chemistry"]
        p3_Mendeleev["Mendeleev (Russia, 1834–1907)<br/>Periodic table"]
        p3_Roentgen["Wilhelm Röntgen (Germany, 1845–1923)<br/>Discovery of X-rays (1895)"]
        p3_Becquerel["Henri Becquerel (France, 1852–1908)<br/>Discovery of natural radioactivity (1896)"]
        p3_Curie["Marie Skłodowska Curie (1867–1934) · Pierre Curie (1859–1906)<br/>Discovery of radioactive elements: Polonium and radium (1898)"]
        p3_Rutherford["Ernest Rutherford (born in New Zealand, 1871–1937)<br/>Discovery of the atomic nucleus · Research on radioactivity"]
        p3_Quantum["Quantum chemistry<br/>Walter Heitler and Fritz London explained bonding in the hydrogen molecule using quantum mechanics (1927)"]
    end
    p1_EraRoots --> p1_EraAlchemy --> EraDawn
    p1_Egypt --> p1_Arabia
    p1_EraRoots -.- p1_Egypt
    p1_EraAlchemy -.- p1_Alchemy
    EraDawn -.- Boyle
    p1_Aristotle --- p1_Arabia
    p1_Aristotle --- p1_Democritus
    p1_Arabia --- p1_Magnus
    p1_Arabia --> p1_Alchemy
    p1_Roger --- p1_Paracelsus
    p1_Arabia --- p1_Paracelsus
    p1_Democritus --> Torricelli
    p1_Paracelsus --- Helmont
    p1_Alchemy --- Boyle
    Helmont --- Boyle
    Boyle --- Becher
    Helmont --- Becher
    EraDawn --> p2_EraEstablish
    EraDawn -.- Boyle
    p2_EraEstablish -.- p2_Lavoisier
    Helmont --- Boyle
    Helmont --- Becher
    Boyle --- Becher --- p2_Stahl
    p2_Stahl --- p2_Cavendish
    Helmont --- p2_Black
    p2_Stahl --- p2_Black
    p2_Stahl --- p2_Priestley
    p2_Stahl --- p2_Rutherford
    p2_Black -.->|"Black's student"| p2_Rutherford
    Torricelli --- p2_Pascal --- p2_Boscovich
    p2_Boscovich --- p2_Rutherford
    Boyle --- p2_Lavoisier
    p2_Priestley -->|"Interpreted his oxygen experiments"| p2_Lavoisier
    p2_Scheele -.-|"Independent research on oxygen"| p2_Priestley
    p2_Lavoisier --- p2_Richter --- p2_Dalton
    p2_Richter --- p2_Proust
    p3_GayLussac --- p3_Avogadro
    p3_GayLussac --- p3_Hess --- p3_Arrhenius
    p3_Arrhenius ---|"Research in physical chemistry"| p3_Ostwald
    p3_Hess --- p3_Helmholtz
    p3_Berzelius --- p3_Kekule
    p3_Kekule ---|"Carbon bonding and structural theory"| p3_Couper
    p3_Organic --- p3_Kekule & p3_Couper
    p3_Couper --- p3_Curie
    p3_Berzelius --- p3_Inorganic --- p3_Mendeleev
    p3_Mendeleev --- p3_Becquerel
    p3_Roentgen -.->|"Prompted research on emissions from fluorescent materials"| p3_Becquerel
    p3_Becquerel -->|"Further research on natural radioactivity"| p3_Curie
    p3_Curie ---|"Research on radioactivity"| p3_Rutherford
    p3_Rutherford --- p3_Quantum
    p3_Avogadro --- p3_Staudinger --- p3_Polymer
    p3_Organic --- p3_Staudinger
    p3_Era20 -.- p3_Polymer
    p3_Era20 -.- p3_Quantum
    p2_Cavendish --> p3_GayLussac
    p2_EraEstablish -.->|"Through the 19th century to 20th-century chemistry"| p3_Era20
    p2_Dalton -.->|"Measured atomic weights building on Dalton's atomic theory"| p3_Berzelius
```
