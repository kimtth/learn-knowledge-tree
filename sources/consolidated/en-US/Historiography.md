```mermaid
---
title: History of Historiography (Complete)
---
%% consolidated from: A History of Historical Writing.md; The Origins and Development of Modern Historiography.md; Contemporary Historiography.md
%% source: image00047.jpg, image00049.jpg, image00050.jpg, image00051.jpg; book pages: 50, 52, 53, 54
%% Dotted lines are not in the source. They were added from context and research.
%% Reference: https://www.britannica.com/topic/Annales-school
%% Reference: https://en.wikipedia.org/wiki/Dependency_theory
%% Reference: https://en.wikipedia.org/wiki/Immanuel_Wallerstein
%% Part 1: Page 49 (image00046.jpg) and page 51 (image00048.jpg) have only body text, so the chart does not continue there.
%% Part 1: Froissart's dates are printed as "1337?–1205?" in the chart. The body text on page 49 gives 1405?, which is used here.
%% Part 2: Lines that leave the right edge of page 52 are linked by height to page 53. The line from the Enlightenment thinkers goes to Romanticism, the line from Burckhardt goes to Engels, and the lines from Weber and Troeltsch go to Fustel.
%% Part 2: Page 53 prints "Athens school". This is read as a misprint for the Annales school of Bloch and Febvre.
%% Part 2: The chart describes Fustel (Fustel de Coulanges) as "studies of the history of the French Revolution". His best-known work is The Ancient City, a study of ancient institutions.
%% Part 2: Braudel is not in the source chart. He was added from research.
%% Part 3: Braudel on page 54 is the same person that was added to Part 2 from research, so the two are merged into one node.
%% No lines run between the chart on page 50 and the charts on pages 52–54. All links between parts are dotted.
%% Date corrected: White printed (1928–) -> (1928–2018). Source: Wikidata Q434818
%% Misprint corrected: printed "Studies of the French Revolution (as printed) / " -> "(removed)". Fustel de Coulanges studied ancient institutions (The Ancient City), not the French Revolution.
flowchart TB
    subgraph P1["A History of Historical Writing"]
        subgraph p1_Ancient["Ancient"]
            subgraph p1_China["China"]
                p1_Confucius["6th–5th century BC<br/>Confucius (BC 552–479)<br/>Spring and Autumn (BC 480?)"]
                p1_Sima["2nd–1st century BC<br/>Sima Qian (BC 145?–86?)<br/>Records of the Grand Historian (BC 91?): Annals-biography style"]
                p1_Ban["1st century<br/>Ban Gu (32–92)<br/>Book of Han (82?)"]
            end
            subgraph p1_Greece["Greece"]
                p1_Herodotus["5th century BC<br/>Herodotus (BC 484?–424?)<br/>Father of History"]
                p1_Thucydides["Thucydides (BC 460?–400?)<br/>Peloponnesian War"]
            end
            subgraph p1_Rome["Rome"]
                p1_Livy["Around the turn of the era<br/>Livy (BC 59?–AD 17?)<br/>Ab Urbe Condita (BC 27?)"]
                p1_Tacitus["Tacitus (55?–120?)<br/>Germania (98?)"]
            end
        end
        subgraph p1_Middle["Middle Ages"]
            subgraph p1_West["West"]
                p1_Augustine["Augustine (354–430)<br/>Theological view of history: City of God<br/>Church histories of each nation"]
                p1_Gregory["Gregory of Tours (538–594)<br/>History of the Franks (576?)"]
                p1_Bede["Bede (England 673?–735)<br/>Ecclesiastical History of the English People (731)"]
                p1_Otto["12th century · Flourishing of chronicles<br/>Otto of Freising (Germany 1111?–1158)<br/>Greatest medieval chronicler"]
                p1_Matthew["13th century<br/>Matthew Paris (England 1200?–1259?)<br/>Chronica Majora (1250?)"]
                p1_Froissart["Froissart (France 1337?–1405?)<br/>Contemporary history"]
            end
            subgraph p1_Islam["Islam"]
                p1_Hadith["Hadith (Tradition of the Prophet's sayings and actions)"]
                p1_History["9th century: Establishment of universal Islamic history"]
                p1_Tabari["Al-Tabari (839–923)<br/>History of the Prophets and Kings (900?)"]
                p1_Masudi["Mas'udi (896?–956?)"]
                p1_Khaldun["14th century<br/>Ibn Khaldun (1332–1406)<br/>Pioneer of modern historiography"]
            end
        end
    end
    subgraph P2["The Origins and Development of Modern Historiography"]
        p2_Christian["Christian view of history"]
        p2_Humanism["Renaissance humanism"]
        p2_More["UK<br/>Thomas More (1478–1535)"]
        p2_Bacon["Bacon (1561–1626)"]
        p2_Machiavelli["Italy<br/>Machiavelli (1469–1527)<br/>Machiavellianism"]
        p2_Bodin["France<br/>Bodin (1530–1596)<br/>Method for the Easy Comprehension of History (1566)"]
        p2_Vico["Vico (Italy, 1668–1744)<br/>Organic theory of culture"]
        p2_Mabillon["Mabillon (France, 1632–1707)<br/>De Re Diplomatica (1681): Founded the study of historical documents"]
        p2_Enlightenment["Enlightenment"]
        p2_Bayle["Bayle (France, 1647–1706)<br/>Historical skepticism"]
        p2_Thinkers["Montesquieu (France, 1689–1755)<br/>Considerations on the Causes of the Greatness of the Romans and Their Decline (1734)<br/>Voltaire (France, 1694–1778): Cultural and social history<br/>Condorcet (France, 1743–1794): Early model of positivism"]
        p2_Hume["Hume (UK, 1711–1776)<br/>The History of England (1754–1762)"]
        p2_Gibbon["Gibbon (UK, 1737–1794)<br/>The History of the Decline and Fall of the Roman Empire (1776–1788)"]
        p2_Romantic["Romanticism<br/>Kant (Germany, 1724–1804)<br/>Herder (Germany, 1744–1803): Ideas for the Philosophy of the History of Humanity (1784–1791)<br/>Hegel (Germany, 1770–1831): Philosophy of history"]
        p2_Niebuhr["Germany<br/>Niebuhr (1776–1831)<br/>Roman History (1811): Criticism of historical sources"]
        p2_Ranke["Historicism<br/>Ranke (Germany, 1795–1886)<br/>Established modern historiography"]
        p2_Positivism["Positivism: A natural-science approach to history<br/>Comte (France, 1798–1857)"]
        p2_Buckle["Buckle (UK, 1821–1862)"]
        p2_Taine["Taine (France, 1828–1893)"]
        p2_Lamprecht["Lamprecht (Germany, 1856–1915)<br/>Cultural history"]
        p2_Burckhardt["Burckhardt (Switzerland, 1818–1897)<br/>Cultural history"]
        p2_Weber["Weber (Germany, 1864–1920)<br/>Economic and social history"]
        p2_Troeltsch["Troeltsch (Germany, 1865–1923)<br/>Philosophy of religion"]
        p2_Marx["Marxist view of history<br/>Karl Marx (Germany, 1818–1883): Historical materialism"]
        p2_Engels["Friedrich Engels (Germany, 1820–1895)"]
        p2_Spengler["Ecological view of cultural history<br/>Spengler (Germany, 1880–1936)"]
        p2_Toynbee["Toynbee (UK, 1889–1975)"]
        p2_Oxford["Oxford school<br/>Cambridge: Acton (UK, 1834–1902)<br/>Pragmatism: Turner (US, 1861–1932)"]
        p2_Fustel["Specialization and growth of historiography<br/>Fustel de Coulanges (France, 1830–1889)<br/>The Ancient City (1864)"]
        p2_Annales["Annales school<br/>Marc Bloch (France, 1886–1944) · Lucien Febvre (France, 1878–1956)<br/>Economic and social history"]
        Braudel["Fernand Braudel (France, 1902–1985)<br/>Studied history through long-term structures (the longue durée)<br/>[History of the Mediterranean]"]
    end
    subgraph P3["Contemporary Historiography"]
        p3_rostow["[United States]<br/>Rostow (1916–2003)<br/>— History of economic growth"]
        subgraph p3_neoDep["Neo-dependency school"]
            p3_frank["Frank<br/>(Germany, 1929–2005)<br/>[Structure of the capital's sanitation]"]
            p3_amin["Amin<br/>(Egypt, 1931–)<br/>[Dependency theory]"]
            p3_wallerstein["Wallerstein<br/>(United States, 1930–)<br/>[World-systems theory]"]
        end
        subgraph p3_neoMarx["Neo-Marxist historiography"]
            p3_thompson["Thompson<br/>(United Kingdom, 1924–1993)<br/>[History of the working class]"]
            p3_hobsbawm["Hobsbawm<br/>(United Kingdom, 1917–2012)<br/>[History of popular movements]"]
        end
        subgraph p3_annales["Annales school"]
            p3_mentalite["[History of mentalities]<br/>[Quantitative economic history]"]
            p3_ladurie["Le Roy Ladurie<br/>(France, 1929–)<br/>[History of Languedoc]"]
        end
        subgraph p3_socStruct["Social structural history"]
            p3_wehler["Wehler<br/>(Germany, 1931–)"]
        end
        p3_white["White (1928–2018)<br/>— Historical writing and narrative"]
        p3_gurevich["Gurevich<br/>(Russia, 1924–2006)<br/>[Medieval history]"]
    end

    %% Part 1: A History of Historical Writing
    p1_Confucius --- p1_Sima
    p1_Sima --- p1_Ban
    p1_Herodotus -.-|"Both Greek historians of the 5th century BC"| p1_Thucydides
    p1_Livy -.-|"Both Roman historians"| p1_Tacitus
    p1_Thucydides --- p1_Livy
    p1_Augustine --> p1_Gregory
    p1_Gregory -.-|"Church histories of nations by clergy · 6th–8th centuries"| p1_Bede
    p1_Bede --- p1_Otto
    p1_Otto --> p1_Froissart
    p1_Otto -.-|"Flourishing of chronicles · 12th–13th centuries"| p1_Matthew
    p1_Hadith --- p1_History
    p1_History -.->|"Leading author of universal history"| p1_Tabari
    p1_Tabari -.->|"Continued the universal history tradition"| p1_Masudi
    p1_Masudi --> p1_Khaldun
    p1_Ancient -.->|"Order of periods"| p1_Middle
    p1_Livy -.->|"Tradition of Roman history · City of God treats Roman history critically"| p1_Augustine

    %% Part 2: The Origins and Development of Modern Historiography
    p2_Christian --- p2_Humanism
    p2_Christian --- p2_Mabillon
    p2_Humanism -.-|"Renaissance humanist historians"| p2_More
    p2_Humanism -.-|"Renaissance humanist historians"| p2_Machiavelli
    p2_Humanism -.-|"Renaissance humanist historians"| p2_Bodin
    p2_More -.-|"Both English humanists"| p2_Bacon
    p2_Bacon --- p2_Vico
    p2_Machiavelli --- p2_Vico
    p2_Bodin --- p2_Mabillon
    p2_Vico --- p2_Enlightenment
    p2_Enlightenment --- p2_Bayle
    p2_Enlightenment --- p2_Thinkers
    p2_Thinkers --- p2_Hume
    p2_Hume -.-|"Both British Enlightenment historians"| p2_Gibbon
    p2_Thinkers --- p2_Romantic
    p2_Thinkers --- p2_Niebuhr
    p2_Niebuhr --- p2_Ranke
    p2_Thinkers -.->|"Condorcet's idea of progress influenced Comte"| p2_Positivism
    p2_Positivism --- p2_Buckle
    p2_Buckle -.-|"Positivist historians"| p2_Taine
    p2_Taine -.-|"Positivist historians"| p2_Lamprecht
    p2_Ranke --- p2_Burckhardt
    p2_Burckhardt -.-|"Same cultural and social history tradition"| p2_Weber
    p2_Ranke --- p2_Troeltsch
    p2_Romantic ---|"Critical reception of Hegel's philosophy of history"| p2_Marx
    p2_Marx ---|"Coauthored works with Marx"| p2_Engels
    p2_Burckhardt --- p2_Engels
    p2_Weber --- p2_Fustel
    p2_Troeltsch --- p2_Fustel
    p2_Fustel --- p2_Annales
    p2_Spengler -.-|"Historians who compared the rise and fall of civilizations"| p2_Toynbee
    p2_Toynbee --- p2_Oxford
    p2_Troeltsch --- p2_Oxford
    p2_Annales -.->|"Next generation"| Braudel

    %% Part 3: Contemporary Historiography
    p3_rostow --> p3_neoDep
    %% Part 3: This is the thick gray arrow that runs down from Rostow to White.
    p3_rostow ==> p3_white
    p3_annales --> p3_gurevich
    p3_annales --> p3_socStruct
    p3_neoMarx -.-|"Share the Marxist tradition"| p3_neoDep
    Braudel -.->|"Long duration and world-economy ideas shaped world-systems theory"| p3_wallerstein

    %% Links between parts
    p1_Augustine -.->|"Augustine's theological view of history underlies the Christian view of history"| p2_Christian
    p1_Froissart -.->|"Renaissance humanist history writing followed the medieval chronicles"| p2_Humanism
    p2_Marx -.->|"Carried on the Marxist view of history"| p3_neoMarx
    p2_Annales -.->|"Later generations of the same Annales school"| p3_annales
    Braudel -.-|"Listed under the Annales school in the page 54 chart"| p3_annales
```
