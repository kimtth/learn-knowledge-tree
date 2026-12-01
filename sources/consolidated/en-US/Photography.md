```mermaid
---
title: History of Photography (Complete)
---
%% consolidated from: The Origins of Photography.md; The Development of Photography.md; Contemporary Photography.md
%% source: image00394.jpg, image00395.jpg, image00396.jpg, image00397.jpg; book pages: 403, 404, 405, 406
%% Dotted lines are not in the source. They were added from context and research.
%% Reference: https://www.metmuseum.org/en/essays/daguerre-1787-1851-and-the-invention-of-photography
%% Date corrected: Alphonse Bertillon printed (1853–1904) -> (1853–1914). Source: Wikidata Q568386
flowchart TB
    subgraph P1["① The Origins of Photography"]
        p1_camera["Camera obscura"]
        p1_calotype["Calotype (negative–positive process, 1841)<br/>William Henry Fox Talbot (UK, 1800–1877)<br/>The first photographically illustrated book, 〈The Pencil of Nature〉 (1844–1846)"]
        p1_niepce["Joseph Nicéphore Niépce (France, 1765–1833)<br/>Heliography: fixing an image made with a camera"]
        p1_daguerre["Daguerreotype (introduced to the public in 1839)<br/>Louis-Jacques-Mandé Daguerre (France, 1787–1851)"]
        p1_collodion["Wet-plate collodion process (1851)<br/>Frederick Scott Archer (UK, 1813–1857)"]
        p1_processJunction[" "]:::junction
        p1_expression["New uses of photography"]
        p1_portrait["Portrait photography<br/>Nadar (France, 1820–1910)<br/>Photo book 〈Gallery of Contemporaries〉 (1870)"]
        p1_landscape["Landscape photography<br/>Société héliographique<br/>Henri Le Secq (France, 1818–1882)<br/>Édouard Baldus (France, 1813–1889)<br/>Maxime Du Camp (France, 1822–1894)<br/>Photo book 〈Egypt, Nubia, Palestine, and Syria〉 (1852)<br/>Antonio Beato (Italy, 1832–1906)<br/>〈The Ikeda Mission in Front of the Sphinx〉"]
        p1_war["War photography<br/>Roger Fenton (UK, 1819–1869): documented the Crimean War<br/>Timothy H. O’Sullivan (US, 1840–1882): documented the American Civil War<br/>Carleton E. Watkins (US, 1829–1916)<br/>William Henry Jackson (US, 1843–1942)"]
        p1_tourism["Travel photography<br/>Picture postcards become popular"]
        p1_science["Scientific photography"]
        p1_medical["Medical photography"]
        p1_astronomy["Astronomical photography"]
        p1_forensic["Forensic photography<br/>Alphonse Bertillon (France, 1853–1914)<br/>〈Photographic Portraits of Criminals〉 (1880s)"]
        p1_sequence["Sequential photography<br/>Eadweard Muybridge (UK, 1830–1904)<br/>〈Series of a Galloping Horse〉 (1878)<br/>Photo book 〈Animal Locomotion〉 (1887)"]
    end
    subgraph P2["② The Development of Photography"]
        p2_natural["Naturalistic photography<br/>Peter Henry Emerson (UK)"]
        p2_art["Art photography<br/>Oscar Gustave Rejlander (Sweden)<br/>Henry Peach Robinson (UK), Pictorial Effect in Photography (1869)<br/>Julia Margaret Cameron (India)<br/>David Octavius Hill &amp; Robert Adamson (UK)"]
        p2_secession["Photo-Secession (1902)<br/>Alfred Stieglitz (US): Straight photography<br/>Edward Steichen (US)<br/>A. L. Coburn (US)<br/>C. H. White (US)"]
        p2_linkedJunction[" "]:::junction
        p2_linked["The Linked Ring (1892)<br/>Frederick H. Evans (UK)<br/>Alexander Keighley (UK)<br/>Francis Meadow Sutcliffe (UK)<br/>Robert Demachy (France)<br/>Alfred Stieglitz (US)<br/>Edward Steichen (US)"]
        p2_branchJunction[" "]:::junction
        p2_montage["Photomontage<br/>George Grosz (Germany)<br/>John Heartfield (Germany)<br/>Raoul Hausmann (Austria)<br/>Hannah Höch (Germany)"]
        p2_journalism["Photojournalism from the 1930s<br/>German reportage<br/>Erich Salomon (Germany) · Martin Munkácsi (Hungary) · Alfred Eisenstaedt (Germany)<br/>American documentary photography<br/>Jacob Riis (Denmark) · Lewis Hine (US) · Dorothea Lange (US)<br/>Walker Evans (US) · Margaret Bourke-White (US)<br/>Magnum Photos cooperative (since 1947)<br/>Henri Cartier-Bresson (France) · Robert Capa (Hungary) · David Seymour (Russia)<br/>William Klein (US), New York (1956)<br/>Robert Frank (Switzerland), The Americans (1958)"]
        p2_nature["Nature photography<br/>Group f/64 (1932)<br/>Ansel Adams (US) · Edward Weston · Imogen Cunningham (US)"]
        p2_surreal["Surrealism in the 1920s<br/>Henri Cartier-Bresson (France)<br/>Man Ray (US)<br/>André Kertész (Hungary)"]
        p2_fashion["Fashion photography<br/>George Hoyningen-Huene (Russia)<br/>Martin Munkácsi (Hungary)<br/>Irving Penn (US)<br/>Richard Avedon (US)<br/>Diane Arbus (US)"]
    end
    subgraph P3["③ Contemporary Photography"]
        p3_document["1960 New Document<br/>Exhibition ’New Document’ (1967)<br/>Diane Arbus (USA)<br/>Lee Friedlander (USA): Self-portrait<br/>Garry Winogrand (USA)"]
        p3_image["Image School<br/>Robert Heinecken (USA)<br/>Jerry Uelsmann (USA)<br/>Ray Metzker (USA)"]
        p3_contemporary["1966 Contemporary Photography<br/>Exhibition ’Contemporary Photography: Towards the Social Landscape’ (1966)<br/>Lee Friedlander (USA) · Garry Winogrand (USA)<br/>Duane Michals (USA) · Bruce Davidson (USA) · Danny Lyon (USA)"]
        p3_self["Self-portrait<br/>Cindy Sherman (USA)<br/>Nan Goldin (USA)"]
        p3_concept["Conceptual Photo<br/>Duane Michals (USA)"]
        p3_lowerJunction[" "]:::junction
        p3_topographic["New Topographics<br/>Lewis Baltz (USA)<br/>Robert Adams (USA)"]
        p3_color["New Color<br/>William Eggleston (USA)<br/>Joel Meyerowitz (USA)<br/>John Pfahl (USA)<br/>Joel Sternfeld (USA)"]
        p3_ritts["Herb Ritts (USA)"]
        p3_sayn["Alastair Thain (UK)"]
        p3_weber["Bruce Weber (USA)"]
        p3_mapplethorpe["Robert Mapplethorpe (USA)"]
        p3_portraitHub["Fashion and advertising portraiture, 1980s–"]
    end
    p1_camera --> p1_calotype
    p1_camera --> p1_niepce
    p1_niepce -->|"The two began working together (1829)"| p1_daguerre
    p1_daguerre --- p1_processJunction
    p1_collodion --- p1_processJunction
    p1_processJunction --> p1_expression
    p1_expression --> p1_portrait
    p1_expression --- p1_landscape
    p1_expression --- p1_war
    p1_expression --- p1_tourism
    p1_expression --> p1_science
    p1_science --- p1_medical
    p1_science --- p1_astronomy
    p1_science --- p1_forensic
    p1_science --- p1_sequence
    p1_calotype -.->|"Negative–positive principle carried onto glass negatives"| p1_collodion
    p2_natural ---|"Opposition"| p2_art
    p2_natural --- p2_secession
    p2_secession --- p2_linkedJunction
    p2_linked --- p2_linkedJunction
    p2_linkedJunction --- p2_branchJunction
    p2_branchJunction --- p2_montage
    p2_branchJunction --- p2_journalism
    p2_branchJunction --- p2_nature
    %% ②: The line marked Opposition crosses from page 404 to Art photography on page 405. Surrealism and Fashion photography have no lines in the source.
    p2_art -.->|"Robinson and others founded the Linked Ring in 1892"| p2_linked
    p2_surreal -.-|"1920s Dada · avant-garde"| p2_montage
    p2_surreal -.->|"Cartier-Bresson co-founded Magnum (1947)"| p2_journalism
    p2_journalism -.-|"Martin Munkácsi moved from reportage to fashion"| p2_fashion
    p2_secession -.->|"Steichen shot fashion for Vogue from 1923"| p2_fashion
    p3_document --> p3_image
    p3_document --> p3_self
    p3_concept --- p3_self
    p3_concept --- p3_lowerJunction
    p3_lowerJunction --- p3_self
    p3_lowerJunction --- p3_topographic
    p3_contemporary --- p3_topographic
    p3_color --- p3_topographic
    %% ③: The four portrait photographers at the bottom have no lines in the source.
    p3_portraitHub -.- p3_ritts & p3_sayn & p3_weber
    p3_mapplethorpe -.-|"Black-and-white portraits · nudes"| p3_portraitHub
    p3_mapplethorpe -.-|"Self-portraits · 1980s New York"| p3_self
    %% Links between parts
    p1_portrait -.->|"Portraitists Hill &amp; Adamson and Cameron pioneered art photography"| p2_art
    p1_collodion -.->|"Rejlander and Robinson made combination prints from wet-plate negatives"| p2_art
    p2_journalism -.->|"Frank's The Americans influenced Winogrand and Friedlander"| p3_document
    p2_fashion -.->|"Diane Arbus: from fashion photography to New Document"| p3_document
    p2_fashion -.->|"Fashion and advertising portraiture after Avedon and Penn"| p3_portraitHub
    classDef junction fill:none,stroke:none,padding:0px
```
