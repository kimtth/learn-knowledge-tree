```mermaid
---
title: History of Psychoanalysis
---
%% source: image00093.jpg, image00094.jpg; book pages: 96, 97
%% In the source, the lines from Hartmann and Federn merge into one line that leads to Spitz, Mahler, and Erikson.
%% Date corrected: Beck printed (1921–) -> (1921–2021). Source: Wikidata Q302849
flowchart TB
    Charcot["Charcot's neuropathology"]
    Freud["Freud (Austria, 1856–1939)"]
    Charcot --- Freud
    Breuer["Breuer (Austria, 1842–1925)<br/>Research on hysteria"]
    Freud -->|"Joint research"| Breuer
    Jung["Jungian school<br/>Jung (Switzerland, 1875–1961): Analytical psychology"]
    Freud --- Jung
    Husserl["Husserl's phenomenology"]
    Jaspers["Jaspers (Germany, 1883–1969)<br/>Phenomenological psychopathology"]
    Binswanger["Binswanger (Switzerland, 1881–1966)<br/>Existential analysis"]
    Boss["Boss (Switzerland, 1903–1990)<br/>Sexual perversion"]
    Husserl --> Jaspers
    Freud --- Jaspers
    Jaspers --- Binswanger --- Boss
    Abraham["Berlin School<br/>Abraham (Germany, 1877–1925): Theory of depression"]
    Klein["Kleinian school<br/>Klein (Austria, 1882–1960): Child analysis"]
    Bonaparte["Paris Psychoanalytic Society<br/>Bonaparte (France, 1882–1962)"]
    Ferenczi["Budapest School<br/>Ferenczi (Hungary, 1873–1933): Mutual analysis"]
    Freud --> Abraham
    Abraham --- Klein
    Freud --- Bonaparte
    Freud --- Ferenczi
    ObjectRelations["Object relations school<br/>Fairbairn (UK, 1889–1964): Object relations theory"]
    Winnicott["Winnicott (UK, 1896–1971)<br/>Transitional objects"]
    Guntrip["Guntrip (UK, 1901–1975)<br/>Positions in object relations"]
    Klein --- ObjectRelations
    ObjectRelations --- Winnicott --- Guntrip
    Lacan["Paris Freudian School (Lacanian school)<br/>Lacan (France, 1901–1981)<br/>Structuralist psychoanalysis"]
    Saussure["Saussure's linguistics"]
    Bonaparte --- Lacan
    Saussure --> Lacan
    Groddeck["Groddeck (1866–1934)<br/>The Book of the It (1923)"]
    Adler["Adlerian school<br/>Adler (Austria, 1870–1937)<br/>Individual psychology"]
    Reich["Reich (US, 1897–1957)<br/>Character analysis"]
    Marx["Marxism"]
    Marcuse["Marcuse (Germany, 1898–1979)<br/>Eros and Civilization"]
    Freud --> Groddeck
    Freud --- Adler
    Freud --- Reich
    Marx --> Reich
    Reich --- Marcuse
    NeoFreud["Neo-Freudian school<br/>Sullivan (US, 1892–1949): Interpersonal theory<br/>Horney (Germany, 1885–1952): Theory of neurosis<br/>Fromm (Germany, 1900–1980): Social psychology"]
    Freud --- NeoFreud
    Ego["Ego psychology (orthodox Freudian school)"]
    Freud --- Ego
    Anna["Anna Freud (UK, 1895–1982)<br/>Child psychoanalysis"]
    Hartmann["Hartmann (US, 1894–1970)<br/>Biological ego psychology"]
    Federn["Federn (US, 1871–1950)<br/>Phenomenological ego psychology"]
    Ego --- Anna --- Hartmann --- Federn
    Spitz["Spitz (Germany, 1887–1974)<br/>Research on infants and young children"]
    Mahler["Mahler (Hungary, 1897–1985)<br/>Research on infants and young children"]
    Erikson["Erikson (US, 1902–1994)<br/>Theory of identity"]
    Hartmann & Federn --- Spitz & Mahler & Erikson
    CBT["Cognitive behavioral therapy<br/>Ellis (US, 1913–2007)<br/>Beck (US, 1921–2021)"]
    Freud --- CBT
```