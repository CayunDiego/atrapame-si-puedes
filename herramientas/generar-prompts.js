/* Genera prompts-flow.md y prompts-prueba.md: un prompt para Flow por cada imagen que usa el juego.
   Uso: node herramientas/generar-prompts.js [carpeta]   (por defecto ../Context/Trabajo, fuera de lo que se publica)
   Si agregás una ciudad o un lugar en index.html, sumá su descripción en DESC y volvé a correrlo. */
const fs=require('fs'),path=require('path');
const d=require('./datos-juego.js')();
const salida=path.resolve(process.argv[2]||path.join(__dirname,'..','..','Context','Trabajo'));
if(!fs.existsSync(salida)){console.error('No existe la carpeta '+salida+'. Pasá otra: node herramientas/generar-prompts.js <carpeta>');process.exit(1)}

/* qué tiene que mostrar cada imagen (en inglés: Flow reconoce mejor los lugares reales así) */
const DESC={
'madrid/aeropuerto':'Madrid-Barajas Airport Terminal 4S check-in hall, the long undulating bamboo-slat ceiling with round skylights, held by bright yellow Y-shaped steel columns on angled concrete bases, rows of check-in counters and a polished stone floor, symmetrical view down the hall',
'madrid/museo-del-prado':'the Prado Museum in Madrid, neoclassical facade with columns and the bronze statue of Velázquez in front, tree-lined Paseo del Prado',
'madrid/mercado-de-san-miguel':'Mercado de San Miguel in Madrid, early 20th-century iron-and-glass market hall, warm light, tapas counters and hanging hams inside',
'madrid/estacion':'Madrid Atocha railway station, the historic iron-and-glass shed with its lush tropical garden of palm trees inside',
'madrid/bus':'Estación Sur de Autobuses in Madrid, a busy modern intercity bus terminal with rows of coaches at numbered bays',
'lisboa/aeropuerto':'Lisbon Humberto Delgado Airport, terminal facade with the control tower and aircraft on the apron, Atlantic light',
'lisboa/casa-de-fado-en-alfama':'a cozy fado house in the Alfama district of Lisbon at dusk, stone arches, azulejo tiles, a Portuguese guitar on a chair, candlelit tables',
'lisboa/torre-de-belem':'Belém Tower in Lisbon, the ornate Manueline limestone fortress standing in the Tagus river',
'lisboa/estacion':'Lisbon Oriente station by Santiago Calatrava, white steel canopy shaped like a forest of palm trees over the platforms',
'lisboa/bus':'Sete Rios bus terminal in Lisbon, intercity coaches parked under a simple modern canopy, palm trees nearby',
'paris/estacion':'Gare du Nord in Paris, the grand 19th-century stone facade crowned with statues of cities, taxis in front',
'paris/museo-del-louvre':'the Louvre Museum in Paris, the glass pyramid in the Cour Napoléon framed by the palace wings',
'paris/cafe-en-montmartre':'a classic café terrace in Montmartre, Paris, wicker chairs on a cobbled street, the white dome of Sacré-Cœur in the background',
'paris/aeropuerto':'Paris Charles de Gaulle Airport Terminal 1, the circular concrete building with crisscrossing glass tube escalators',
'paris/bus':'the Paris Bercy-Seine coach station, intercity buses parked beside the Seine with Parisian apartment buildings behind',
'londres/aeropuerto':'London Heathrow Airport Terminal 5, enormous glass and steel hall with a wavy roof, aircraft tails outside',
'londres/museo-britanico':'the British Museum in London, the Great Court with its spectacular glass-and-steel tessellated roof around the round Reading Room',
'londres/mercado-de-camden':'Camden Market in London, colorful shopfronts with giant sculptures, Regent\'s Canal lock and brick warehouses',
'londres/estacion':'St Pancras International in London, red-brick Victorian gothic hotel facade and the vast blue iron train shed',
'londres/bus':'Victoria Coach Station in London, art-deco building and coaches lined up at the gates',
'londres/puerto':'Harwich International Port in England, a large ferry docked at the terminal on a grey North Sea morning',
'amsterdam/estacion':'Amsterdam Centraal station, neo-renaissance red-brick facade with twin towers, trams and bicycles in front, canal water',
'amsterdam/museo-van-gogh':'the Van Gogh Museum in Amsterdam on Museumplein, modern grey stone building with the curved glass entrance hall',
'amsterdam/mercado-de-flores':'the Bloemenmarkt floating flower market on the Singel canal in Amsterdam, stalls of tulips and bulbs, gabled canal houses',
'amsterdam/aeropuerto':'Amsterdam Schiphol Airport, long glass terminal with the blue-and-white control tower, KLM-style aircraft at the gates (no logos)',
'amsterdam/bus':'Amsterdam Sloterdijk station area, modern bus platforms under a glass canopy with intercity coaches',
'amsterdam/puerto':'the ferry terminal at Hoek van Holland, a big overnight ferry moored by the quay, flat Dutch dunes and a lighthouse',
'berlin/estacion':'Berlin Hauptbahnhof, the huge multi-level glass-and-steel central station with its curved glass roof',
'berlin/puerta-de-brandeburgo':'the Brandenburg Gate in Berlin with the Quadriga on top, Pariser Platz in front',
'berlin/bar-en-kreuzberg':'a lively bar in Kreuzberg, Berlin, at night, graffiti-covered brick walls, string lights, the elevated U-Bahn line nearby',
'berlin/aeropuerto':'Berlin Brandenburg Airport, clean modern terminal with a large dark roof canopy and glass facade',
'berlin/bus':'Berlin ZOB central bus station next to the Funkturm radio tower, intercity coaches at the bays',
'praga/puente-de-carlos':'Charles Bridge in Prague, the gothic stone bridge lined with baroque statues, Prague Castle on the hill behind, Vltava river',
'praga/reloj-astronomico':'the Prague Astronomical Clock on the Old Town Hall tower, ornate medieval dial with blue and gold rings',
'praga/cerveceria-en-mala-strana':'a traditional Czech beer hall in Malá Strana, Prague, vaulted ceilings, long wooden tables, frothy beer mugs',
'praga/aeropuerto':'Prague Václav Havel Airport terminal, modern glass facade with aircraft outside',
'praga/estacion':'Praha hlavní nádraží, the Art Nouveau Fanta building of Prague main station with its domed hall and towers',
'praga/bus':'Florenc bus station in Prague, a busy coach terminal with buses at long platforms',
'viena/opera-estatal':'the Vienna State Opera, neo-renaissance building on the Ringstrasse with arched loggia, lit at dusk',
'viena/cafe-central':'Café Central in Vienna, grand coffeehouse interior with vaulted ceilings, marble columns, chandeliers and a cake display',
'viena/palacio-de-schonbrunn':'Schönbrunn Palace in Vienna, the yellow baroque palace with formal gardens and the Gloriette on the hill',
'viena/aeropuerto':'Vienna International Airport, modern terminal with the tall control tower',
'viena/estacion':'Wien Hauptbahnhof, Vienna main station with its distinctive diamond-shaped folded roof over the platforms',
'viena/bus':'Vienna International Busterminal at Erdberg, intercity coaches parked under a modern canopy',
'roma/coliseo':'the Colosseum in Rome, the ancient amphitheater with its arched tiers, warm stone',
'roma/fontana-di-trevi':'the Trevi Fountain in Rome, baroque fountain with Oceanus and turquoise water against the palace facade',
'roma/estacion':'Roma Termini station, the long modernist facade with its wave-like concrete canopy',
'roma/aeropuerto':'Rome Fiumicino Airport, long terminal with glass walls and aircraft at the gates',
'roma/bus':'Roma Tiburtina bus terminal, intercity coaches beside the modern glass station building',
'roma/puerto':'the port of Civitavecchia near Rome, a large ferry docked by the Forte Michelangelo stone fortress',
'atenas/puerto':'the port of Piraeus near Athens, big blue-and-white ferries moored along the quays, hills with white buildings',
'atenas/acropolis':'the Acropolis of Athens, the Parthenon on the rocky hill above the city, olive trees in the foreground',
'atenas/mercado-de-monastiraki':'Monastiraki flea market in Athens, narrow street of stalls, the Acropolis visible above the rooftops',
'atenas/aeropuerto':'Athens Eleftherios Venizelos Airport terminal, bright modern building with aircraft and dry hills behind',
'atenas/bus':'KTEL Kifisos bus terminal in Athens, rows of intercity coaches at the bays',
'atenas/estacion':'Athens central railway station (Larissis), the neoclassical station building with modern trains',
'santorini/puerto':'Athinios port in Santorini, a ferry docked at the foot of the towering volcanic caldera cliffs with a zigzag road',
'santorini/mirador-de-oia':'the viewpoint of Oia in Santorini, white cube houses and blue domes on the caldera cliff above the Aegean sea',
'santorini/bodega-en-pyrgos':'a winery terrace near Pyrgos village in Santorini, vineyards with low basket-shaped vines, white chapel on the hill',
'santorini/aeropuerto':'Santorini (Thira) airport, small terminal with a plane on the runway, the island\'s hills behind',
'estambul/gran-bazar':'the Grand Bazaar in Istanbul, vaulted painted arcades full of lamps, carpets and ceramics',
'estambul/santa-sofia':'Hagia Sophia in Istanbul, the great dome and four minarets, gardens in front',
'estambul/muelle-de-eminonu':'Eminönü pier in Istanbul, ferries on the Golden Horn, the New Mosque and the Galata Tower in view',
'estambul/aeropuerto':'Istanbul Airport, the vast modern terminal with tulip-shaped control tower',
'estambul/bus':'the Esenler Otogar in Istanbul, a huge circular intercity bus station with dozens of coaches',
'estambul/estacion':'Sirkeci railway station in Istanbul, orientalist facade with rose windows, historic terminus of the Orient Express',
'ronda/puente-nuevo':'the Puente Nuevo bridge in Ronda, the tall stone bridge spanning the 100-metre-deep El Tajo gorge, white houses on the cliff edge',
'ronda/plaza-de-toros-de-la-real-maestranza':'the historic bullring of Ronda, white two-tier arcade of stone columns around a sand arena (empty, no animals)',
'ronda/taberna-en-la-calle-nueva':'a traditional Andalusian tavern on Calle Nueva in Ronda, tiled bar, hanging hams, whitewashed walls',
'ronda/estacion':'the small railway station of Ronda, Andalusia, low white building with a regional train',
'ronda/bus':'Ronda bus station, a small Andalusian coach terminal with a bus under the sun',
'malaga/aeropuerto':'Málaga-Costa del Sol Airport terminal, palm trees and aircraft under bright sun',
'malaga/museo-picasso':'the Picasso Museum in Málaga, the Buenavista Palace with a renaissance courtyard',
'malaga/chiringuito-de-la-malagueta':'a beach bar on La Malagueta beach in Málaga, sardines grilling on skewers in a sand-filled boat, Mediterranean sea',
'malaga/estacion':'Málaga María Zambrano railway station, modern glass building with high-speed trains',
'malaga/bus':'Málaga bus station, coaches parked beside palm trees',
'sevilla/estacion':'Seville Santa Justa railway station, the modern brick hall with a long vaulted roof',
'sevilla/real-alcazar':'the Royal Alcázar of Seville, Mudéjar courtyard with arches, tilework and a long reflecting pool',
'sevilla/tablao-en-triana':'a flamenco tablao in Triana, Seville, a small wooden stage with a guitar and chairs, tiled walls, warm spotlights (no dancers)',
'sevilla/aeropuerto':'Seville San Pablo Airport, terminal with Moorish-inspired domes and arches',
'sevilla/bus':'the Plaza de Armas bus station in Seville, the former neo-Mudéjar railway station with its iron canopy',
'cordobaes/estacion':'Córdoba railway station in Spain, the modern Andalusian-style building with a white facade, horseshoe arches and palm trees, a high-speed AVE train at the platform',
'cordobaes/mezquita-catedral':'the Mosque-Cathedral of Córdoba interior, the forest of double arches in red brick and white stone on marble columns, warm light, a Renaissance cathedral nave rising in the middle',
'cordobaes/taberna-de-salmorejo':'a traditional tavern in the old town of Córdoba, white walls with blue flowerpots, wooden bar, plates of salmorejo with ham and egg, tiled floor',
'cordobaes/aeropuerto':'Córdoba Airport in Spain, a small modern low white terminal, Andalusian countryside and olive trees beyond the apron',
'cordobaes/bus':'Córdoba bus station in Spain, a modern station next to the railway with coaches at the bays under a canopy, orange trees along the street',
'cordobaar/aeropuerto':'Córdoba Ingeniero Taravella Airport in Argentina, a modern terminal with a glass facade and the Sierras hills in the distance',
'cordobaar/manzana-jesuitica':'the interior of the Church of the Society of Jesus in Córdoba, Argentina: a single long nave whose wooden ceiling is shaped like an upturned ship hull, made of dark cedar beams, plain whitewashed walls, a gilded baroque wooden altarpiece at the end, soft light from high windows',
'cordobaar/cabildo-de-cordoba':'the Cabildo of Córdoba, Argentina: a long white colonial building with a double row of arcades and a simple tiled roof facing the Plaza San Martín, with the cathedral dome faintly behind, early morning',
'cordobaar/bus':'Córdoba Terminal de Ómnibus in Argentina, a large hall with ticket windows and long-distance coaches at numbered platforms',
'cordobaar/estacion':'Estación Mitre railway station in Córdoba, Argentina, an old brick-and-stone British-style station with a clock and a platform canopy',
'tokio/bus':'the Shinjuku Expressway Bus Terminal in Tokyo, a modern multi-level bus station with coaches at the bays beneath office towers',
'tokio/estacion':'Tokyo Station, the historic red-brick Marunouchi building with its green domes and the plaza in front, early morning',
'bangkok/bus':'Mo Chit bus terminal in Bangkok, a big covered station with long-distance coaches and tuk-tuks outside',
'bangkok/estacion':'Bangkok Krung Thep Aphiwat Central Terminal, a vast modern railway hall with a high glass roof and long platforms',
'delhi/estacion':'New Delhi railway station, the red-brick building with its large entrance and arrival hall, rickshaws outside, soft morning haze',
'dubai/estacion':'a futuristic Dubai Metro station with a long curved silver roof and glass walls above the highway, skyscrapers in the haze',
'cairo/bus':'Cairo Gateway bus terminal, a large station with coaches under a concrete canopy and palm trees',
'marrakech/bus':'Marrakech bus station, the Gare routière with coaches parked in a courtyard beside the pink city walls',
'marrakech/estacion':'Marrakech railway station, a modern building with Moorish arches and pink-ochre walls, palm trees and a quiet platform',
'kioto/estacion':'Kyoto Station, the huge glass-and-steel modern station with its enormous atrium and long staircase, Kyoto Tower faintly visible outside',
'kioto/santuario-fushimi-inari':'Fushimi Inari Shrine in Kyoto, a tunnel of thousands of vermilion torii gates climbing a forested hill, dappled light',
'kioto/bosque-de-bambu-de-arashiyama':'the Arashiyama bamboo grove in Kyoto, a narrow path between towering green bamboo stalks in soft light',
'kioto/aeropuerto':'Kansai International Airport near Osaka, a long, curved glass terminal with a huge wing-shaped roof over the bay',
'kioto/bus':'Kyoto bus terminal in front of Kyoto Station, rows of city buses at numbered stops under a glass canopy',
'mumbai/aeropuerto':'Mumbai Chhatrapati Shivaji airport Terminal 2, a vast hall with a coffered ceiling decorated with peacock-inspired patterns and a long, bright concourse',
'mumbai/puerta-de-la-india':'the Gateway of India in Mumbai, the great basalt arch on the waterfront with the Arabian Sea and the Taj Mahal Palace hotel beside it, hazy morning light',
'mumbai/dhobi-ghat':'Dhobi Ghat in Mumbai, open-air stone washing pens with rows of laundry hanging, high-rise buildings behind, seen from a bridge',
'mumbai/bus':'Mumbai Central bus terminal, rows of red double-decker and city buses under a roofed bay with passengers waiting',
'mumbai/estacion':'Chhatrapati Shivaji Maharaj Terminus in Mumbai, the great Victorian Gothic station with domes, turrets and carved stone arches, early morning',
'singapur/aeropuerto':'Singapore Changi Airport, a bright terminal hall with lush indoor greenery and a high glass ceiling',
'singapur/jardines-de-la-bahia':'Gardens by the Bay in Singapore, the giant Supertrees covered in plants and the glass domes, seen from a walkway, hazy morning light',
'singapur/centro-de-comida-lau-pa-sat':'Lau Pa Sat hawker centre in Singapore, a Victorian cast-iron pavilion with an octagonal roof and rows of tables under ceiling fans',
'hanoi/aeropuerto':'Hanoi Noi Bai Airport Terminal 2, a modern hall with an undulating roof and large glass windows',
'hanoi/lago-hoan-kiem':'Hoan Kiem Lake in Hanoi, the small red pagoda on its island and the red wooden Huc Bridge, willows and mist at dawn',
'hanoi/templo-de-la-literatura':'the Temple of Literature in Hanoi, a courtyard with traditional red-lacquered pavilions, stone steles on turtles and old trees',
'hanoi/bus':'Hanoi My Dinh bus station, a modern bus terminal with coaches at the bays under a covered area',
'hanoi/estacion':'Hanoi railway station, the French colonial yellow-and-white building with a central clock tower and tracks in front',
'dakar/aeropuerto':'Dakar Blaise Diagne International Airport, a modern terminal with a curved roof and palm trees in a flat landscape',
'dakar/isla-de-goree':'Gorée Island off Dakar, colorful colonial buildings with ochre and pink walls and bougainvillea along a quiet cobbled street',
'dakar/monumento-al-renacimiento-africano':'the African Renaissance Monument in Dakar, the huge bronze statue of a man, woman and child on a green hill above the ocean',
'dakar/bus':'Dakar Gare routière Pompiers, a bustling bus station with colorful local minibuses and a few coaches',
'zanzibar/aeropuerto':'Zanzibar Abeid Amani Karume Airport, a small white terminal with a red tiled roof and palm trees in tropical light',
'zanzibar/ciudad-de-piedra':'Stone Town in Zanzibar, narrow alley between whitewashed coral-stone buildings with carved wooden doors studded with brass',
'zanzibar/mercado-de-darajani':'Darajani Market in Stone Town, Zanzibar, stalls piled with spices, fruits and fish under a covered market hall',
'tunez/aeropuerto':'Tunis-Carthage Airport, a modern terminal with white walls and Arab-inspired arched details, palm trees in the forecourt',
'tunez/ruinas-de-cartago':'the Antonine Baths ruins at Carthage in Tunisia, huge Roman arches and columns beside the Mediterranean Sea',
'tunez/medina-de-tunez':'the medina of Tunis, a covered souk street with vaulted ceilings and stalls of carpets and leather goods, warm light through gaps in the roof',
'tunez/bus':'Tunis bus station Moncef Bey, a busy hall with coaches at the bays and ticket windows',
'tunez/estacion':'Tunis railway station, the modern white building with a clock facing Place de Barcelone, tram tracks in front',
'sidney/aeropuerto':'Sydney Kingsford Smith Airport international terminal, a bright wide hall with a high ceiling and large windows over the apron',
'sidney/opera-de-sidney':'the Sydney Opera House with its white sail-shaped shells and the Harbour Bridge behind it, seen across the water at early morning',
'sidney/playa-de-bondi':'Bondi Beach in Sydney, the long curved golden beach with surf rolling in and the ocean pool at the end, early morning',
'sidney/bus':'Sydney bus terminal at Central Station, bus bays under a covered area with modern buses',
'sidney/estacion':'Sydney Central Station, the grand sandstone Victorian building with its clock tower and the arched entrance hall',
'melbourne/aeropuerto':'Melbourne Tullamarine Airport, a modern terminal with large windows and a long pitched roof',
'melbourne/estacion':'Flinders Street Station in Melbourne, the yellow Edwardian building with its green dome, arches and clocks above the entrance, trams passing',
'melbourne/callejon-hosier-lane':'Hosier Lane in Melbourne, a cobbled laneway with walls covered in colorful street art and graffiti, early morning light',
'melbourne/bus':'Melbourne Southern Cross bus terminal, a bright modern hall with bus bays and a wavy metal roof',
'auckland/aeropuerto':'Auckland Airport international terminal, a bright modern hall with warm timber ceilings and Maori-inspired carvings',
'auckland/sky-tower':'the Sky Tower in Auckland, the tall concrete tower rising above the city skyline and the harbour, seen across the water at early morning',
'auckland/monte-eden':'Mount Eden in Auckland, the green volcanic crater with a grassy rim and the city skyline spread below, early morning haze',
'granada/alhambra':'the Alhambra in Granada, red fortress walls on the hill with the snowy Sierra Nevada behind',
'granada/mirador-de-san-nicolas-en-el-albaicin':'the Mirador de San Nicolás in Granada\'s Albaicín, view across to the Alhambra at golden hour',
'granada/bar-de-tapas-en-la-calle-navas':'a tapas bar on Calle Navas in Granada, small plates on the counter, tiled walls, narrow street outside',
'granada/aeropuerto':'Granada Federico García Lorca Airport, small terminal with mountains behind',
'granada/estacion':'Granada railway station, simple Andalusian station building with a modern train',
'granada/bus':'Granada bus station, modern coach terminal with buses and mountains in the distance',
'barcelona/aeropuerto':'Barcelona El Prat Airport Terminal 1, long white building with a sweeping glass facade',
'barcelona/sagrada-familia':'the Sagrada Família basilica in Barcelona, Gaudí\'s towering spires and the ornate Nativity facade',
'barcelona/mercado-de-la-boqueria':'La Boqueria market in Barcelona, the stained-glass iron entrance arch and colorful fruit stalls',
'barcelona/estacion':'Barcelona Sants railway station, the modern hall with trains and the wide plaza',
'barcelona/bus':'Barcelona Estació del Nord, the historic station building turned bus terminal, coaches in front',
'barcelona/puerto':'the ferry terminal of the Port of Barcelona, big ferry moored, Columbus monument and Montjuïc hill behind',
'valencia/estacion':'Valencia Estació del Nord, Valencian Art Nouveau facade decorated with oranges and mosaics',
'valencia/ciudad-de-las-artes-y-las-ciencias':'the City of Arts and Sciences in Valencia, Calatrava\'s white futuristic buildings over turquoise pools',
'valencia/mercado-central':'the Central Market of Valencia, modernist iron-and-glass market with domes and colorful tiles',
'valencia/aeropuerto':'Valencia Airport, compact modern terminal with aircraft under the Mediterranean sun',
'valencia/bus':'Valencia bus station, coaches at the bays beside the Turia gardens',
'edimburgo/estacion':'Edinburgh Waverley station, glass roof in the valley below the old town, the Scott Monument in view',
'edimburgo/castillo-de-edimburgo':'Edinburgh Castle on the volcanic Castle Rock, stone walls above the city',
'edimburgo/pub-en-la-royal-mile':'a traditional pub on the Royal Mile in Edinburgh, dark wood front, warm windows, stone tenements',
'edimburgo/aeropuerto':'Edinburgh Airport, terminal and the distinctive tall control tower',
'edimburgo/bus':'Edinburgh bus station at St Andrew Square, modern glass coach concourse with buses',
'cardiff/estacion':'Cardiff Central station, the art-deco Portland stone facade with its clock',
'cardiff/castillo-de-cardiff':'Cardiff Castle, the Norman keep on its mound and the gothic revival clock tower',
'cardiff/estadio-principality':'the Principality Stadium in Cardiff by the River Taff, white masts and roof (no logos)',
'cardiff/aeropuerto':'Cardiff Airport, small terminal with a plane on the apron and green Welsh hills',
'cardiff/bus':'Cardiff bus interchange, modern bus station beside Central Square',
'york/estacion':'York railway station, the great curved Victorian iron-and-glass train shed',
'york/catedral-york-minster':'York Minster, the vast gothic cathedral with twin west towers and the great window',
'york/calle-the-shambles':'The Shambles in York, a crooked medieval street with overhanging timber-framed buildings',
'york/bus':'a bus stop beside the medieval city walls of York, a coach parked by the stone gateway',
'dublin/aeropuerto':'Dublin Airport Terminal 2, modern curved glass facade with aircraft',
'dublin/trinity-college':'Trinity College Dublin, the Long Room library with its barrel-vaulted wooden ceiling and tall bookcases',
'dublin/pub-en-temple-bar':'a pub in Temple Bar, Dublin, red facade with hanging flower baskets on a cobbled street, warm lights',
'dublin/puerto':'Dublin Port ferry terminal, a large ferry docked in the River Liffey estuary, cranes in the distance',
'dublin/estacion':'Dublin Connolly station, the Italianate stone building with its central tower',
'florencia/estacion':'Firenze Santa Maria Novella station, the modernist stone-and-glass station facade',
'florencia/galeria-uffizi':'the Uffizi Gallery in Florence, the long arcaded courtyard leading to the Arno, statues in niches',
'florencia/ponte-vecchio':'the Ponte Vecchio in Florence, the medieval bridge lined with jewelry shops over the Arno at sunset',
'florencia/aeropuerto':'Florence Peretola Airport, small terminal with Tuscan hills and cypresses behind',
'florencia/bus':'Florence bus station near Santa Maria Novella, coaches and Renaissance buildings',
'venecia/estacion':'Venezia Santa Lucia station, the steps facing the Grand Canal with vaporetto boats',
'venecia/plaza-de-san-marcos':'Piazza San Marco in Venice, St Mark\'s Basilica with golden mosaics and the tall bell tower',
'venecia/mercado-de-rialto':'the Rialto market in Venice, fish and vegetable stalls under arcades by the Grand Canal, Rialto bridge nearby',
'venecia/aeropuerto':'Venice Marco Polo Airport, the water-taxi dock and lagoon in front of the terminal',
'venecia/bus':'Piazzale Roma in Venice, the bus terminal where the road ends at the edge of the lagoon',
'napoles/puerto':'the port of Naples, ferries at Molo Beverello with Castel Nuovo and Mount Vesuvius behind',
'napoles/museo-arqueologico':'the National Archaeological Museum of Naples, grand red-and-stone facade, marble statues inside',
'napoles/pizzeria-en-spaccanapoli':'a pizzeria in Spaccanapoli, Naples, wood-fired oven glowing, narrow street with hanging laundry',
'napoles/aeropuerto':'Naples Capodichino Airport, terminal with Mount Vesuvius in the distance',
'napoles/estacion':'Napoli Centrale station on Piazza Garibaldi, the modern station with its triangular canopy',
'napoles/bus':'the Metropark bus terminal at Napoli Centrale, intercity coaches and the station behind',
'nuevayork/aeropuerto':'New York JFK Airport Terminal 4, long modern glass hall with departure boards and aircraft outside',
'nuevayork/estatua-de-la-libertad':'the Statue of Liberty on Liberty Island in New York harbor, seen from the water with the Manhattan skyline faint in the haze',
'nuevayork/estacion':'Grand Central Terminal in New York, the vast main concourse with its celestial ceiling and the big four-faced clock, arched windows with shafts of light',
'nuevayork/bus':'Port Authority Bus Terminal in New York, a busy bus gate area with coaches at the platforms',
'losangeles/aeropuerto':'Los Angeles LAX airport, the Theme Building flying-saucer tower and palm trees on the approach road',
'losangeles/paseo-de-la-fama-de-hollywood':'the Hollywood Walk of Fame on Hollywood Boulevard, terrazzo stars on the pavement and the Chinese Theatre forecourt in the background',
'losangeles/playa-de-venice-beach':'Venice Beach in Los Angeles, the boardwalk with palm trees, murals and the beach and Pacific Ocean behind',
'losangeles/bus':'the Los Angeles Union Station area and its bus plaza, mission revival building, palm trees and coaches',
'toronto/aeropuerto':'Toronto Pearson Airport Terminal 1, a bright airy hall with a vaulted ceiling and big windows',
'toronto/torre-cn':'the CN Tower in Toronto rising above the downtown skyline, seen across the harbour and Lake Ontario',
'toronto/mercado-de-st-lawrence':'St. Lawrence Market in Toronto, the historic brick market hall with stalls of cheese, produce and meats',
'toronto/bus':'Toronto Union Station bus terminal, modern coach bays with buses on the lower level of a glass building',
'toronto/estacion':'Toronto Union Station, the grand neoclassical stone building with tall columns and its vaulted Great Hall',
'mexico/aeropuerto':'Mexico City Benito Juárez Airport Terminal 1, a large hall with high ceilings and a sweeping glass front',
'mexico/zocalo-y-catedral':'the Zócalo in Mexico City, the vast main square with the Metropolitan Cathedral and the National Palace, huge flag pole at the center',
'mexico/museo-frida-kahlo':'the Casa Azul, the Frida Kahlo Museum in Coyoacán, Mexico City, a cobalt-blue house with a garden courtyard and tropical plants',
'mexico/bus':'TAPO bus terminal in Mexico City, a huge domed hall with ticket counters and rows of coaches outside',
'habana/aeropuerto':'Havana José Martí Airport, a modest 1960s-style terminal with vintage cars waiting at the curb',
'habana/malecon-de-la-habana':'the Malecón seawall in Havana, curving sea promenade with waves, colorful faded buildings and classic American cars of the 1950s',
'habana/bar-en-la-habana-vieja':'a classic bar in Old Havana, wood bar counter, fans on the ceiling, bottles of rum and posters on the walls, warm tropical light',
'cartagena/aeropuerto':'Cartagena Rafael Núñez Airport, small open-air Caribbean terminal with palm trees and a bright blue sky',
'cartagena/ciudad-amurallada':'the Walled City of Cartagena de Indias, a colonial street with colorful balconies full of bougainvillea and the old stone city wall',
'cartagena/castillo-de-san-felipe':'the Castillo San Felipe de Barajas in Cartagena, a massive stone fortress on a hill with long ramps and tunnels',
'cartagena/bus':'Cartagena bus terminal, a modern Colombian coach station with buses at numbered gates',
'lima/aeropuerto':'Lima Jorge Chávez Airport, modern terminal with a long glass facade and mountains in the haze behind',
'lima/plaza-mayor-de-lima':'the Plaza Mayor of Lima, colonial square with the Cathedral, the yellow Government Palace and carved wooden balconies',
'lima/cevicheria-en-miraflores':'a ceviche restaurant on the Miraflores cliff in Lima, open dining room with ocean view, bowls of fresh ceviche and lime on a wooden table',
'lima/bus':'Lima Terminal Terrestre, a long covered bus platform with coaches parked in a row',
'rio/aeropuerto':'Rio de Janeiro Galeão Airport, a spacious modern terminal with large windows and tropical light',
'rio/cristo-redentor':'Christ the Redeemer statue on Corcovado mountain in Rio de Janeiro, seen from below with the arms spread and a few clouds',
'rio/playa-de-copacabana':'Copacabana Beach in Rio de Janeiro, the wavy black-and-white pavement promenade, wide sand beach and the Atlantic Ocean',
'rio/bus':'Novo Rio bus terminal in Rio de Janeiro, a large concrete station with coaches at the platforms',
'rio/estacion':'Central do Brasil railway station in Rio de Janeiro, the art-deco building with a tall clock tower',
'buenosaires/aeropuerto':'Buenos Aires Ezeiza Airport, a wide modern terminal with a glass facade and flat green land',
'buenosaires/obelisco':'the Obelisco on Avenida 9 de Julio in Buenos Aires, the tall white obelisk in the middle of the huge avenue with city buildings around',
'buenosaires/milonga-en-san-telmo':'a traditional milonga tango hall in San Telmo, Buenos Aires, old wooden floor, small round tables with candles and arched windows (no dancers)',
'buenosaires/bus':'Retiro bus terminal in Buenos Aires, a huge hall with rows of ticket windows and coach bays',
'buenosaires/estacion':'Retiro railway station in Buenos Aires, the huge iron-and-glass British-style train shed with its clock tower',
'santiago/aeropuerto':'Santiago Arturo Merino Benítez Airport, modern terminal with the snowy Andes mountains behind',
'santiago/plaza-de-armas':'the Plaza de Armas in Santiago de Chile, palm trees, the neoclassical cathedral and the Andes in the distance',
'santiago/cerro-san-cristobal':'San Cristóbal Hill in Santiago de Chile, the white statue of the Virgin Mary on top and the funicular, city below, Andes beyond',
'santiago/bus':'Terminal de Buses Alameda in Santiago de Chile, wide covered bays with coaches and the capital skyline',
'santiago/estacion':'Santiago Estación Central, the huge 19th-century iron train shed with a glass roof and arched facade',
'montevideo/aeropuerto':'Montevideo Carrasco Airport, a bright modern terminal with a wavy white roof and green fields',
'montevideo/mercado-del-puerto':'the Mercado del Puerto in Montevideo, a wrought-iron market hall with parrilla grills, smoke and wooden tables',
'montevideo/rambla-de-montevideo':'the Rambla of Montevideo, the long seaside avenue with a stone wall along the Río de la Plata at golden hour',
'montevideo/bus':'Tres Cruces bus terminal in Montevideo, a modern bus hall with a glass roof and coach bays',
'montevideo/estacion':'Montevideo Central railway station, an elegant 19th-century brick station with a long covered platform',
'panama/aeropuerto':'Panama Tocumen Airport, a light airy glass terminal with a tropical garden',
'panama/canal-de-panama':'the Miraflores Locks of the Panama Canal, a huge cargo ship in the lock chamber with the gates and the lock-side observation terrace',
'panama/casco-viejo':'Casco Viejo in Panama City, colonial buildings with iron balconies and a cobbled plaza with the cathedral and skyscrapers behind',
'panama/bus':'Albrook bus terminal in Panama City, a large modern mall-like hall with rows of buses at the gates',
'tokio/aeropuerto':'Tokyo Haneda Airport international terminal, a clean modern hall with a wooden-lattice ceiling and big windows over the runway',
'tokio/templo-senso-ji':'Senso-ji temple in Asakusa, Tokyo, the Kaminarimon red gate with its giant paper lantern and the long shopping street leading to the temple',
'tokio/cruce-de-shibuya':'Shibuya Crossing in Tokyo seen from above at dusk, huge pedestrian scramble crossing surrounded by tall buildings with giant screens (no readable text, no logos)',
'pekin/aeropuerto':'Beijing Capital International Airport Terminal 3, vast dragon-inspired terminal with a red-and-orange ceiling and long skylights',
'pekin/ciudad-prohibida':'the Forbidden City in Beijing, the Hall of Supreme Harmony with golden-yellow tiled roofs and red walls behind a huge stone courtyard',
'pekin/gran-muralla-de-badaling':'the Great Wall of China at Badaling, the stone wall with watchtowers climbing green mountain ridges on a clear morning',
'pekin/bus':'a large Chinese intercity bus station in Beijing, long platforms with modern coaches and a tall glass roof',
'pekin/estacion':'Beijing South Railway Station, a huge elliptical glass-and-steel roof over a vast concourse with high-speed trains',
'bangkok/aeropuerto':'Bangkok Suvarnabhumi Airport, a huge glass-and-steel terminal hall with a tropical garden and a high curved roof',
'bangkok/gran-palacio':'the Grand Palace in Bangkok, ornate golden spires and multi-tiered roofs in green, orange and gold tiles under a blue sky',
'bangkok/mercado-flotante':'a floating market near Bangkok, long wooden boats full of fruit and food on a narrow canal lined with palm trees and wooden houses',
'delhi/aeropuerto':'Delhi Indira Gandhi Airport Terminal 3, a vast modern hall with a golden-ceilinged concourse and giant hand-mudra sculptures',
'delhi/fuerte-rojo':'the Red Fort in Delhi, massive red sandstone walls and the Lahori Gate with the national flag',
'delhi/mercado-de-chandni-chowk':'Chandni Chowk market in Old Delhi, a crowded narrow lane with colorful stalls of spices, saris and hanging wires overhead',
'delhi/bus':'Delhi ISBT bus terminal, a busy intercity bus station with colorful buses and waiting passengers',
'dubai/aeropuerto':'Dubai International Airport Terminal 3, a huge luxurious concourse with palm-tree-like columns and a high vaulted glass ceiling',
'dubai/burj-khalifa':'the Burj Khalifa in Dubai, the tallest skyscraper in the world, rising above the fountains and the city skyline at dusk',
'dubai/zoco-del-oro':'the Gold Souk in Dubai, a covered arcade lined with shop windows full of gold jewelry under wooden lattice roofs',
'dubai/bus':'Dubai Al Ghubaiba bus station, a modern air-conditioned station with white coaches and palm trees',
'seul/aeropuerto':'Seoul Incheon Airport, a bright and extremely clean terminal with a high arched ceiling and glass front',
'seul/palacio-gyeongbokgung':'Gyeongbokgung Palace in Seoul, the Gwanghwamun gate and the throne hall with colorful painted eaves and the mountains behind',
'seul/mercado-de-gwangjang':'Gwangjang Market in Seoul, rows of food stalls with steaming bibimbap and mung bean pancakes under bright lights',
'seul/bus':'Seoul Express Bus Terminal, a modern multi-level terminal with coaches at the bays',
'seul/estacion':'Seoul Station, the historic red-brick old station building next to the modern glass KTX train terminal',
'cairo/aeropuerto':'Cairo International Airport Terminal 3, a modern hall with beige marble floors and glass walls with some pharaonic motifs',
'cairo/piramides-de-giza':'the Pyramids of Giza and the Great Sphinx at golden hour, desert sand and a distant camel caravan',
'cairo/museo-egipcio':'the Egyptian Museum in Cairo, the dusty-pink neoclassical building and its garden, with a hall of colossal statues inside',
'marrakech/aeropuerto':'Marrakech Menara Airport, a modern terminal with Moorish geometric screens and arches in warm light',
'marrakech/plaza-jemaa-el-fna':'Jemaa el-Fnaa square in Marrakech at dusk, food stalls with smoke and lights and the Koutoubia minaret in the background',
'marrakech/zoco-de-la-medina':'a souk in the Marrakech medina, narrow covered alley with hanging lanterns, carpets and brass goods in dappled light',
'capetown/aeropuerto':'Cape Town International Airport, a bright modern terminal with the flat-topped Table Mountain behind',
'capetown/montana-de-la-mesa':'Table Mountain above Cape Town, the flat-topped mountain with a thin tablecloth of cloud and the city and sea below',
'capetown/isla-robben':'Robben Island off Cape Town, the prison buildings and a lighthouse on a low windswept island with Table Mountain in the distance',
'nairobi/aeropuerto':'Nairobi Jomo Kenyatta Airport, a modern terminal with a high wooden roof and safari-inspired decor',
'nairobi/parque-nacional-de-nairobi':'Nairobi National Park, giraffes and zebras on the savannah with the skyscrapers of Nairobi on the horizon',
'nairobi/mercado-de-los-masai':'a Maasai market in Nairobi, stalls with colorful beadwork, red shukas and wooden carvings spread on the ground under tents',
'comun/banco':'the counter of an elegant old European bank branch, marble floor, brass teller windows, a wall clock, morning light (no logos, no text)'
};
const STYLE='Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.';
const STYLE_SUS='Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.';

const out=[],missing=[],byFile={};let n=0;
const item=(file,title,desc,style)=>{n++;if(!desc)missing.push(file);
  byFile[file]={title,desc,style};
  out.push(`### ${n}. ${title}\n\nArchivo: \`${file}\`\n\n\`\`\`text\n${desc?desc[0].toUpperCase()+desc.slice(1):'(FALTA DESCRIPCIÓN: '+title+')'}. ${style}\n\`\`\`\n`)};
for(const k of d.KEYS){
  const c=d.C[k],done=new Set();
  out.push(`## ${c.n} (${c.c})\n`);
  c.pl.forEach(p=>{const s=d.imgSlug(p[0]);done.add(s);item(`img/${k}/${s}.webp`,`${p[0]} · ${c.n}`,DESC[k+'/'+s],STYLE)});
  d.arrivals(k).filter(x=>!done.has(x)).sort().forEach(x=>item(`img/${k}/${x}.webp`,`${d.termName(k,x)} · ${c.n} (llegada)`,DESC[k+'/'+x],STYLE));
}
out.push('## Comunes\n');
item('img/comun/banco.webp','Banco local (se usa en todas las ciudades)',DESC['comun/banco'],STYLE);
if(d.SUSIMG){out.push('## Sospechosos (retratos opcionales)\n\nSi no los generás, el juego usa los retratos dibujados en SVG.\n');
  d.SUS.forEach(s=>item(`img/sospechosos/${d.SUSIMG.file(s)}.webp`,`${s.n}, alias «${s.a}»`,d.SUSIMG.prompt(s),STYLE_SUS))}

/* testigos: los rostros se piden de a nueve por imagen y los corta importar-imagenes.js */
const T=require('./testigos.js')(d);missing.push(...T.faltan.map(k=>'testigos de '+k));
out.push('## Testigos (planchas de 9 rostros)\n\nLas personas que dan las pistas. Cada imagen es una grilla de 3x3 con nueve retratos: guardala en \x60img/_nuevas/\x60 con el nombre que dice y corré \x60node herramientas/importar-imagenes.js\x60, que la corta y pone cada cara en su lugar. El orden importa: de izquierda a derecha y de arriba abajo, tiene que ser el de la lista.\n\nPara cambiar **una sola** cara, pedí un retrato cuadrado con su descripción (están en \x60herramientas/testigos.js\x60) y guardalo suelto, por ejemplo \x60madrid-testigo-agente-de-aduanas.png\x60 o \x60comun-cajero-3.png\x60.\n');
for(const p of T.planchas)out.push('### Plancha '+p.n+'\n\nArchivo: \x60img/_nuevas/testigos-'+p.n+'.png\x60 (o .jpg), cuadrada 1:1\n\n'+p.cas.map((c,i)=>(i+1)+'. '+c.who+': \x60img/'+c.folder+'/'+c.slug+'.webp\x60').join('\n')+'\n\n\x60\x60\x60text\n'+p.prompt+'\n\x60\x60\x60\n');

const md=`# Prompts para Flow

Una imagen por cada lugar del juego, en estilo de fotografía realista. Copiá el bloque de cada una, pegalo en Flow y guardá el resultado con el nombre de **Archivo** (la carpeta \`img/\` va al lado de \`index.html\`).

- **Formato:** paisaje 16:9 para lugares y terminales; cuadrado 1:1 para los retratos y las planchas de testigos.
- **Resolución:** generá en 1920×1080 (retratos 1024×1024) y exportá a **WebP de 1600×900, calidad 80** (unos 150–250 KB). Los retratos, a 512×512. Sirven [Squoosh](https://squoosh.app) o \`cwebp -q 80 -resize 1600 900 entrada.png -o salida.webp\`.
- **Estilo:** todos los prompts terminan con el mismo bloque de estilo para que las imágenes combinen. Si cambiás el estilo, cambialo en \`herramientas/generar-prompts.js\` y volvé a generar este archivo.
- **Fotos realistas:** los lugares van como fotografía real (por ejemplo, la T4 de Barajas con su techo ondulado de bambú y los pilares amarillos), con una gradación de color cálida para que combinen con la estética de expediente. Los retratos de sospechosos van ilustrados, en estilo noir. Los testigos van como fotos de gente común (son personas inventadas).
- **De día:** pedí siempre la versión diurna. De noche el juego la oscurece solo.
- **Si falta una imagen** el juego muestra un dibujo provisorio con la ruta que espera, así que podés ir sumándolas de a poco.
- Los prompts están en inglés porque Flow reconoce mejor los monumentos así.

Este archivo se genera con \`node herramientas/generar-prompts.js\`: si agregás ciudades o lugares al juego, sumá su descripción en ese script y volvé a correrlo.

**Total: ${n} imágenes y ${T.planchas.length} planchas con los rostros de los testigos (al final).**

${out.join('\n')}`;
fs.writeFileSync(path.join(salida,'prompts-flow.md'),md);
console.log(`prompts-flow.md: ${n} imágenes${missing.length?', sin descripción: '+missing.join(', '):''}`);
if(missing.length)process.exitCode=1;

// tanda de prueba: pocas imágenes para probar el estilo antes de generar todo
const PRUEBA=['madrid/aeropuerto','madrid/museo-del-prado','paris/aeropuerto','paris/museo-del-louvre','roma/coliseo','roma/estacion'];
const pr=PRUEBA.map((k,i)=>{const f='img/'+k+'.webp',b=byFile[f];if(!b)throw new Error('No existe '+f);
  return '### '+(i+1)+'. '+b.title+'\n\nNombre al guardar: \x60'+k.replace('/','-')+'.png\x60 (o .jpg)\n\n\x60\x60\x60text\n'+b.desc[0].toUpperCase()+b.desc.slice(1)+'. '+b.style+'\n\x60\x60\x60\n'});
fs.writeFileSync(path.join(salida,'prompts-prueba.md'),`# Tanda de prueba: 6 imágenes

Para probar el estilo propio del juego antes de generar las 142. Son lugares de Madrid, París y Roma, así que las vas a ver en casos que pasen por esas ciudades.

## El estilo

Fotos **reales y reconocibles** del lugar (como la foto de la T4 de Barajas), pero todas con la misma mirada: luz suave de la mañana, gradación cálida ámbar con sombras verde azuladas, un poco de bruma, grano de película y viñeta, como un fotograma de una película de detectives europea de los años 70. Ese bloque va al final de cada prompt.

## Cómo hacerlo

1. Pegá cada prompt en Flow, en 16:9.
2. Si una sale con carteles legibles, gente en primer plano o el lugar no se parece al real, generala de nuevo.
3. Cuando tengas la primera que te guste (te recomiendo empezar por Barajas), si Flow te deja usar una imagen de referencia, usala para las demás: así el estilo queda más parejo.
4. Guardalas con el nombre que dice cada una y **mandámelas acá en el chat**: yo las recorto a 1600×900, las paso a WebP y las pongo en su lugar. Si las tenés en tu copia del repo, también podés correr \x60node herramientas/importar-imagenes.js\x60 (ver abajo).

${pr.join('\n')}
## Pasarlas al juego vos

Poné los archivos en \x60img/_nuevas/\x60 con el nombre \x60ciudad-lugar\x60 (por ejemplo \x60madrid-aeropuerto.png\x60) y corré:

\x60\x60\x60
node herramientas/importar-imagenes.js
\x60\x60\x60

Necesita ffmpeg. Recorta al centro, las deja en 1600×900 (los retratos en 512×512), las guarda como WebP en \x60img/<ciudad>/<lugar>.webp\x60 y mueve los originales a \x60img/_nuevas/hechas/\x60.
`);
console.log('prompts-prueba.md: '+PRUEBA.length+' imágenes');
