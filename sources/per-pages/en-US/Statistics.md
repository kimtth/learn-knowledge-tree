```mermaid
---
title: The Origins and Development of Statistics
---
%% source: image00191.jpg; book page: 196
%% Dotted lines are not in the source. They were added from context and research.
%% Reference: https://www.britannica.com/biography/Florence-Nightingale
%% Reference: https://en.wikipedia.org/wiki/Problem_of_points
%% Date corrected: Von Mises printed (1881–1973) -> (1883–1953). Source: Wikidata Q84292
flowchart TB
    Mercantile["In the age of mercantilism, European states wanted more people and more industry.<br/>To understand the state of the nation, government offices collected more and more statistics."]
    German["German university school of state statistics (Germany)<br/>Late 17th–18th centuries<br/>Conring (Germany, 1606–1681)"]
    Political["Political arithmetic (UK)<br/>Graunt (UK, 1620–1674): Estimated the population of London<br/>Petty (UK, 1623–1687): Quantitative study of the economy<br/>Halley (UK, 1656–1742): Study of population change"]
    Population["Population theory<br/>Malthus (UK, 1766–1834)"]
    Insurance["Actuarial mathematics"]
    Gambling["Theory of gambling<br/>(France) and others"]
    ClassicalProbability["Classical probability<br/>Galileo (Italy, 1564–1642)<br/>Pascal (France, 1623–1662): Pascal's triangle<br/>Fermat (France, 1607?–1665): Fermat's theorem<br/>Bernoulli (Switzerland, 1654–1705): Law of large numbers<br/>Laplace (France, 1749–1827): Analytic Theory of Probability (1812)"]
    Quetelet["Quetelet's statistics<br/>Quetelet (Belgium, 1796–1874): National census"]
    Mercantile -.->|"Background"| German
    Mercantile -.->|"Background"| Political
    Gambling -.->|"Pascal and Fermat solved gamblers' questions (1654)"| ClassicalProbability
    Population --- Political
    Population --- Insurance
    German --- Quetelet
    Political --> Quetelet
    ClassicalProbability --- Quetelet
    Social["Social statistics<br/>Mayr (Germany, 1841–1925)"]
    Descriptive["Descriptive statistics<br/>Galton (UK, 1822–1911): Correlation and regression<br/>Weldon (UK, 1860–1906): Correlation coefficient<br/>Pearson (UK, 1857–1936): Multiple correlation and chi-square test<br/>Gosset (UK, 1876–1937): t-distribution"]
    Probability["Probability theory<br/>Bayes (UK, 1702–1761): Pioneering work on probability<br/>Gauss (Germany, 1777–1855): Normal distribution<br/>Poisson (France, 1781–1840): Poisson distribution<br/>Markov (Russia, 1856–1922): Markov chains"]
    Quetelet --> Social & Descriptive
    Probability --> Descriptive
    Inference["Inferential statistics<br/>Fisher (UK, 1890–1962): Experimental design and analysis of variance<br/>Neyman (UK, 1894–1981)<br/>Pearson (UK, 1895–1980): Neyman–Pearson lemma and hypothesis testing"]
    HealthStats["Health statistics and visualization<br/>Florence Nightingale (UK, 1820–1910): Visualized mortality figures to support sanitation reform"]
    Quetelet -.->|"She learned from Quetelet's social statistics"| HealthStats
    Quality["Quality control<br/>Shewhart (US, 1891–1967)<br/>Von Neumann (Hungary, 1903–1957): Game theory and economic behavior<br/>Wald (Romania, 1902–1950): Statistical decision theory"]
    Foundations["Von Mises (Austria, 1883–1953): Collectives and statistical functions<br/>Kolmogorov (Russia, 1903–1987): Axiomatic probability theory (1933)"]
    Survey["Sample surveys<br/>Mahalanobis (India, 1893–1972): Operations research"]
    Inference --- Foundations
    Inference --- Quality
    Inference --- Survey
    Foundations --- Quality
    Foundations --- Survey
    Descriptive --> Inference
```
