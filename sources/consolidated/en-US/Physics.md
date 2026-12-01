```mermaid
---
title: History of Physics (Complete)
---
%% consolidated from: The Origins of Physics.md; Physics.md
%% source: image00213.jpg, image00217.jpg; book pages: 220, 224
%% Dotted lines are not in the source. They were added from context and research.
%% Reference: https://www.britannica.com/biography/Gustav-Robert-Kirchhoff
%% Reference: https://www.nobelprize.org/prizes/physics/1921/einstein/facts/
%% Reference: https://www.nobelprize.org/prizes/physics/1969/gell-mann/facts/
%% Reference: https://www.aps.org/apsnews/2007/12/december-1938-discovery-nuclear-fission
flowchart TB
    subgraph P1["The Origins of Physics"]
        p1_EraAncient["Ancient physics"]
        p1_EraMedieval["Medieval physics"]
        p1_EraDawn["Dawn of modern science"]
        p1_EraClassical["Beginning of classical physics"]
        p1_Greek["Greek natural philosophy<br/>Thales (BC 624?–546?): Search for the arche (first principle)"]
        p1_Aristotle["Aristotle's system of natural philosophy<br/>Aristotle (BC 384–322)"]
        p1_Ptolemy["Ptolemy's astronomy<br/>Claudius Ptolemy (83?–168?)"]
        p1_Arabia["Arabic science<br/>Al-Ma'mun (786–833): House of Wisdom"]
        p1_Buridan["Buridan's natural philosophy<br/>Jean Buridan (France, 1295?–1358)"]
        p1_Christian["Christian theology"]
        p1_Copernicus["Copernican revolution<br/>Copernicus (Poland, 1473–1543): Heliocentrism"]
        p1_Alhazen["Ibn al-Shatir (1304–1375)"]
        p1_Magical["Magical view of nature<br/>Paracelsus (Switzerland, 1493–1541): Alchemy"]
        p1_Rheticus["Rheticus (Austria, 1514–1574)<br/>On the Revolutions of the Heavenly Spheres (1543)"]
        p1_Brahe["Court astronomy<br/>Tycho Brahe (Denmark, 1546–1601)"]
        p1_Mechanical["Mechanical view of nature"]
        p1_Kepler["Kepler (Germany, 1571–1630)<br/>Laws of planetary motion"]
        p1_Galileo["Galileo (Italy, 1564–1642)<br/>Law of falling bodies"]
        p1_Bacon["Bacon (England, 1561–1626)<br/>Experimental science"]
        p1_Descartes["Descartes (France, 1596–1650)<br/>Law of inertia"]
        p1_Newton["Newtonian mechanics<br/>Newton (England, 1642–1727)<br/>Principia (1687)"]
        p1_Laplace["Laplace (France, 1749–1827)<br/>Imponderable matter"]
        p1_Malus["Malus (France, 1775–1812)<br/>Discovery of polarization"]
        p1_Biot["Biot (France, 1774–1862)<br/>Biot–Savart law"]
        p1_Oersted["Oersted (Denmark, 1777–1851)<br/>Discovery of the magnetic effect of current"]
        p1_Ampere["Ampère (France, 1775–1836)<br/>Electromagnetic theory"]
        Faraday["Faraday (England, 1791–1867)<br/>Field theory"]
        p1_Fresnel["Fresnel (France, 1788–1827)<br/>Wave theory"]
    end
    subgraph P2["History of Physics"]
        p2_EraClassical["Completion of classical physics"]
        p2_EraModern["Beginning of modern physics"]
        p2_Electromagnetism["Electromagnetism<br/>Maxwell (UK, 1831–1879)<br/>Maxwell's equations"]
        p2_Kirchhoff["Kirchhoff (born in Prussia, 1824–1887)<br/>Study of spectral distribution<br/>Established spectral analysis with Robert Bunsen"]
        p2_Balmer["Balmer (Switzerland, 1825–1898)<br/>Balmer series in the hydrogen spectrum"]
        p2_Wien["Wien (Germany, 1864–1928)<br/>Radiation law"]
        p2_Quantum["Quantum mechanics"]
        p2_Planck["Planck (Germany, 1858–1947)<br/>Discovery of the quantum: Hypothesis of energy quanta in blackbody radiation (1900)"]
        p2_Hertz["Hertz (Germany, 1857–1894)<br/>Discovery of electromagnetic waves"]
        p2_Einstein["Einstein (born in Germany, 1879–1955)<br/>Explained the photoelectric effect with light quanta (1905) · Relativity"]
        p2_DeBroglie["De Broglie (France, 1892–1987)<br/>Matter waves"]
        p2_Bohr["Bohr (Denmark, 1885–1962)<br/>Atomic structure"]
        p2_Thomson["Thomson (UK, 1856–1940)<br/>Research on atomic structure"]
        p2_Rutherford["Rutherford (New Zealand, 1871–1937)<br/>Nuclear model of the atom"]
        p2_Schrodinger["Schrödinger (Austria, 1887–1961)<br/>Schrödinger equation"]
        p2_Heisenberg["Heisenberg (Germany, 1901–1976)<br/>Uncertainty principle"]
        p2_Particle["Particle physics<br/>Hideki Yukawa (Japan, 1907–1981)<br/>Meson hypothesis"]
        p2_Feynman["Feynman (US, 1918–1988)<br/>Quantum electrodynamics · Feynman diagrams"]
        p2_GellMann["Gell-Mann (US, 1929–2019)<br/>Quark model"]
        p2_Meitner["Meitner (Austria, 1878–1968)<br/>Nuclear fission of uranium<br/>Explained fission physically with Otto Frisch (1938–1939)"]
        p2_Oppenheimer["Oppenheimer (US, 1904–1967)<br/>Building the atomic bomb: Director of the Manhattan Project's Los Alamos Laboratory"]
        p2_Fission["Otto Hahn · Fritz Strassmann<br/>Experimental evidence of nuclear fission (1938)"]
    end
    p1_EraAncient --> p1_EraMedieval --> p1_EraDawn --> p1_EraClassical
    p1_EraAncient -.- p1_Aristotle
    p1_EraMedieval -.- p1_Buridan
    p1_EraDawn -.- p1_Copernicus
    p1_EraClassical -.- p1_Newton
    p1_Greek --> p1_Aristotle
    p1_Aristotle --> p1_Arabia
    p1_Aristotle --> p1_Buridan
    p1_Christian --> p1_Buridan
    p1_Ptolemy --> p1_Copernicus
    p1_Arabia --- p1_Alhazen --- p1_Copernicus
    p1_Copernicus --- p1_Rheticus --- p1_Brahe
    p1_Copernicus --> p1_Mechanical
    p1_Mechanical --- p1_Galileo
    p1_Brahe --- p1_Kepler --- p1_Galileo
    p1_Magical --- p1_Bacon
    p1_Galileo --- p1_Descartes
    p1_Bacon --- p1_Descartes
    p1_Galileo --> p1_Newton
    p1_Newton --- p1_Laplace --- p1_Malus
    p1_Laplace --- p1_Biot --- p1_Ampere
    p1_Oersted --- p1_Ampere
    p1_Ampere --- Faraday & p1_Fresnel
    p2_EraClassical --> p2_EraModern
    Faraday --> p2_Electromagnetism
    p2_Kirchhoff --- p2_Balmer
    p2_EraClassical -.- p2_Electromagnetism
    p2_EraModern -.- p2_Quantum
    p2_Balmer --- p2_Wien
    p2_Quantum --- p2_Planck
    p2_Wien ---|"Blackbody radiation"| p2_Planck
    p2_Planck --- p2_Hertz
    p2_Electromagnetism --- p2_Hertz
    p2_Planck -->|"Applied the idea of energy quanta to light"| p2_Einstein
    p2_Einstein --- p2_DeBroglie
    p2_Planck --> p2_Bohr
    p2_Thomson --- p2_Rutherford
    p2_Rutherford -->|"Added quantum conditions to the nuclear model"| p2_Bohr
    p2_Balmer -.-|"The Bohr model explains the hydrogen spectrum"| p2_Bohr
    p2_DeBroglie --- p2_Schrodinger
    p2_Bohr --- p2_Schrodinger
    p2_Schrodinger --- p2_Heisenberg
    p2_Bohr --> p2_Particle
    p2_Particle --- p2_Feynman
    p2_Feynman --- p2_GellMann
    p2_Rutherford --- p2_Meitner --- p2_Oppenheimer
    p2_Fission -.->|"Interpreted the experimental results"| p2_Meitner
    p1_EraClassical -.->|"Classical physics was completed in the 19th century"| p2_EraClassical
    p1_Fresnel -.->|"Maxwell explained light as an electromagnetic wave (1865)"| p2_Electromagnetism
```
