```mermaid
---
title: History of Psychology (Complete)
---
%% consolidated from: Psychology 1.md; Psychology 2.md
%% source: image00081.jpg, image00083.jpg, image00084.jpg; book pages: 84, 86, 87
%% Dotted lines are not in the source. They were added from context and research.
%% Reference: https://en.wikipedia.org/wiki/John_B._Watson
%% Reference: https://en.wikipedia.org/wiki/Pierre_Janet
%% Part 1: The body text (image00080.jpg, page 83) says that Wundt led philosophical psychology into scientific psychology.
%% Wundt appears at the end of Part 1 and at the start of Part 2. The two are merged into one node.
%% Date corrected: Thorndike printed (1876–1949) -> (1874–1949). Source: Wikidata Q309765
flowchart TB
    subgraph P1["History of Psychology 1"]
        p1_Philosophy["History of Philosophical Psychology<br/>Origins as a Discipline: Greece and the Middle Ages"]
        p1_Plato["Plato (BC 427–347)<br/>The three parts of the soul"]
        p1_Aristotle["Aristotle (BC 384–322)<br/>Hierarchy of the mind"]
        p1_Augustine["Augustine (354–430)<br/>Scheme of the mind"]
        p1_Rational["Rationalist Philosophy<br/>Francis Bacon (England 1561–1626): Novum Organum (1620)<br/>René Descartes (France 1596–1650): Passions of the Soul (1649)"]
        p1_Association["Association Psychology<br/>Thomas Hobbes (England 1588–1679): Association of ideas<br/>John Locke (England 1632–1704): Simple ideas<br/>David Hume (England 1711–1776): Skepticism<br/>John Stuart Mill (England 1806–1873): Mental chemistry"]
        p1_Science["Scientific Psychology"]
        p1_Nature["History of Naturalistic Psychology"]
        p1_Physics["History of Physics<br/>John Dalton (England 1766–1844): Research on color vision<br/>Thomas Young (England 1773–1829): Trichromatic theory"]
        p1_Anatomy["History of Anatomy<br/>Franz Joseph Gall (Germany 1758–1828): Phrenology"]
        p1_Physiology["History of Physiology<br/>Charles Bell (England 1774–1842)<br/>François Magendie (France 1783–1855): Bell–Magendie law<br/>Johannes Müller (Germany 1801–1858): Law of specific nerve energies<br/>Hermann von Helmholtz (Germany 1821–1894): Research on nerve conduction velocity"]
        p1_Pioneers["Pioneers of Modern Psychology<br/>Ernst Heinrich Weber (Germany 1795–1878): Weber's law<br/>Gustav Fechner (Germany 1801–1887): Psychophysics"]
        Wundt["Birth of Modern Psychology<br/>Experimental psychology: Wilhelm Wundt (Germany 1832–1920)<br/>Founded experimental psychology"]
    end
    subgraph P2["History of Psychology 2"]
        p2_Brentano["Act psychology<br/>Brentano (Austria, 1838–1917)<br/>Emphasis on acts of consciousness"]
        p2_Galton["Developmental psychology<br/>Galton (UK, 1822–1911)<br/>Study of genius"]
        p2_Titchener["Titchener (US, 1867–1927)<br/>Structural psychology"]
        p2_Gestalt["Gestalt psychology<br/>Wertheimer (Czech lands, 1880–1943): Law of Prägnanz<br/>Koffka (Germany, 1886–1941): Systematization of Gestalt psychology<br/>Köhler (Germany, 1887–1967): Physical Gestalten"]
        p2_Animal["Animal psychology<br/>Thorndike (US, 1874–1949): Learning in puzzle boxes<br/>Yerkes (US, 1876–1956): Study of primates"]
        p2_Lorenz["Lorenz (Austria, 1903–1989)<br/>Ethology"]
        p2_Pragmatism["James's pragmatism"]
        p2_Functional["Functional psychology<br/>Angell (US, 1869–1949)<br/>Emphasis on the role of consciousness"]
        p2_Ross["Ross (US, 1866–1951)<br/>Social psychology"]
        p2_Binet["Binet (France, 1857–1911)<br/>Measurement of intelligence"]
        p2_Piaget["Piaget (Switzerland, 1896–1980)<br/>Theory of cognitive development"]
        p2_Pavlov["Pavlov's theory of conditioned reflexes"]
        p2_Behavior["Behaviorist psychology<br/>Watson (US, 1878–1958)<br/>Stimulus–response theory"]
        p2_NeoBehavior["Neobehaviorism<br/>Tolman (US, 1886–1959): Purposive behaviorism<br/>Clark Hull (US, 1884–1952): Hypothetico-deductive method<br/>Skinner (US, 1904–1990): Radical behaviorism"]
        p2_Lewin["Lewin (Germany, 1890–1947)<br/>Field theory of behavior"]
        p2_Group["Group dynamics<br/>Research Center for Group Dynamics founded at MIT in 1945"]
        p2_Cognitive["Cognitive psychology<br/>Miller (US, 1920–2012): Plans and the Structure of Behavior (1960)<br/>Bruner (US, 1915–2016): A Study of Thinking (1956)<br/>Neisser (Germany, 1928–2012): Systematization of cognitive psychology<br/>Von Neumann (US, 1903–1957): Basic elements of cognitive systems"]
        p2_Shannon["Shannon's information theory"]
        p2_Freud["Psychoanalysis<br/>Freud (Austria, 1856–1939)"]
        p2_Charcot["French psychopathology<br/>Jean Charcot (France, 1825–1893)"]
        p2_Ribot["Ribot (France, 1839–1916)<br/>Pathological psychology"]
        p2_Janet["Janet (France, 1859–1947)<br/>Dynamic psychiatry"]
        p2_Jung["Jungian school<br/>Jung (Switzerland, 1875–1961)"]
        p2_Rogers["Rogers (US, 1902–1987)<br/>Client-centered therapy"]
        p2_Maslow["Maslow (US, 1908–1970)<br/>Humanistic psychology"]
        p2_Biology["Physiology and neurosurgery"]
        p2_Physiological["Physiological psychology"]
    end

    %% Part 1: History of Psychology 1
    p1_Philosophy --- p1_Plato
    p1_Philosophy --- p1_Aristotle
    p1_Philosophy --- p1_Augustine
    p1_Plato --- p1_Rational
    p1_Aristotle --- p1_Rational
    p1_Augustine --- p1_Rational
    p1_Rational --- p1_Association
    p1_Association -.->|"From philosophical to scientific psychology"| p1_Science
    p1_Nature -.-|"Field heading"| p1_Physics
    p1_Anatomy --- p1_Physiology
    p1_Physics --- p1_Pioneers
    p1_Pioneers --- Wundt
    p1_Science --- Wundt
    p1_Physiology --- Wundt

    %% Part 2: History of Psychology 2
    p2_Pragmatism --> p2_Functional
    p2_Pavlov --> p2_Animal
    Wundt --- p2_Titchener
    Wundt --- p2_Gestalt
    p2_Brentano --- p2_Gestalt
    p2_Animal --> p2_Lorenz
    p2_Functional --- p2_Ross
    p2_Galton --- p2_Binet
    p2_Binet --- p2_Piaget
    Wundt --- p2_Behavior
    p2_Functional --- p2_Behavior
    p2_Animal -.->|"Animal learning research became a basis of behaviorism"| p2_Behavior
    p2_Behavior --- p2_NeoBehavior
    p2_Gestalt --- p2_Lewin
    p2_Lewin --- p2_Group
    p2_Gestalt --- p2_Cognitive
    p2_NeoBehavior --- p2_Cognitive
    p2_Shannon --> p2_Cognitive
    p2_Piaget -.->|"Research on cognitive development influenced cognitive psychology"| p2_Cognitive
    p2_Freud --- p2_Charcot
    p2_Charcot --- p2_Ribot
    p2_Charcot -.-|"Studied hypnosis under Charcot"| p2_Janet
    p2_Freud --- p2_Rogers
    p2_Freud -.-|"Worked together, split in 1913"| p2_Jung
    p2_Ross --> p2_Maslow
    p2_Jung --> p2_Maslow
    p2_Biology --> p2_Physiological
    p2_NeoBehavior --- p2_Physiological

    %% Links between parts
    p1_Physiology -.->|"19th-century physiology became a basis of physiological psychology"| p2_Biology
```
