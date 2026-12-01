```mermaid
---
title: History of Management Studies (Complete)
---
%% consolidated from: The Origins of Management Studies.md; The Development of Management Studies.md
%% source: image00201.jpg; image00203.jpg; book pages: 206, 208
%% Dotted lines are not in the source. They were added from context and research.
%% ① In the source, the lower arrows meet a horizontal line that leads to "Development of management studies". These arrows now point to the "After World War II" node of ②.
%% Schmalenbach appears in both ① and ②, so the two entries are merged into one node.
%% Reference: https://www.britannica.com/biography/Henri-Fayol
%% Reference: https://www.britannica.com/biography/Mary-Parker-Follett
%% Reference: https://en.wikipedia.org/wiki/Managing_for_Results
%% Date corrected: March printed (1928–) -> (1928–2018). Source: Wikidata Q1352604
%% Date corrected: Argyris printed (1923–) -> (1923–2013). Source: Wikidata Q1076951
%% Date corrected: Lorsch printed (1932–) -> (1932–2025). Source: Wikidata Q14948743
%% Misprint corrected: printed "Fayol (Turkey, 1841–1925)" -> "Fayol (France, 1841–1925)". Henri Fayol was French (born in Istanbul).
flowchart TB
    subgraph P1["① The Origins of Management Studies"]
        p1_Commerce["Commerce studies (Germany)"]
        p1_Economics["National economics (Germany)"]
        p1_Enterprise["Growth of large enterprises in the early 20th century<br/>Early signs of scientific management studies"]
        p1_Commercial["Commercial management<br/>Schär (Switzerland, 1846–1924)"]
        p1_Corporate["Economics of the firm<br/>Weyermann (Germany, 1876–1935)<br/>Schönitz (Germany, 1886–1915)"]
        p1_Postwar["After World War I<br/>Revival of capitalism"]
        p1_BusinessEconomics["Business economics<br/>Nicklisch (Germany, 1876–1946): Normative business economics"]
        Schmalenbach["Technical business economics (Germany)<br/>Schmalenbach (Germany, 1873–1955): Also developed organization theory"]
        p1_America["(United States)<br/>After the Civil War, the Midwest industrialized<br/>Mechanization and division of labor advanced<br/>Increased European immigration and poor working conditions"]
        p1_Systematic["Systematic management movement of mechanical engineers"]
        p1_Taylor["Scientific management<br/>Taylor (US, 1856–1915)<br/>Shop Management (1903)"]
        p1_Ford["Ford production system (1910s)"]
        p1_War["After World War I<br/>Corporate mergers expanded"]
        p1_Management["General management theory"]
        p1_Fayol["Fayol (France, 1841–1925): Founder of the management process school<br/>General and Industrial Management (1916): Management functions and principles"]
        p1_Follett["Mary Parker Follett (US, 1868–1933)<br/>Creative Experience (1924): Group cooperation and resolving conflict through integration"]
        p1_Church["Church (US, 1866–1936)"]
        p1_Employment["Employment management movement (1916)"]
        p1_Scott["Scott (US, 1869–1955)<br/>Development of personnel management methods"]
        p1_Personnel["Tead (US, 1891–1973)<br/>Metcalf (US, 1867–1942)<br/>Personnel Administration: Its Principles and Practice (1920)"]
    end
    subgraph P2["② The Development of Management Studies"]
        p2_Era["After World War II<br/>Many schools: management process, human relations, decision-making, and others"]
        p2_Gutenberg["Gutenberg school (mathematical school)<br/>Gutenberg (Germany, 1897–1984)<br/>Principles of Business Economics (1951)"]
        p2_Management["Management process school (United States)<br/>English translation of Fayol (1929)<br/>Koontz (US, 1909–1984)<br/>O'Donnell (US, 1900–1976): Neoclassical school"]
        p2_Barnard["Barnard (US, 1886–1961)<br/>The Functions of the Executive (1938)"]
        p2_Decision["Decision theory<br/>Simon (US, 1916–2001)<br/>March (US, 1928–2018)<br/>Rational decision-making groups"]
        p2_Mayo["Mayo's experiments (1924–1932)<br/>Informal groups"]
        p2_Relations["Human relations theory<br/>Argyris (US, 1923–2013)<br/>Founder of the revival of behavioral science"]
        p2_Woodward["Woodward (UK, 1916–1971)<br/>Empirical research in the UK"]
        p2_Contingency["Lawrence (US, 1922–2011)<br/>Lorsch (US, 1932–2025)<br/>Contingency theory"]
        p2_McGregor["McGregor (US, 1906–1964)<br/>Theory X and Theory Y"]
        p2_Likert["Likert (US, 1903–1981)<br/>Participative group system"]
        p2_Ouchi["Ouchi (US, 1943–)<br/>Theory Z<br/>Volvo system: Semi-autonomous work groups"]
        p2_Drucker["Institutional school<br/>Drucker (Austria, 1909–2005)<br/>The Practice of Management (1954)"]
        p2_Strategy["Strategic management<br/>Ansoff (Russia, 1918–2002): Synergy effect<br/>Abernathy (US, 1933–1983): Dematurity theory<br/>Porter (US, 1947–): Competitive strategy"]
    end
    p1_Commerce --- p1_Enterprise
    p1_Economics --- p1_Enterprise
    p1_Enterprise --> p1_Commercial & p1_Corporate
    p1_Commercial --- p1_Postwar --> p1_BusinessEconomics
    p1_Corporate --- p1_BusinessEconomics
    p1_America --- p1_Systematic --- p1_Taylor
    p1_Systematic --- p1_Management
    p1_Taylor --- p1_Ford
    p1_Taylor --- p1_Management
    p1_Ford --- p1_Management
    p1_War --- p1_Management
    p1_Management --- p1_Church --- p1_Scott
    p1_Church --- p1_Employment --- p1_Personnel
    p1_BusinessEconomics --> p2_Era
    p1_Fayol --> p2_Era
    p1_Follett -.->|"Study of human relations in organizations"| p2_Era
    p1_Personnel --> p2_Era
    p1_Scott --> p2_Era
    Schmalenbach --> p2_Gutenberg
    p2_Era -.->|"German branch"| Schmalenbach
    p2_Era -.->|"American branch"| p2_Management
    p2_Barnard --- p2_Decision
    p2_Mayo --> p2_Relations
    p2_Relations --- p2_McGregor
    p2_McGregor --- p2_Likert
    p2_Management --> p2_Woodward
    p2_Decision --> p2_Woodward
    p2_Likert --> p2_Woodward
    p2_Woodward --- p2_Contingency
    p2_Strategy --- p2_Contingency
    p2_Contingency --- p2_Ouchi
    p2_Likert --> p2_Ouchi
    p2_Drucker -.->|"Managing for Results (1964): Early work on business strategy"| p2_Strategy
    p1_Fayol -.->|"English translation of Fayol (1929) spread his ideas in Britain and the US"| p2_Management
```
