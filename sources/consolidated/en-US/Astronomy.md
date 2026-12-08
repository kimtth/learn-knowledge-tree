```mermaid
---
title: History of Astronomy (Complete)
---
%% source: en.wikipedia "History of astronomy"; en.wikipedia "Astrophysics"; en.wikipedia "Astronomical spectroscopy"
%% Reference: https://en.wikipedia.org/wiki/History_of_astronomy
%% Reference: https://en.wikipedia.org/wiki/Astrophysics
%% Reference: https://en.wikipedia.org/wiki/Astronomical_spectroscopy
%% Reference: https://en.wikipedia.org/wiki/Babylonian_astronomy
%% Reference: https://en.wikipedia.org/wiki/Chinese_astronomy
%% Reference: https://en.wikipedia.org/wiki/Almagest
%% Reference: https://en.wikipedia.org/wiki/Maragheh_observatory
%% Reference: https://en.wikipedia.org/wiki/SN_1054
%% Reference: https://en.wikipedia.org/wiki/Hertzsprung%E2%80%93Russell_diagram
%% Reference: https://en.wikipedia.org/wiki/Great_Debate_(astronomy)
%% Reference: https://en.wikipedia.org/wiki/Chandrasekhar_limit
%% Reference: https://en.wikipedia.org/wiki/Dark_matter
%% Reference: https://en.wikipedia.org/wiki/Radio_astronomy
%% Reference: https://en.wikipedia.org/wiki/Cosmic_microwave_background
%% Reference: https://en.wikipedia.org/wiki/Discovery_of_Neptune
%% Reference: https://en.wikipedia.org/wiki/Accelerating_expansion_of_the_universe
%% Reference: https://en.wikipedia.org/wiki/First_observation_of_gravitational_waves
%% The chart is grouped into six periods. Solid lines are relations described in the sources. Dotted lines are not described directly in the sources. They were added from context and research.
%% Dates of ancient and early medieval astronomers are uncertain and are marked with ?.
flowchart TB
    subgraph P1["Ancient astronomy: Mesopotamia and the Greek world (c. 1200 BC–2nd century)"]
        Babylon["Babylonian astronomy<br/>Star catalogues from c. 1200 BC · MUL.APIN · astronomical diaries from Nabonassar (747 BC)"]
        Aristarchus["Aristarchus of Samos (310?–230? BC)<br/>First known heliocentric model · sizes and distances of the Sun and Moon"]
        Eratosthenes["Eratosthenes (276?–195? BC)<br/>First known calculation of the Earth's circumference · axial tilt"]
        Hipparchus["Hipparchus (190?–120? BC)<br/>Precession of the equinoxes · star catalogue · trigonometry"]
        Ptolemy["Ptolemy (100?–170?)<br/>Almagest (c. 150) · geocentric model with epicycles · 1,022-star catalogue"]
    end

    subgraph P2["Asia and the Islamic world (2nd–15th century)"]
        ZhangHeng["Zhang Heng (78–139)<br/>Water-powered armillary sphere · catalogue of about 2,500 stars"]
        Aryabhata["Aryabhata (476–550)<br/>Aryabhatiya (499) · Earth spinning on its axis"]
        Battani["Al-Battani (858?–929)<br/>Zij (c. 900) refines the Almagest · precession and the solar year"]
        SN1054["SN 1054 (Crab Supernova)<br/>A guest star recorded by Chinese astronomers"]
        Tusi["Nasir al-Din al-Tusi (1201–1274)<br/>Maragheh observatory · Zij-i Ilkhani · Tusi couple"]
        GuoShoujing["Guo Shoujing (1231–1316)<br/>Yuan astronomer · called the Tycho Brahe of China"]
        UlughBeg["Ulugh Beg (1394–1449)<br/>Samarkand observatory (1424–1429)"]
    end

    subgraph P3["The Scientific Revolution (16th–17th century)"]
        Copernicus["Copernicus (1473–1543)<br/>De revolutionibus (1543) · heliocentric model"]
        Tycho["Tycho Brahe (Denmark, 1546–1601)<br/>SN 1572 · Uraniborg · Tychonic system"]
        Kepler["Kepler (Germany, 1571–1630)<br/>Astronomia nova (1609) · laws of planetary motion"]
        Galileo["Galileo (Italy, 1564–1642)<br/>Telescope · Sidereus Nuncius (1610) · moons of Jupiter and phases of Venus"]
        Newton["Newton (England, 1642–1727)<br/>Principia (1687) · universal gravitation · reflecting telescope"]
        Halley["Edmond Halley (1656–1742)<br/>Funds the Principia · predicts his comet's return (1758)"]
    end

    subgraph P4["Catalogues, new planets and spectroscopy (18th–early 20th century)"]
        Messier["Charles Messier (1730–1817)<br/>Catalogue of 110 nebulae and clusters · M1 is the Crab Nebula"]
        Herschel["William Herschel (1738–1822)<br/>Discovers Uranus (1781) · nebula catalogues · infrared"]
        LeVerrier["Urbain Le Verrier (1811–1877)<br/>Predicts Neptune by mathematics · found by Galle (1846)"]
        Fraunhofer["Joseph von Fraunhofer (1787–1826)<br/>Dark lines in the solar spectrum (1814) · spectroscope"]
        Kirchhoff["Kirchhoff (born in Prussia, 1824–1887)<br/>With Robert Bunsen: sodium in the Sun (1859) · explains the dark lines"]
        Huggins["William Huggins (1824–1910)<br/>Spectrum of a planetary nebula (1864) · nebulae of luminous gas"]
        Cannon["Annie Jump Cannon (1863–1941)<br/>Harvard Computers under Pickering · spectral classes O B A F G K M"]
        Leavitt["Henrietta Swan Leavitt (1868–1921)<br/>Cepheid period–luminosity relation (1908) · first standard candle"]
    end

    subgraph P5["Stars, galaxies and the expanding universe (1910–1950s)"]
        HR["Hertzsprung–Russell diagram (1911–1913)<br/>Ejnar Hertzsprung · Henry Norris Russell · luminosity against spectral class"]
        Einstein["Einstein (born in Germany, 1879–1955)<br/>General relativity (1916)"]
        Eddington["Arthur Eddington (1882–1944)<br/>1919 eclipse confirms relativity · fusion as the energy of stars"]
        Payne["Cecilia Payne-Gaposchkin (1900–1979)<br/>Stars are mostly hydrogen and helium (1925)"]
        GreatDebate["Great Debate (1920)<br/>Harlow Shapley vs. Heber Curtis · are spiral nebulae other galaxies?"]
        Hubble["Edwin Hubble (1889–1953)<br/>Nebulae are galaxies beyond the Milky Way · Hubble's law (1929)"]
        Lemaitre["Georges Lemaître (1894–1966)<br/>Expanding universe (1927) · primeval atom, the first Big Bang theory"]
        Chandrasekhar["Subrahmanyan Chandrasekhar (1910–1995)<br/>Chandrasekhar limit for white dwarfs (1930) · 1983 Nobel Prize"]
        Zwicky["Fritz Zwicky (1898–1974)<br/>Dark matter in the Coma Cluster (1933) · supernovae and neutron stars"]
        Gamow["George Gamow (1904–1968)<br/>Alpher–Bethe–Gamow paper (1948) · predicts the cosmic microwave background"]
        Hoyle["Fred Hoyle (1915–2001)<br/>Steady-state model · stellar nucleosynthesis (B2FH, 1957)"]
    end

    subgraph P6["New windows on the universe (1930s–today)"]
        Jansky["Karl Jansky (1905–1950)<br/>Radio waves from the Milky Way (1933) · start of radio astronomy"]
        CMB["Arno Penzias (1933–2024) · Robert Woodrow Wilson (1936–)<br/>Cosmic microwave background (1964) · 1978 Nobel Prize"]
        BellBurnell["Jocelyn Bell Burnell (1943–)<br/>Discovers the first pulsar (1967)"]
        Rubin["Vera Rubin (1928–2016)<br/>Galaxy rotation curves · evidence for dark matter"]
        HST["Hubble Space Telescope (1990–)<br/>2.4 m mirror · ultraviolet, visible and near-infrared"]
        Mayor["Michel Mayor (1942–)<br/>With Didier Queloz: 51 Pegasi b (1995), first exoplanet around a Sun-like star"]
        Accel["Accelerating expansion of the universe (1998)<br/>Type Ia supernovae as standard candles · two independent teams"]
        GW["First observation of gravitational waves (2015)<br/>LIGO and Virgo · merger of two black holes"]
        JWST["James Webb Space Telescope (2021–)<br/>Infrared · first galaxies · exoplanet atmospheres"]
    end

    Babylon -->|"Babylonian observations"| Hipparchus
    Aristarchus --> Hipparchus
    Eratosthenes --> Hipparchus
    Hipparchus -->|"precession · observations"| Ptolemy
    Babylon -->|"era of Nabonassar"| Ptolemy

    Babylon -->|"basis of Indian astronomy"| Aryabhata
    Ptolemy -->|"refines and corrects the Almagest"| Battani
    Aryabhata -.->|"Indian astronomy translated into Arabic"| Battani
    ZhangHeng -.-|"compared with Ptolemy"| Ptolemy
    ZhangHeng -.->|"Chinese record of guest stars"| SN1054
    Ptolemy -->|"criticizes Ptolemaic astronomy"| Tusi
    Tusi -->|"Maragheh as model"| UlughBeg
    Tusi -.-|"Islamic and Chinese astronomers in the Yuan"| GuoShoujing

    Ptolemy -->|"alternative to the geocentric system"| Copernicus
    Battani -->|"his data encourage heliocentrism"| Copernicus
    Aristarchus -.->|"earlier heliocentric model"| Copernicus
    Tusi -.->|"possible influence"| Copernicus
    Copernicus -->|"combines Copernican and Ptolemaic systems"| Tycho
    GuoShoujing -.-|"the Tycho Brahe of China"| Tycho
    Tycho -->|"assistant · uses Tycho's data"| Kepler
    Copernicus -->|"champions heliocentrism"| Galileo
    Kepler ---|"telescope design"| Galileo
    Kepler -->|"derives Kepler's laws"| Newton
    Galileo -.-> Newton
    Halley ---|"funds the Principia · gravitation applied to comets"| Newton

    SN1054 -->|"Crab Nebula becomes M1"| Messier
    Messier -->|"Messier nebulae resolved into clusters"| Herschel
    Herschel -->|"Uranus's orbit"| LeVerrier
    Newton -->|"laws of Kepler and Newton"| LeVerrier
    Newton -->|"prism spectrum"| Fraunhofer
    Fraunhofer -->|"improves his spectroscope"| Kirchhoff
    Kirchhoff -->|"nebulae are gas"| Huggins
    Huggins -.->|"stellar spectra"| Cannon
    Cannon ---|"fellow Harvard Computers"| Leavitt

    Cannon -.->|"spectral classes"| HR
    HR -->|"inspires his stellar physics"| Eddington
    Einstein -->|"1919 eclipse expedition"| Eddington
    Cannon -->|"spectral classes and temperature"| Payne
    HR ---|"Russell at first rejects her result"| Payne
    Leavitt -->|"Shapley uses Cepheids"| GreatDebate
    Leavitt -->|"Cepheid distances"| Hubble
    GreatDebate -->|"settled by Hubble"| Hubble
    Einstein -->|"field equations"| Lemaitre
    Eddington -->|"works with him (1923–1924)"| Lemaitre
    Lemaitre ---|"Hubble–Lemaître law"| Hubble
    Eddington ---|"opposes the limit (1935)"| Chandrasekhar
    Lemaitre -->|"develops the Big Bang"| Gamow
    Gamow ---|"Big Bang vs. steady state"| Hoyle
    Eddington -.->|"stellar fusion"| Hoyle

    Jansky -->|"radio astronomy"| CMB
    Gamow -->|"predicted"| CMB
    CMB -.->|"evidence against the steady state"| Hoyle
    Jansky -->|"radio astronomy finds pulsars"| BellBurnell
    SN1054 -.->|"Crab Pulsar"| BellBurnell
    Zwicky -.->|"neutron stars"| BellBurnell
    Zwicky -->|"evidence for dark matter"| Rubin
    Hubble -->|"named after Hubble"| HST
    BellBurnell -.->|"first exoplanets around a pulsar (1992)"| Mayor
    Hubble -->|"Hubble law and standard candles"| Accel
    Einstein -->|"predicted by general relativity"| GW
    HST -->|"sees objects too faint for Hubble"| JWST
```
