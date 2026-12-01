```mermaid
---
title: History of Economics
---
%% source: image00141.jpg, image00142.jpg; book pages: 146, 147
%% Dotted lines are not in the source. They were added from context and research.
%% Source lines start at a school box or at a specific person. When a line starts at a person, the edge label names that person.
%% Lines leaving the right edge of page 146 (classical school, two from the Cambridge school, London school, Hicks) continue at the left edge of page 147 (two to Jevons, Cournot, Thünen, Walras).
%% Econometrics, mercantilism, the historical school, monetarism, and the American Keynesian school have no source lines to other schools.
%% Reference: https://www.nobelprize.org/prizes/economic-sciences/1969/summary/
%% Reference: https://www.nobelprize.org/prizes/economic-sciences/1980/klein/facts/
%% Reference: https://en.wikipedia.org/wiki/Methodenstreit
%% Misprint corrected: printed "J. B. Commons" -> "J. R. Commons". John Rogers Commons: initials J. R.
flowchart TB
    Classical["Classical school<br/>A. Smith (UK, 1723–1790)<br/>T. R. Malthus (UK, 1766–1834)<br/>J. B. Say (France, 1767–1832)<br/>D. Ricardo (UK, 1772–1823)<br/>J. S. Mill (UK, 1806–1873)"]
    Physiocrats["Physiocracy<br/>F. Quesnay (France, 1694–1774)<br/>V. R. M. Mirabeau (France, 1715–1789)<br/>A. R. J. Turgot (France, 1727–1781)<br/>Du Pont de Nemours (US, 1739–1817)<br/>A. A. Cournot (France, 1801–1877)<br/>J. H. von Thünen (Germany, 1783–1850)"]
    Mercantilism["Mercantilism<br/>T. Mun (UK, 1571–1641)<br/>W. Petty (UK, 1623–1687)<br/>A. de Montchrestien (France, 1575–1621)<br/>J. Child (UK, 1630–1699)<br/>J. D. Steuart (UK, 1712–1780)"]
    Marx["Marxian economics<br/>K. Marx (Germany, 1818–1883)<br/>F. Engels (Germany, 1820–1895)"]
    Marxists["R. Luxemburg (Germany, 1871–1919)<br/>R. Hilferding (Germany, 1877–1941)<br/>V. I. Lenin (Russia, 1870–1924)"]
    Social["Social democracy<br/>K. Kautsky (Germany, 1854–1938)<br/>E. Bernstein (Germany, 1850–1932)<br/>E. J. Strachey (UK, 1901–1963)"]
    MarxLater["M. H. Dobb (UK, 1900–1976)<br/>P. M. Sweezy (US, 1910–2004)<br/>Kōzō Uno (Japan, 1897–1977)"]
    Cambridge["Cambridge school (neoclassical school)<br/>A. Marshall (UK, 1842–1924)<br/>A. C. Pigou (UK, 1877–1959)<br/>D. H. Robertson (UK, 1890–1963)"]
    Keynes["Keynesian school<br/>J. M. Keynes (UK, 1883–1946)"]
    Sraffa["Neo-Ricardian school<br/>P. Sraffa (Italy, 1898–1983)"]
    PostKeynes["M. Kalecki (Poland, 1899–1970)<br/>O. Lange (Poland, 1904–1965)"]
    KeynesBritish["R. F. Harrod (UK, 1900–1978)<br/>J. V. Robinson (UK, 1903–1983)<br/>R. F. Kahn (UK, 1905–1989)"]
    KeynesUS["American Keynesian school<br/>A. H. Hansen (US, 1887–1975)"]
    Samuelson["P. A. Samuelson (US, 1915–2009)<br/>L. R. Klein (US, 1920–2013)"]
    London["London school<br/>P. H. Wicksteed (UK, 1844–1927)<br/>L. C. Robbins (UK, 1898–1984)"]
    Hicks["J. R. Hicks (UK, 1904–1989)"]
    Lausanne["Lausanne school<br/>M. E. L. Walras (France, 1834–1910)<br/>V. Pareto (Italy, 1848–1923)<br/>M. Pantaleoni (Italy, 1857–1924)<br/>W. S. Jevons (UK, 1835–1882)"]
    Nordic["Nordic school<br/>J. G. K. Wicksell (Sweden, 1851–1926)<br/>K. G. Cassel (Sweden, 1866–1945)<br/>K. G. Myrdal (Sweden, 1898–1987)"]
    Austrian["Austrian school<br/>C. Menger (Austria, 1840–1921)<br/>E. von Böhm-Bawerk (Austria, 1851–1914)<br/>F. von Wieser (Austria, 1851–1926)"]
    NeoClassic["L. E. von Mises (Austria, 1881–1973)<br/>J. A. Schumpeter (Austria, 1883–1950)<br/>F. A. von Hayek (Austria, 1899–1992)"]
    Institutional["Institutional school<br/>J. B. Clark (US, 1847–1938)<br/>T. B. Veblen (US, 1857–1929)<br/>J. R. Commons (US, 1862–1945)"]
    InstitutionalLater["J. M. Clark (US, 1884–1963)<br/>W. C. Mitchell (US, 1874–1948)<br/>J. K. Galbraith (US, 1908–2006)"]
    subgraph History["Historical school"]
        OldHistory["Older historical school<br/>F. List (Germany, 1789–1846)<br/>W. G. F. Roscher (Germany, 1817–1894)<br/>K. G. Knies (Germany, 1821–1898)"]
        NewHistory["Younger historical school<br/>G. von Schmoller (Germany, 1838–1917)<br/>A. H. G. Wagner (Germany, 1835–1917)<br/>L. Brentano (Germany, 1844–1931)"]
        LatestHistory["Youngest historical school<br/>M. Weber (Germany, 1864–1920)<br/>W. Sombart (Germany, 1863–1941)"]
    end
    Econometrics["Econometrics<br/>R. A. K. Frisch (Norway, 1895–1973)<br/>J. Tinbergen (Netherlands, 1903–1994)<br/>W. Leontief (Russia, 1906–1999)"]
    Money["Monetarism<br/>I. Fisher (US, 1867–1947)"]
    Monetarist["New monetarism<br/>M. Friedman (US, 1912–2006)"]
    Classical --- Cambridge
    Classical ---|"Ricardo"| Marx
    Classical ---|"Malthus"| Keynes
    Classical ---|"J. S. Mill"| Sraffa
    Classical ---|"Jevons"| Lausanne
    Marx --- Social
    Marx --- Marxists
    Marxists ---|"Lenin"| MarxLater
    Marxists ---|"Luxemburg · Kalecki"| PostKeynes
    Sraffa --- MarxLater
    Cambridge ---|"Marshall"| Sraffa
    Cambridge --- Keynes
    Cambridge ---|"Cournot · Thünen"| Physiocrats
    Keynes --- KeynesBritish
    Keynes --- Hicks
    PostKeynes ---|"Kalecki · Robinson"| KeynesBritish
    KeynesUS --- Samuelson
    London ---|"Jevons"| Lausanne
    London --- Hicks
    Lausanne ---|"Walras"| Hicks
    Physiocrats ---|"Cournot"| Lausanne
    Physiocrats ---|"Thünen"| Nordic
    Lausanne ---|"Walras"| NeoClassic
    Nordic ---|"Wicksell · Böhm-Bawerk"| Austrian
    Austrian --- NeoClassic
    Austrian --- Institutional
    Institutional --- InstitutionalLater
    OldHistory --- NewHistory --- LatestHistory
    Money --- Monetarist
    Mercantilism -.->|"Smith's critique of mercantilism"| Classical
    OldHistory -.-|"List: critique of classical free trade"| Classical
    NewHistory -.-|"Methodenstreit · Schmoller vs. Menger (1880s)"| Austrian
    Keynes -.->|"Hansen brought it to the US"| KeynesUS
    Econometrics -.->|"Tinbergen's macroeconometric models → Klein"| Samuelson
    Money -.-|"Quantity theory · classical tradition"| Classical
    Monetarist -.-|"Debate with the Keynesians"| KeynesUS
```