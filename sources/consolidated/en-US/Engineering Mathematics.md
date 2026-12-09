```mermaid
---
title: History of Engineering Mathematics (Complete)
---
%% source: en.wikipedia "Engineering mathematics"; en.wikipedia "Applied mathematics"
%% Reference: https://en.wikipedia.org/wiki/Engineering_mathematics
%% Reference: https://en.wikipedia.org/wiki/Applied_mathematics
%% Reference: https://en.wikipedia.org/wiki/Differential_equation
%% Reference: https://en.wikipedia.org/wiki/Calculus_of_variations
%% Reference: https://en.wikipedia.org/wiki/Euler–Lagrange_equation
%% Reference: https://en.wikipedia.org/wiki/Mécanique_analytique
%% Reference: https://en.wikipedia.org/wiki/Fourier_series
%% Reference: https://en.wikipedia.org/wiki/Heat_equation
%% Reference: https://en.wikipedia.org/wiki/Laplace_transform
%% Reference: https://en.wikipedia.org/wiki/Least_squares
%% Reference: https://en.wikipedia.org/wiki/Potential_theory
%% Reference: https://en.wikipedia.org/wiki/Complex_analysis
%% Reference: https://en.wikipedia.org/wiki/Divergence_theorem
%% Reference: https://en.wikipedia.org/wiki/Green's_theorem
%% Reference: https://en.wikipedia.org/wiki/Stokes'_theorem
%% Reference: https://en.wikipedia.org/wiki/Bessel_function
%% Reference: https://en.wikipedia.org/wiki/Quaternion
%% Reference: https://en.wikipedia.org/wiki/Vector_calculus
%% Reference: https://en.wikipedia.org/wiki/Matrix_(mathematics)
%% Reference: https://en.wikipedia.org/wiki/Ricci_calculus
%% Reference: https://en.wikipedia.org/wiki/Operational_calculus
%% Reference: https://en.wikipedia.org/wiki/Runge–Kutta_methods
%% Reference: https://en.wikipedia.org/wiki/Methoden_der_mathematischen_Physik
%% Reference: https://en.wikipedia.org/wiki/Courant–Friedrichs–Lewy_condition
%% Reference: https://en.wikipedia.org/wiki/Numerical_analysis
%% Reference: https://en.wikipedia.org/wiki/Probability_axioms
%% Reference: https://en.wikipedia.org/wiki/Monte_Carlo_method
%% Reference: https://en.wikipedia.org/wiki/Control_theory
%% Reference: https://en.wikipedia.org/wiki/Nyquist_stability_criterion
%% Reference: https://en.wikipedia.org/wiki/Bode_plot
%% Reference: https://en.wikipedia.org/wiki/Hendrik_Wade_Bode
%% Reference: https://en.wikipedia.org/wiki/Wiener_filter
%% Reference: https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication
%% Reference: https://en.wikipedia.org/wiki/Kalman_filter
%% Reference: https://en.wikipedia.org/wiki/Linear_programming
%% Reference: https://en.wikipedia.org/wiki/Simplex_algorithm
%% Reference: https://en.wikipedia.org/wiki/Finite_element_method
%% Reference: https://en.wikipedia.org/wiki/Ray_William_Clough
%% Reference: https://en.wikipedia.org/wiki/Fast_Fourier_transform
%% Reference: https://en.wikipedia.org/wiki/Cooley–Tukey_FFT_algorithm
%% Reference: https://en.wikipedia.org/wiki/MATLAB
%% Reference: https://en.wikipedia.org/wiki/Computational_science
%% Reference: https://en.wikipedia.org/wiki/Engineering_optimization
%% Reference: https://en.wikipedia.org/wiki/Engineering_statistics
%% The chart is grouped into six periods. Solid lines are relations described in the sources. Dotted lines are not described directly in the sources. They were added from context and research.
flowchart TB
    subgraph P1["Calculus and analytical mechanics (1670s–1780s)"]
        Newton["Isaac Newton (1642–1727)<br/>Methodus fluxionum (1671): three kinds of differential equations<br/>Minimal resistance problem (1685) · Principia (1687)"]
        Leibniz["Gottfried Wilhelm Leibniz (1646–1716)<br/>Invents calculus alongside Newton<br/>Differentiation and integration as operators"]
        DAlembert["D'Alembert (France, 1717–1783)<br/>One-dimensional wave equation (1746)<br/>Vibrating string problem"]
        Euler["Euler (Switzerland, 1707–1783)<br/>Variational problems from 1733 · 3D wave equation<br/>Elementa Calculi Variationum (1756)"]
        Lagrange["Joseph-Louis Lagrange (1736–1813)<br/>Analytic method for the tautochrone (1755)<br/>Divergence theorem (1762) · series for Kepler's equation (1770)"]
        CalcVar["Calculus of variations<br/>Euler–Lagrange equation (1750s)<br/>Lagrangian mechanics · variational methods"]
        MecAn["Mécanique analytique (1788–89)<br/>Lagrange · mechanics by calculus<br/>instead of the geometry of the Principia"]
    end

    subgraph P2["Analysis for mathematical physics (1780s–1860s)"]
        Laplace["Laplace (France, 1749–1827)<br/>Laplace transform (1785; diffusion, 1809)<br/>Mécanique céleste (1799–1825)"]
        Fourier["Fourier (France, 1768–1830)<br/>Memoir on heat (1807) · Théorie analytique de la chaleur (1822)<br/>Fourier series · heat equation"]
        Gauss["Gauss (Germany, 1777–1855)<br/>Orbit computation with least squares (1809)<br/>Divergence theorem cases (1813) · FFT-like method (1805)"]
        LeastSq["Method of least squares<br/>Legendre (1805) · Gauss (1809)<br/>Laplace's probabilistic justification (1810)"]
        Cauchy["Cauchy (France, 1789–1857)<br/>Pioneer of complex analysis · Cauchy integral theorem<br/>Operational calculus for the Laplace transform (1821)"]
        Green["George Green (1793–1841)<br/>Essay on electricity and magnetism (1828)<br/>Green's theorem · potential functions · Green's functions"]
        Potential["Potential theory<br/>Gravitational and electrostatic potentials<br/>Laplace's and Poisson's equations"]
        Stokes["George Gabriel Stokes (1819–1903)<br/>Navier–Stokes equations<br/>Stokes' theorem (Smith's Prize, 1854)"]
        Bessel["Friedrich Bessel (1784–1846)<br/>Systematic study of Bessel functions (1824)<br/>Cylindrical problems · Kepler's equation"]
        Riemann["Bernhard Riemann (1826–1866)<br/>Riemann surfaces · rigor for Fourier series<br/>Proves Green's theorem (1851) · Laplace inversion (1859)"]
    end

    subgraph P3["Vectors, matrices, tensors and operators (1840s–1900s)"]
        Hamilton["William Rowan Hamilton (1805–1865)<br/>Quaternions (1843)<br/>Precursor of vector analysis"]
        Cayley["Arthur Cayley (1821–1895)<br/>A memoir on the theory of matrices (1858)<br/>Matrix algebra · Cayley–Hamilton theorem"]
        Maxwell["Maxwell (UK, 1831–1879)<br/>Maxwell's equations, first written with quaternions<br/>On Governors (1868): analysis of feedback"]
        Gibbs["Josiah Willard Gibbs (1839–1903)<br/>Vector analysis developed from quaternions<br/>Vector Analysis with E. B. Wilson (1901)"]
        Heaviside["Oliver Heaviside (1850–1925)<br/>Vector calculus · Maxwell's equations in modern form<br/>Operational calculus for telegraphy (1893)"]
        Ricci["Gregorio Ricci-Curbastro (1853–1925)<br/>Absolute differential calculus (1887–1896)<br/>Tensor calculus paper with Levi-Civita (1900)"]
    end

    subgraph P4["Numerical methods and applied probability (1900–1950)"]
        Runge["Carl Runge (1856–1927)<br/>Runge–Kutta methods with Martin Kutta (c. 1900)<br/>Numerical solution of differential equations"]
        CourantHilbert["Methoden der mathematischen Physik (1924)<br/>Courant and Hilbert · second volume on PDEs<br/>Presages the finite element method"]
        Courant["Richard Courant (1888–1972)<br/>CFL condition with Friedrichs and Lewy (1928)<br/>Triangular elements for torsion (early 1940s)"]
        LaplaceEng["Laplace transform in engineering<br/>Bush and Wiener, Operational Circuit Analysis (1929)<br/>Replaces Heaviside's calculus after WWII"]
        Kolmogorov["Kolmogorov (Russia, 1903–1987): Axiomatic probability theory (1933)<br/>Foundations of modern probability<br/>Discrete-time filtering (1941)"]
        VonNeumann["John von Neumann (1903–1957)<br/>Paper with Goldstine (1947): modern numerical analysis<br/>Monte Carlo calculations on ENIAC"]
        Ulam["Stanisław Ulam (1909–1984)<br/>Monte Carlo method (1946)<br/>Random sampling for neutron diffusion"]
    end

    subgraph P5["Control, signals and information (1868–1960)"]
        Routh["Edward Routh (1831–1907)<br/>Generalizes Maxwell's governor analysis (1874)<br/>Routh–Hurwitz stability criterion"]
        Nyquist["Harry Nyquist (1889–1976)<br/>Nyquist stability criterion (1932)<br/>Bell Telephone Laboratories"]
        Bode["Hendrik Wade Bode (1905–1982)<br/>Bode plot (1930s, Bell Labs)<br/>Gain and phase of the frequency response"]
        Wiener["Norbert Wiener (1894–1964)<br/>Review of operational calculus (1926)<br/>Wiener filter (1940s, published 1949)"]
        Shannon["Claude Shannon (1916–2001)<br/>A Mathematical Theory of Communication (1948)<br/>Founds information theory"]
        Kalman["Rudolf E. Kálmán (1930–2016)<br/>Kalman filter (1960)<br/>State variables · Apollo navigation"]
    end

    subgraph P6["The computational era (1940s–)"]
        Dantzig["George Dantzig (1914–2005)<br/>Linear programming for the US Air Force (1946–47)<br/>Simplex method (1947)"]
        FEM["Finite element method<br/>Hrennikoff and Courant (early 1940s)<br/>Argyris, Clough, Zienkiewicz (1960s–70s) · Strang–Fix (1973)"]
        Clough["Ray William Clough (1920–2016)<br/>Early FEM application (1956)<br/>Coins the term “finite elements” (1960)"]
        Tukey["John Tukey (1915–2000)<br/>Cooley–Tukey FFT with James Cooley (1965)<br/>O(n log n) discrete Fourier transform"]
        Moler["Cleve Moler (1939–2026)<br/>LINPACK and EISPACK · MATLAB (late 1970s)<br/>Co-founds MathWorks with Jack Little (1984)"]
        CSE["Computational science and engineering (CS&E)<br/>Simulation · high-performance computing<br/>Grows from numerical methods and software"]
        OptStat["Engineering optimization and statistics<br/>Design optimization · design of experiments<br/>Specialized branches of engineering mathematics"]
    end

    Newton ---|"calculus"| Leibniz
    Newton -->|"minimal resistance problem"| CalcVar
    Euler -->|"from 1733"| CalcVar
    Lagrange -->|"analytic method (1755)"| CalcVar
    Euler -->|"influences"| Lagrange
    DAlembert -.->|"3D wave equation"| Euler
    Lagrange --> MecAn
    Newton -->|"from geometry to calculus"| MecAn
    DAlembert & Euler -->|"consolidated"| MecAn
    Euler -->|"integral solutions (1744)"| Laplace
    DAlembert & Euler -->|"trigonometric series"| Fourier
    Fourier -->|"non-periodic diffusion (1809)"| Laplace
    Gauss & Laplace --> LeastSq
    Laplace -->|"Laplace transform"| Cauchy
    Laplace -.->|"Laplace's equation"| Potential
    Green -->|"potential functions"| Potential
    Lagrange -->|"series for Kepler's equation"| Bessel
    Bessel ---|"Fourier series independently (1819)"| Fourier
    Fourier -->|"made precise"| Riemann
    Green -->|"proof of Green's theorem (1851)"| Riemann
    Laplace -->|"inversion theorem (1859)"| Riemann
    Cauchy -.-|"Cauchy–Riemann equations"| Riemann
    Green -.->|"via William Thomson"| Stokes
    Hamilton -->|"quaternions"| Maxwell
    Hamilton -->|"vector analysis from quaternions"| Gibbs & Heaviside
    Hamilton ---|"Cayley–Hamilton theorem"| Cayley
    Maxwell -->|"rewrites the equations"| Heaviside
    Stokes -.->|"integral theorems"| Gibbs
    Riemann -.->|"differential geometry"| Ricci
    Leibniz -->|"operator idea"| Heaviside
    Cauchy -->|"operational calculus (1821)"| Heaviside
    Heaviside -->|"replaced after WWII"| LaplaceEng
    Heaviside -->|"review of his calculus (1926)"| Wiener
    Wiener -->|"Operational Circuit Analysis"| LaplaceEng
    Euler -.->|"Euler method"| Runge
    CourantHilbert ---|"co-author"| Courant
    CourantHilbert -->|"presages"| FEM
    Courant -->|"triangular elements"| FEM
    CalcVar -.->|"variational principles"| FEM
    Clough -->|"names the method"| FEM
    VonNeumann ---|"Monte Carlo (1946)"| Ulam
    Kolmogorov -.->|"probability theory"| Ulam
    Kolmogorov ---|"Wiener–Kolmogorov filtering"| Wiener
    Maxwell -->|"On Governors"| Routh
    Routh -.->|"stability criteria"| Nyquist
    Nyquist -.-|"Bell Labs"| Bode
    Bode ---|"synergy"| Shannon
    Nyquist -.->|"communication theory"| Shannon
    Wiener -->|"Wiener filtering problem"| Kalman
    LeastSq -.->|"mean-square estimation"| Kalman
    LaplaceEng -.->|"frequency domain"| Bode
    Dantzig ---|"duality"| VonNeumann
    Gauss -->|"1805 precursor"| Tukey
    Fourier -.->|"discrete Fourier transform"| Tukey
    Cayley -.->|"matrix computation"| Moler
    FEM & Moler -->|"numerical methods and software"| CSE
    VonNeumann -.->|"computer simulation"| CSE
    Runge -.->|"numerical ODEs"| CSE
    Dantzig -.-> OptStat
    LeastSq -.-> OptStat
```
