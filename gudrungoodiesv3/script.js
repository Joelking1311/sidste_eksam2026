document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // alberte: her ligger alle oversættelserne (DA, EN, IS, ZH) - pil ikke ved keysene ellers går det i stykker :)
    const texts = {
        da: {
            "utility.address": "Sankt Peders Stræde 35, 1453 København K",
            "utility.hours": "Åben hver dag fra kl. 09:00",
            "brand.subtitle": "The Icelandic Café",

            "nav.home": "Forside",
            "nav.about": "Om Os",
            "nav.menu": "Menu",
            "nav.catering": "Catering",
            "nav.location": "Find Os",

            "hero.eyebrow": "Latinerkvarteret · København",
            "hero.title": "Autentisk islandsk varme i hjertet af København",
            "hero.lead": "Nyd vores all-day brunch, traditionelle islandske klejner, skyrkage og veganske favoritter – lavet fra bunden med kærlighed.",
            "hero.ctaMenu": "Udforsk Menuen",
            "hero.ctaVisit": "Åbningstider & Adresse",

            "about.eyebrow": "Vores Historie",
            "about.title": "Kom for smagen, bliv for varmen",
            "about.p1": "Midt i Sankt Peders Stræde bringer Gudrun Goodies et stykke af Island til København. Vi er en hyggelig, familiedrevet café, hvor traditionelle opskrifter møder moderne københavnsk cafékultur.",
            "about.p2": "Uanset om du kigger forbi til en langsom søndagsbrunch, en rygende varm islandsk lammesuppe eller en friskbagt klejne til eftermiddagskaffen, er du altid velkommen hos os.",

            "food.eyebrow": "Vores Køkken",
            "food.title": "Frisklavet hver dag – også vegansk & glutenfrit",
            "food.p1": "Fra islandsk rugbrød og cremet skyrkage til vores populære veganske græskarsuppe og glutenfri sandwichmuligheder – vi har skabt et menukort, hvor alle ved bordet kan spise med.",
            "food.cta": "Se Hele Menukortet",

            "menu.eyebrow": "Frisk fra køkkenet",
            "menu.title": "Vores Menu",
            "menu.subtitle": "Serveres hele dagen i caféen på Sankt Peders Stræde eller som takeaway.",
            "menu.zoomHint": "Klik på et menukort for at forstørre og bladre",
            "menu.frontCaption": "Forside",
            "menu.backCaption": "Bagside",
            "menu.drinkCaption": "Drikkevarer",
            "menu.a5FrontCaption": "Forside",
            "menu.a5BackCaption": "Bagside",
            "menu.a5DrinkCaption": "Drikkevarer",

            // bestil bord popup
            "book.eyebrow": "Sankt Peders Stræde 35",
            "book.title": "Bestil Bord hos Gudrun Goodies",
            "book.subtitle": "Reserver et hyggeligt bord til brunch, frokost eller eftermiddagskaffe. Vi har åbent man–tors 09–18, fre–lør 09–19 og søn 09–16.",
            "book.name": "Dit navn *",
            "book.phone": "Telefon *",
            "book.email": "E-mail *",
            "book.guests": "Antal gæster *",
            "book.date": "Dato *",
            "book.time": "Tidspunkt *",
            "book.notes": "Særlige ønsker eller allergier (valgfri)",
            "book.submit": "Bekræft Bordbestilling",
            "book.success": "Tak for din bordbestilling! Vi glæder os til at tage imod jer i Sankt Peders Stræde 35.",

            "catering.eyebrow": "Fester & Firmaarrangementer",
            "catering.title": "Skal vi stå for maden til dit næste arrangement?",
            "catering.desc": "Vi sammensætter skræddersyede brunchbuffeter, sandwichfade og islandske kageborde til både små selskaber, møder og private fejringer.",
            "catering.cta": "Se Catering Menu",

            // catering popup tekster
            "catPage.eyebrow": "Catering · København",
            "catPage.modalTitle": "Catering & Selskabsmenuer",
            "catPage.title": "Islandsk gæstfrihed til dit selskab eller firmaarrangement",
            "catPage.lead": "Vi leverer frisklavet brunch, sandwichfade, varme supper og hjemmebagte islandske kager til møder, receptioner og private fester – altid med veganske og glutenfri muligheder.",
            "catPage.ctaInquiry": "Send Forespørgsel",
            "catPage.packagesEyebrow": "Udvalg & Pakker",
            "catPage.packagesTitle": "Vores Cateringpakker",
            "catPage.packagesSubtitle": "Alle pakker kan tilpasses allergier samt veganske og glutenfri ønsker.",
            "catPage.selectPkg": "Forespørg på pakke",
            "catPage.closeModal": "Luk vindue",

            "catPage.pkg1.min": "Min. 10 kuverter",
            "catPage.pkg1.title": "Islandsk Brunchbuffet",
            "catPage.pkg1.price": "179 kr. / person",
            "catPage.pkg1.desc": "Perfekt til morgenmøder, fødselsdage og weekendbrunch.",
            "catPage.pkg1.item1": "Røræg, sprød bacon & friskbagte surdejsboller",
            "catPage.pkg1.item2": "Islandsk rugbrød med hjemmelavet rejesalat",
            "catPage.pkg1.item3": "Udvalg af oste, smør & frisk sæsonfrugt",
            "catPage.pkg1.item4": "Skyrkage & islandske pandekager med rabarbersyltetøj",

            "catPage.pkg2.min": "Min. 8 kuverter",
            "catPage.pkg2.title": "Frokost & Sandwichfade",
            "catPage.pkg2.price": "129 kr. / person",
            "catPage.pkg2.desc": "Ideelt til firmafrokost, workshops og frokostmøder.",
            "catPage.pkg2.item1": "Assorterede sandwiches (rejesalat, laks, kylling/pesto, serrano)",
            "catPage.pkg2.item2": "Veganske & glutenfri sandwichvarianter efter behov",
            "catPage.pkg2.item3": "Mulighed for tilkøb af islandsk lammesuppe eller græskarsuppe",
            "catPage.pkg2.item4": "Anrettet pænt på fade klar til servering",

            "catPage.pkg3.min": "Min. 10 kuverter",
            "catPage.pkg3.title": "Islandsk Kagebord & Kaffe",
            "catPage.pkg3.price": "95 kr. / person",
            "catPage.pkg3.desc": "Til eftermiddagsreceptioner, fejringer og kaffepauser.",
            "catPage.pkg3.item1": "Friskbagte islandske klejner (kleina) med kardemomme",
            "catPage.pkg3.item2": "Cremet skyrkage & vegansk rabarber-crumble",
            "catPage.pkg3.item3": "Assorterede hjemmebagte cookies",
            "catPage.pkg3.item4": "Mulighed for termokander med friskbrygget kaffe & te",

            "catPage.step1.title": "Send dine ønsker",
            "catPage.step1.desc": "Udfyld formularen herunder med dato, antal gæster og eventuelle kosthensyn.",
            "catPage.step2.title": "Vi bekræfter menuen",
            "catPage.step2.desc": "Vi vender hurtigt tilbage med et uforpligtende tilbud – bestil gerne senest 48 timer før.",
            "catPage.step3.title": "Afhentning eller levering",
            "catPage.step3.desc": "Hent maden i Sankt Peders Stræde 35 eller få leveret direkte til døren i København.",

            "catPage.formEyebrow": "Uforpligtende Tilbud",
            "catPage.formTitle": "Send en cateringforespørgsel",
            "catPage.formSubtitle": "Har du spørgsmål? Ring også gerne på +45 23 43 46 64 eller skriv til gudrun66@gmail.com.",
            "catPage.formSuccess": "Tak for din forespørgsel! Vi vender tilbage hurtigst muligt med et tilbud.",
            "catPage.form.name": "Navn / Firma *",
            "catPage.form.email": "E-mail *",
            "catPage.form.phone": "Telefon *",
            "catPage.form.date": "Dato for arrangement *",
            "catPage.form.guests": "Antal personer *",
            "catPage.form.package": "Ønsket pakke",
            "catPage.form.customOpt": "Skræddersyet løsning",
            "catPage.form.notes": "Bemærkninger, allergier eller leveringsadresse",
            "catPage.form.submit": "Send Forespørgsel",

            "location.eyebrow": "Besøg Os",
            "location.title": "Find Os & Åbningstider",
            "location.addressTitle": "Adresse",
            "location.hoursTitle": "Åbningstider",
            "location.monThu": "Mandag – Torsdag",
            "location.friSat": "Fredag – Lørdag",
            "location.sun": "Søndag",
            "location.contactTitle": "Kontakt",
            "location.bookTable": "Bestil Bord",
            "location.cateringLink": "Catering",

            "footer.tagline": "The Icelandic Café · Sankt Peders Stræde 35, København K",
            "footer.followUs": "Følg os"
        },

        en: {
            "utility.address": "Sankt Peders Stræde 35, 1453 Copenhagen K",
            "utility.hours": "Open every day from 09:00",
            "brand.subtitle": "The Icelandic Café",

            "nav.home": "Home",
            "nav.about": "About",
            "nav.menu": "Menu",
            "nav.catering": "Catering",
            "nav.location": "Location",

            "hero.eyebrow": "Latin Quarter · Copenhagen",
            "hero.title": "Authentic Icelandic warmth in the heart of Copenhagen",
            "hero.lead": "Indulge in our all-day brunch, traditional Icelandic kleina pastries, skyr cake, and vegan-friendly favorites — crafted from scratch with love.",
            "hero.ctaMenu": "Explore Menu",
            "hero.ctaVisit": "Hours & Location",

            "about.eyebrow": "Our Story",
            "about.title": "Come for the taste, stay for the warmth",
            "about.p1": "Nestled on Sankt Peders Stræde, Gudrun Goodies brings an authentic slice of Iceland to Copenhagen. We are a cozy, family-run café where traditional recipes meet modern Danish café culture.",
            "about.p2": "Whether you stop by for a slow Sunday brunch, a steaming bowl of Icelandic lamb soup, or a freshly fried kleina with your afternoon coffee, you are always welcome here.",

            "food.eyebrow": "Our Kitchen",
            "food.title": "Made fresh daily — with vegan & gluten-free options",
            "food.p1": "From traditional Icelandic rye bread and creamy skyr cake to our beloved vegan pumpkin soup and gluten-free sandwiches, our menu is made for everyone at the table.",
            "food.cta": "View Full Menu",

            "menu.eyebrow": "Fresh from the kitchen",
            "menu.title": "Our Menu",
            "menu.subtitle": "Served all day in our Sankt Peders Stræde café or for takeaway.",
            "menu.zoomHint": "Click any menu page to enlarge and browse",
            "menu.frontCaption": "Front Page",
            "menu.backCaption": "Back Page",
            "menu.drinkCaption": "Drinks Menu",
            "menu.a5FrontCaption": "Front Page",
            "menu.a5BackCaption": "Back Page",
            "menu.a5DrinkCaption": "Drinks Menu",

            "book.eyebrow": "Sankt Peders Stræde 35",
            "book.title": "Book a Table at Gudrun Goodies",
            "book.subtitle": "Reserve a cozy table for brunch, lunch, or afternoon coffee. Open Mon–Thu 09–18, Fri–Sat 09–19, and Sun 09–16.",
            "book.name": "Your Name *",
            "book.phone": "Phone *",
            "book.email": "Email *",
            "book.guests": "Number of Guests *",
            "book.date": "Date *",
            "book.time": "Time *",
            "book.notes": "Special requests or allergies (optional)",
            "book.submit": "Confirm Table Booking",
            "book.success": "Thank you for booking a table! We look forward to welcoming you at Sankt Peders Stræde 35.",

            "catering.eyebrow": "Events & Gatherings",
            "catering.title": "Hosting a gathering or office event?",
            "catering.desc": "We prepare tailored brunch buffets, sandwich platters, and Icelandic pastry tables for intimate celebrations, corporate meetings, and private events.",
            "catering.cta": "View Catering Menu",

            "catPage.eyebrow": "Catering · Copenhagen",
            "catPage.modalTitle": "Catering & Event Menus",
            "catPage.title": "Icelandic hospitality for your celebration or corporate event",
            "catPage.lead": "We deliver freshly prepared brunch buffets, sandwich platters, warm soups, and homemade Icelandic pastries for meetings, receptions, and private gatherings — always with vegan and gluten-free options.",
            "catPage.ctaInquiry": "Send Inquiry",
            "catPage.packagesEyebrow": "Selection & Packages",
            "catPage.packagesTitle": "Our Catering Packages",
            "catPage.packagesSubtitle": "All packages can be tailored for allergies as well as vegan and gluten-free diets.",
            "catPage.selectPkg": "Inquire about package",
            "catPage.closeModal": "Close window",

            "catPage.pkg1.min": "Min. 10 guests",
            "catPage.pkg1.title": "Icelandic Brunch Buffet",
            "catPage.pkg1.price": "179 DKK / person",
            "catPage.pkg1.desc": "Ideal for breakfast meetings, birthdays, and weekend brunches.",
            "catPage.pkg1.item1": "Scrambled eggs, crispy bacon & freshly baked sourdough buns",
            "catPage.pkg1.item2": "Icelandic rye bread with homemade shrimp salad",
            "catPage.pkg1.item3": "Selection of cheeses, butter & fresh seasonal fruit",
            "catPage.pkg1.item4": "Skyr cake & Icelandic pancakes with rhubarb jam",

            "catPage.pkg2.min": "Min. 8 guests",
            "catPage.pkg2.title": "Lunch & Sandwich Platters",
            "catPage.pkg2.price": "129 DKK / person",
            "catPage.pkg2.desc": "Great for office lunches, workshops, and midday meetings.",
            "catPage.pkg2.item1": "Assorted sandwiches (shrimp salad, salmon, chicken/pesto, serrano)",
            "catPage.pkg2.item2": "Vegan & gluten-free sandwich options upon request",
            "catPage.pkg2.item3": "Optional add-on of Icelandic lamb soup or vegan pumpkin soup",
            "catPage.pkg2.item4": "Arranged on platters ready to serve",

            "catPage.pkg3.min": "Min. 10 guests",
            "catPage.pkg3.title": "Icelandic Pastry & Coffee Table",
            "catPage.pkg3.price": "95 DKK / person",
            "catPage.pkg3.desc": "For afternoon receptions, celebrations, and coffee breaks.",
            "catPage.pkg3.item1": "Freshly made Icelandic kleina twisted doughnuts with cardamom",
            "catPage.pkg3.item2": "Silky skyr cake & vegan rhubarb oat crumble",
            "catPage.pkg3.item3": "Assorted homemade cookies",
            "catPage.pkg3.item4": "Optional thermal carafes of freshly brewed coffee & tea",

            "catPage.step1.title": "Share your details",
            "catPage.step1.desc": "Fill out the form below with your date, guest count, and any dietary preferences.",
            "catPage.step2.title": "We confirm the menu",
            "catPage.step2.desc": "We will reply promptly with a custom quote — ideally order at least 48 hours ahead.",
            "catPage.step3.title": "Pickup or delivery",
            "catPage.step3.desc": "Pick up at Sankt Peders Stræde 35 or have your order delivered across Copenhagen.",

            "catPage.formEyebrow": "No-Obligation Quote",
            "catPage.formTitle": "Send a Catering Inquiry",
            "catPage.formSubtitle": "Have questions? Feel free to call +45 23 43 46 64 or email gudrun66@gmail.com.",
            "catPage.formSuccess": "Thank you for your inquiry! We will get back to you shortly with a quote.",
            "catPage.form.name": "Name / Company *",
            "catPage.form.email": "Email *",
            "catPage.form.phone": "Phone *",
            "catPage.form.date": "Event Date *",
            "catPage.form.guests": "Number of Guests *",
            "catPage.form.package": "Preferred Package",
            "catPage.form.customOpt": "Custom Menu",
            "catPage.form.notes": "Notes, allergies, or delivery address",
            "catPage.form.submit": "Send Inquiry",

            "location.eyebrow": "Visit Us",
            "location.title": "Location & Opening Hours",
            "location.addressTitle": "Address",
            "location.hoursTitle": "Opening Hours",
            "location.monThu": "Monday – Thursday",
            "location.friSat": "Friday – Saturday",
            "location.sun": "Sunday",
            "location.contactTitle": "Contact",
            "location.bookTable": "Book a Table",
            "location.cateringLink": "Catering",

            "footer.tagline": "The Icelandic Café · Sankt Peders Stræde 35, Copenhagen K",
            "footer.followUs": "Follow us"
        },

        is: {
            "utility.address": "Sankt Peders Stræde 35, 1453 Kaupmannahöfn K",
            "utility.hours": "Opið alla daga frá kl. 09:00",
            "brand.subtitle": "Íslenska kaffihúsið",

            "nav.home": "Heim",
            "nav.about": "Um Okkur",
            "nav.menu": "Matseðill",
            "nav.catering": "Veisluþjónusta",
            "nav.location": "Staðsetning",

            "hero.eyebrow": "Latínuhverfið · Kaupmannahöfn",
            "hero.title": "Ekta íslensk hlýja í hjarta Kaupmannahafnar",
            "hero.lead": "Njóttu dögurðar allan daginn, nýsteiktra íslenskra kleina, skyrköku og ljúffengra vegan rétta – lagað frá grunni af ástúð.",
            "hero.ctaMenu": "Skoða Matseðil",
            "hero.ctaVisit": "Opnunartímar & Heimilisfang",

            "about.eyebrow": "Sagan Okkar",
            "about.title": "Komdu fyrir bragðið, dveldu fyrir hlýjuna",
            "about.p1": "Við Sankt Peders Stræde færir Gudrun Goodies brot af Íslandi til Kaupmannahafnar. Við erum notalegt fjölskyldurekið kaffihús þar sem gamlar íslenskar uppskriftir mæta danskri kaffihúsamenningu.",
            "about.p2": "Hvort sem þú lítur inn í rólegan sunnudagsdögurð, rjúkandi heita kjötsúpu eða nýbakaða kleinu með kaffinu, þá ert þú alltaf hjartanlega velkomin(n).",

            "food.eyebrow": "Eldhúsið Okkar",
            "food.title": "Nýlagað daglega – einnig vegan & glútenlaust",
            "food.p1": "Frá íslensku rúgbrauði og rjómakenndri skyrköku yfir í vinsælu vegan graskerssúpuna okkar og glútenlausar samlokur – hér finna allir eitthvað við sitt hæfi.",
            "food.cta": "Sjá Allan Matseðilinn",

            "menu.eyebrow": "Beint úr eldhúsinu",
            "menu.title": "Matseðillinn Okkar",
            "menu.subtitle": "Borið fram allan daginn á kaffihúsinu eða til að taka með.",
            "menu.zoomHint": "Smelltu á matseðil til að stækka og fletta",
            "menu.frontCaption": "Forsíða",
            "menu.backCaption": "Baksíða",
            "menu.drinkCaption": "Drykkir",
            "menu.a5FrontCaption": "Forsíða",
            "menu.a5BackCaption": "Baksíða",
            "menu.a5DrinkCaption": "Drykkir",

            "book.eyebrow": "Sankt Peders Stræde 35",
            "book.title": "Bóka Borð hjá Gudrun Goodies",
            "book.subtitle": "Taktu frá notalegt borð fyrir dögurð, hádegisverð eða kaffi. Opið mán–fim 09–18, fös–lau 09–19 og sun 09–16.",
            "book.name": "Nafn *",
            "book.phone": "Símanúmer *",
            "book.email": "Netfang *",
            "book.guests": "Fjöldi gesta *",
            "book.date": "Dagsetning *",
            "book.time": "Tímasetning *",
            "book.notes": "Séróskir eða ofnæmi (valfrjálst)",
            "book.submit": "Staðfesta Borðabókun",
            "book.success": "Takk fyrir bókunina! Við hlökkum til að taka á móti þér í Sankt Peders Stræde 35.",

            "catering.eyebrow": "Veislur & Viðburðir",
            "catering.title": "Vantar þig veitingar fyrir næsta viðburð?",
            "catering.desc": "Við útbúum sérsniðin dögurðarhlaðborð, samlokubakka og íslensk kökuborð fyrir smærri samkomur, fundi og einkaveislur.",
            "catering.cta": "Skoða Veisluseðil",

            "catPage.eyebrow": "Veisluþjónusta · Kaupmannahöfn",
            "catPage.modalTitle": "Veisluþjónusta & Veislupakkar",
            "catPage.title": "Íslensk gestrisni fyrir veisluna eða fyrirtækjaviðburðinn",
            "catPage.lead": "Við bjóðum upp á nýlagað dögurðarhlaðborð, samlokubakka, heitar súpur og heimabakaðar íslenskar kökur fyrir fundi, móttökur og einkaveislur – alltaf með vegan og glútenlausum valkostum.",
            "catPage.ctaInquiry": "Senda Fyrirspurn",
            "catPage.packagesEyebrow": "Úrval & Pakkar",
            "catPage.packagesTitle": "Veislupakkarnir Okkar",
            "catPage.packagesSubtitle": "Alla pakka má aðlaga að ofnæmi sem og vegan og glútenlausu mataræði.",
            "catPage.selectPkg": "Fyrirspurn um pakka",
            "catPage.closeModal": "Loka glugga",

            "catPage.pkg1.min": "Lágmark 10 manns",
            "catPage.pkg1.title": "Íslenskt Dögurðarhlaðborð",
            "catPage.pkg1.price": "179 kr. / mann",
            "catPage.pkg1.desc": "Fullkomið fyrir morgunfundi, afmæli og helgardögurð.",
            "catPage.pkg1.item1": "Hrærð egg, stökkt beikon & nýbakaðar súrdeigsbollur",
            "catPage.pkg1.item2": "Íslenskt rúgbrauð með heimalöguðu rækjusalati",
            "catPage.pkg1.item3": "Úrval af ostum, smjöri & ferskum ávöxtum",
            "catPage.pkg1.item4": "Skyrkaka & íslenskar pönnukökur með rabarbarasultu",

            "catPage.pkg2.min": "Lágmark 8 manns",
            "catPage.pkg2.title": "Hádegisverður & Samlokubakkar",
            "catPage.pkg2.price": "129 kr. / mann",
            "catPage.pkg2.desc": "Tilvalið fyrir hádegisfundi og vinnustofur.",
            "catPage.pkg2.item1": "Blandaðar samlokur (rækjusalat, lax, kjúklingur/pestó, serrano)",
            "catPage.pkg2.item2": "Vegan & glútenlausar samlokur eftir óskum",
            "catPage.pkg2.item3": "Möguleiki á að bæta við íslenskri kjötsúpu eða graskerssúpu",
            "catPage.pkg2.item4": "Fallega framreitt á bökkum tilbúið til framreiðslu",

            "catPage.pkg3.min": "Lágmark 10 manns",
            "catPage.pkg3.title": "Íslenskt Kökuborð & Kaffi",
            "catPage.pkg3.price": "95 kr. / mann",
            "catPage.pkg3.desc": "Fyrir síðdegismóttökur, veislur og kaffihlé.",
            "catPage.pkg3.item1": "Nýsteiktar íslenskar kleinur með kardimommukeim",
            "catPage.pkg3.item2": "Silkimjúk skyrkaka & vegan rabarbarakaka (crumble)",
            "catPage.pkg3.item3": "Blandaðar heimabakaðar smákökur",
            "catPage.pkg3.item4": "Möguleiki á hitakönnum með nýlöguðu kaffi & tei",

            "catPage.step1.title": "Sendu okkur óskirnar",
            "catPage.step1.desc": "Fylltu út formið hér að neðan með dagsetningu, fjölda gesta og séróskum.",
            "catPage.step2.title": "Við staðfestum matseðilinn",
            "catPage.step2.desc": "Við svörum fljótt með óskuldbindandi tilboði – pantið helst með 48 klst. fyrirvara.",
            "catPage.step3.title": "Sótt eða sent heim",
            "catPage.step3.desc": "Sæktu veitingarnar í Sankt Peders Stræde 35 eða fáðu sent um alla Kaupmannahöfn.",

            "catPage.formEyebrow": "Óskuldbindandi Tilboð",
            "catPage.formTitle": "Sendu veislufyrirspurn",
            "catPage.formSubtitle": "Ertu með spurningar? Hringdu í +45 23 43 46 64 eða sendu póst á gudrun66@gmail.com.",
            "catPage.formSuccess": "Takk fyrir fyrirspurnina! Við höfum samband sem fyrst með tilboð.",
            "catPage.form.name": "Nafn / Fyrirtæki *",
            "catPage.form.email": "Netfang *",
            "catPage.form.phone": "Símanúmer *",
            "catPage.form.date": "Dagsetning viðburðar *",
            "catPage.form.guests": "Fjöldi gesta *",
            "catPage.form.package": "Valinn pakki",
            "catPage.form.customOpt": "Sérsniðin lausn",
            "catPage.form.notes": "Athugasemdir, ofnæmi eða heimilisfang fyrir afhendingu",
            "catPage.form.submit": "Senda Fyrirspurn",

            "location.eyebrow": "Heimsæktu Okkur",
            "location.title": "Staðsetning & Opnunartímar",
            "location.addressTitle": "Heimilisfang",
            "location.hoursTitle": "Opnunartímar",
            "location.monThu": "Mánudagur – Fimmtudagur",
            "location.friSat": "Föstudagur – Laugardagur",
            "location.sun": "Sunnudagur",
            "location.contactTitle": "Hafa Samband",
            "location.bookTable": "Bóka Borð",
            "location.cateringLink": "Veisluþjónusta",

            "footer.tagline": "Íslenska kaffihúsið · Sankt Peders Stræde 35, Kaupmannahöfn K",
            "footer.followUs": "Fylgdu okkur"
        },

        zh: {
            "utility.address": "Sankt Peders Stræde 35, 1453 哥本哈根 K",
            "utility.hours": "每日 09:00 起营业",
            "brand.subtitle": "冰岛风味咖啡馆",

            "nav.home": "首页",
            "nav.about": "关于我们",
            "nav.menu": "菜单",
            "nav.catering": "外烩服务",
            "nav.location": "地址与联系",

            "hero.eyebrow": "哥本哈根 · 拉丁区",
            "hero.title": "在哥本哈根市中心，感受纯正冰岛温暖",
            "hero.lead": "品尝我们的全天候早午餐、传统冰岛扭结甜甜圈（Kleina）、Skyr 酸奶蛋糕以及丰富的纯素美食——每一道皆由手工用心制作。",
            "hero.ctaMenu": "浏览菜单",
            "hero.ctaVisit": "营业时间与地址",

            "about.eyebrow": "品牌故事",
            "about.title": "因美味而来，因温暖而留",
            "about.p1": "坐落于 Sankt Peders Stræde，Gudrun Goodies 将地道冰岛风情带入哥本哈根。我们是一家温馨的家庭式咖啡馆，将传统冰岛家常食谱与现代丹麦咖啡文化融为一体。",
            "about.p2": "无论您是来享用悠闲的周日早午餐、一碗热气腾腾的冰岛羊肉汤，还是下午茶时分的一块现炸 Kleina，我们都随时欢迎您的到来。",

            "food.eyebrow": "我们的厨房",
            "food.title": "每日新鲜现做——提供纯素与无麸质选择",
            "food.p1": "从传统冰岛黑麦面包、丝滑 Skyr 蛋糕，到备受欢迎的纯素南瓜汤和无麸质三明治，我们希望同桌的每一位客人都能尽情享用美食。",
            "food.cta": "查看完整菜单",

            "menu.eyebrow": "厨房每日现制",
            "menu.title": "精选菜单",
            "menu.subtitle": "全天供应，欢迎堂食或外带。",
            "menu.zoomHint": "点击任意菜单页面可放大并使用箭头翻页",
            "menu.frontCaption": "正面",
            "menu.backCaption": "背面",
            "menu.drinkCaption": "饮品菜单",
            "menu.a5FrontCaption": "正面",
            "menu.a5BackCaption": "背面",
            "menu.a5DrinkCaption": "饮品菜单",

            "book.eyebrow": "Sankt Peders Stræde 35",
            "book.title": "预订 Gudrun Goodies 座位",
            "book.subtitle": "预订早午餐、午餐或下午茶座位。营业时间：周一至周四 09–18，周五至周六 09–19，周日 09–16。",
            "book.name": "您的姓名 *",
            "book.phone": "联系电话 *",
            "book.email": "电子邮箱 *",
            "book.guests": "用餐人数 *",
            "book.date": "日期 *",
            "book.time": "时间 *",
            "book.notes": "特殊需求或过敏原（选填）",
            "book.submit": "确认预订座位",
            "book.success": "感谢您的预订！我们期待在 Sankt Peders Stræde 35 迎接您的到来。",

            "catering.eyebrow": "私人聚会与企业活动",
            "catering.title": "正在筹备下一场聚会或公司活动？",
            "catering.desc": "我们为您量身定制早午餐自助餐、三明治拼盘以及冰岛传统甜点台，适合小型派对、商务会议与各类庆典。",
            "catering.cta": "查看外烩菜单",

            "catPage.eyebrow": "外烩服务 · 哥本哈根",
            "catPage.modalTitle": "外烩与派对套餐",
            "catPage.title": "为您的聚会或企业活动带来纯正冰岛款待",
            "catPage.lead": "我们为商务会议、招待会和私人派对提供现制早午餐自助、三明治拼盘、热汤与手工冰岛甜点——始终提供纯素与无麸质选择。",
            "catPage.ctaInquiry": "提交预订咨询",
            "catPage.packagesEyebrow": "精选套餐",
            "catPage.packagesTitle": "我们的外烩套餐",
            "catPage.packagesSubtitle": "所有套餐均可根据过敏原、纯素及无麸质饮食需求灵活调整。",
            "catPage.selectPkg": "咨询此套餐",
            "catPage.closeModal": "关闭窗口",

            "catPage.pkg1.min": "10 位起订",
            "catPage.pkg1.title": "冰岛风味早午餐自助",
            "catPage.pkg1.price": "179 丹麦克朗 / 位",
            "catPage.pkg1.desc": "适合早餐会议、生日派对与周末早午餐聚会。",
            "catPage.pkg1.item1": "滑嫩炒蛋、香脆培根与现烤酸面包卷",
            "catPage.pkg1.item2": "冰岛黑麦面包配自制鲜虾沙拉",
            "catPage.pkg1.item3": "精选奶酪、黄油与时令新鲜水果",
            "catPage.pkg1.item4": "Skyr 酸奶蛋糕与配大黄果酱的冰岛薄煎饼",

            "catPage.pkg2.min": "8 位起订",
            "catPage.pkg2.title": "商务午餐与三明治拼盘",
            "catPage.pkg2.price": "129 丹麦克朗 / 位",
            "catPage.pkg2.desc": "适合公司工作餐、研讨会与午间会议。",
            "catPage.pkg2.item1": "精选三明治拼盘（鲜虾沙拉、烟熏三文鱼、青酱鸡肉、塞拉诺火腿）",
            "catPage.pkg2.item2": "可根据需求提供纯素与无麸质三明治",
            "catPage.pkg2.item3": "可选加配传统冰岛羊肉汤或纯素南瓜汤",
            "catPage.pkg2.item4": "精美摆盘，送达即可享用",

            "catPage.pkg3.min": "10 位起订",
            "catPage.pkg3.title": "冰岛甜点与下午茶台",
            "catPage.pkg3.price": "95 丹麦克朗 / 位",
            "catPage.pkg3.desc": "适合午后茶歇、庆典与招待会。",
            "catPage.pkg3.item1": "现炸小豆蔻风味冰岛扭结甜甜圈 (Kleina)",
            "catPage.pkg3.item2": "丝滑 Skyr 酸奶蛋糕与纯素大黄燕麦酥",
            "catPage.pkg3.item3": "多款手工烘焙曲奇",
            "catPage.pkg3.item4": "可选加配保温壶装现煮咖啡与茶饮",

            "catPage.step1.title": "提交活动需求",
            "catPage.step1.desc": "填写下方表单，告知活动日期、用餐人数及饮食偏好。",
            "catPage.step2.title": "确认专属菜单",
            "catPage.step2.desc": "我们将尽快回复免费报价——建议至少提前 48 小时预订。",
            "catPage.step3.title": "到店自取或配送",
            "catPage.step3.desc": "可于 Sankt Peders Stræde 35 自取，或配送至哥本哈根市区地址。",

            "catPage.formEyebrow": "免费获取报价",
            "catPage.formTitle": "发送外烩咨询",
            "catPage.formSubtitle": "如有疑问，欢迎致电 +45 23 43 46 64 或发送邮件至 gudrun66@gmail.com。",
            "catPage.formSuccess": "感谢您的咨询！我们将尽快与您联系并提供详细报价。",
            "catPage.form.name": "姓名 / 公司名称 *",
            "catPage.form.email": "电子邮箱 *",
            "catPage.form.phone": "联系电话 *",
            "catPage.form.date": "活动日期 *",
            "catPage.form.guests": "预计人数 *",
            "catPage.form.package": "意向套餐",
            "catPage.form.customOpt": "定制菜单方案",
            "catPage.form.notes": "备注、过敏原或配送地址",
            "catPage.form.submit": "提交咨询",

            "location.eyebrow": "欢迎光临",
            "location.title": "门店地址与营业时间",
            "location.addressTitle": "地址",
            "location.hoursTitle": "营业时间",
            "location.monThu": "周一 – 周四",
            "location.friSat": "周五 – 周六",
            "location.sun": "周日",
            "location.contactTitle": "联系方式",
            "location.bookTable": "预订座位",
            "location.cateringLink": "外烩服务",

            "footer.tagline": "冰岛风味咖啡馆 · Sankt Peders Stræde 35, 哥本哈根 K",
            "footer.followUs": "关注我们"
        }
    };

    // sprogskifter + gemmer sproget så folk ikke skal klikke 100 gange
    const langBtns = document.querySelectorAll(".lang-knap");
    const textItems = document.querySelectorAll("[data-i18n]");
    let langNow = "da";

    function changeLang(lang) {
        langNow = texts[lang] ? lang : "da";
        const dict = texts[langNow];

        textItems.forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        document.documentElement.lang = langNow;

        langBtns.forEach((btn) => {
            const active = btn.getAttribute("data-lang") === langNow;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        if (imgPopup && imgPopup.classList.contains("open")) {
            showMenuPic(picIndex);
        }

        try {
            localStorage.setItem("gudruns_lang", langNow);
        } catch (e) {
            // hvis safari i inkognito siger nej tak til localStorage
        }
    }

    langBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            changeLang(btn.getAttribute("data-lang"));
        });
    });

    // popup til de 3 menukort (så mormor også kan læse priserne)
    const menus = [
        { src: "frontmenu.jpg", key: "menu.frontCaption" },
        { src: "backofmenu.jpg", key: "menu.backCaption" },
        { src: "drinkmenu.jpg", key: "menu.drinkCaption" }
    ];

    const imgPopup = document.getElementById("imgPopup");
    const popupImg = document.getElementById("popupImg");
    const popupText = document.getElementById("popupText");
    const popupCount = document.getElementById("popupCount");
    const closeImgBtn = document.getElementById("closeImgPopup");
    const prevImgBtn = document.getElementById("prevImgBtn");
    const nextImgBtn = document.getElementById("nextImgBtn");
    const menuCards = document.querySelectorAll(".menu-click");

    let picIndex = 0;

    function showMenuPic(index) {
        const item = menus[index];
        if (!item || !popupImg) return;

        const dict = texts[langNow] || texts.da;
        const label = dict[item.key] || "";

        popupImg.src = item.src;
        popupImg.alt = label;
        if (popupText) popupText.textContent = label;
        if (popupCount) popupCount.textContent = `${index + 1} / ${menus.length}`;
    }

    function openPopup(index) {
        if (!imgPopup) return;
        picIndex = index;
        showMenuPic(picIndex);
        imgPopup.classList.add("open");
        imgPopup.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closePopup() {
        if (!imgPopup) return;
        imgPopup.classList.remove("open");
        imgPopup.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function nextPic() {
        picIndex = (picIndex + 1) % menus.length;
        showMenuPic(picIndex);
    }

    function prevPic() {
        picIndex = (picIndex - 1 + menus.length) % menus.length;
        showMenuPic(picIndex);
    }

    menuCards.forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-menu-index"), 10) || 0;
            openPopup(idx);
        });
    });

    if (nextImgBtn) nextImgBtn.addEventListener("click", nextPic);
    if (prevImgBtn) prevImgBtn.addEventListener("click", prevPic);
    if (closeImgBtn) closeImgBtn.addEventListener("click", closePopup);

    if (imgPopup) {
        imgPopup.addEventListener("click", (event) => {
            if (event.target === imgPopup) {
                closePopup();
            }
        });
    }

    // tastaturgenveje fordi vi er rigtige udviklere
    document.addEventListener("keydown", (event) => {
        if (!imgPopup || !imgPopup.classList.contains("open")) return;
        if (event.key === "Escape") closePopup();
        if (event.key === "ArrowRight") nextPic();
        if (event.key === "ArrowLeft") prevPic();
    });

    // start på dansk eller det sprog brugeren valgte sidst
    let startLang = "da";
    try {
        const saved = localStorage.getItem("gudruns_lang");
        if (saved && texts[saved]) {
            startLang = saved;
        }
    } catch (e) {
        startLang = "da";
    }
    changeLang(startLang);

    // smooth scroll når man klikker rundt på siden
    const topNav = document.getElementById("topNav");
    const pageLinks = document.querySelectorAll('a[href^="#"]');

    pageLinks.forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const section = document.querySelector(targetId);
            if (!section) return;

            event.preventDefault();

            const navH = topNav ? topNav.offsetHeight : 0;
            const topPos = section.getBoundingClientRect().top + window.scrollY - navH + 2;

            window.scrollTo({
                top: topPos,
                behavior: "smooth"
            });
        });
    });

    // holder styr på hvor man er på siden (scrollspy uden at bruge bootstrap's drilske version)
    const allSections = document.querySelectorAll("main section[id]");
    const menuLinks = document.querySelectorAll(
        '.my-navbar .nav-link[href^="#"], .bottom-nav .bottom-btn[href^="#"]'
    );

    function checkScroll() {
        const scrollY = window.scrollY;
        const navH = topNav ? topNav.offsetHeight : 80;

        if (topNav) {
            topNav.classList.toggle("scrolled", scrollY > 40);
        }

        if (menuLinks.length === 0) return;

        let activeId = "home";
        allSections.forEach((sec) => {
            const top = sec.offsetTop - navH - 60;
            const bottom = top + sec.offsetHeight;
            if (scrollY >= top && scrollY < bottom) {
                activeId = sec.getAttribute("id");
            }
        });

        menuLinks.forEach((link) => {
            const id = link.getAttribute("href").replace("#", "");
            link.classList.toggle("active", id === activeId);
        });
    }

    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();

    // 12 google anmeldelser der roterer i siderne på desktop (6 ad gangen, ingen dubletter!)
    const reviews = [
        {
            author: "Sofie M.",
            time: "2 uger siden · Google",
            text: "“Bedste skyrkage jeg har smagt i København! Super hyggelig stemning og sød betjening.”"
        },
        {
            author: "Lukas H.",
            time: "1 måned siden · Google",
            text: "“Den islandske lammesuppe er fuldstændig fantastisk på en kold dag. Vi kommer helt sikkert igen!”"
        },
        {
            author: "Emma K.",
            time: "3 uger siden · Google",
            text: "“Best all-day brunch in the Latin Quarter. The freshly made kleina with coffee is a must-try.”"
        },
        {
            author: "Sigurður J.",
            time: "5 dage siden · Google",
            text: "“Alveg eins og heima á Íslandi! Æðislegar kleinur og hlýlegt andrúmsloft.”"
        },
        {
            author: "Maja & Kasper",
            time: "2 måneder siden · Google",
            text: "“Dejligt at finde en café med så gode veganske muligheder. Græskarsuppen får 10/10.”"
        },
        {
            author: "Oliver R.",
            time: "3 uger siden · Google",
            text: "“Hidden gem on Sankt Peders Stræde. Cozy vibes, friendly owner, and incredible shrimp salad rye bread.”"
        },
        {
            author: "Freja N.",
            time: "1 uge siden · Google",
            text: "“Vores faste søndagssted! Islandsk platte og en varm latte – bedre bliver det ikke.”"
        },
        {
            author: "Hannah W.",
            time: "1 måned siden · Google",
            text: "“Stopped in for a quick pastry and stayed for two hours. The Icelandic pancake with rhubarb jam is unreal.”"
        },
        {
            author: "Mikkel B.",
            time: "4 dage siden · Google",
            text: "“Rigtig autentisk islandsk hygge midt i byen. Fantastisk service og friske råvarer.”"
        },
        {
            author: "Chloe T.",
            time: "2 uger siden · Google",
            text: "“So welcoming and warm! Loved the gluten-free sandwich options and the homemade oat cookies.”"
        },
        {
            author: "Katrine S.",
            time: "6 dage siden · Google",
            text: "“Friskbagte klejner og den bedste kaffe i Latinerkvarteret. Kan varmt anbefales!”"
        },
        {
            author: "Jónas P.",
            time: "3 uger siden · Google",
            text: "“Frábær þjónusta og yndislegur matur. Besta íslenska kaffihúsið í Kaupmannahöfn!”"
        }
    ];

    const reviewBoxes = [
        { el: document.getElementById("revLeft1"), delay: 300 },
        { el: document.getElementById("revRight2"), delay: 1400 },
        { el: document.getElementById("revLeft3"), delay: 2500 },
        { el: document.getElementById("revRight1"), delay: 3600 },
        { el: document.getElementById("revLeft2"), delay: 4700 },
        { el: document.getElementById("revRight3"), delay: 5800 }
    ];

    const usedNames = new Set();
    let reviewList = [];

    function pickReview() {
        if (reviewList.length === 0) {
            reviewList = [...reviews].sort(() => Math.random() - 0.5);
        }

        const idx = reviewList.findIndex((r) => !usedNames.has(r.author));
        if (idx !== -1) {
            return reviewList.splice(idx, 1)[0];
        }
        return reviewList.pop();
    }

    function putReviewInBox(box, rev) {
        if (!box || !rev) return;
        box.querySelector(".rev-name").textContent = rev.author;
        box.querySelector(".rev-date").textContent = rev.time;
        box.querySelector(".rev-txt").textContent = rev.text;
    }

    function loopReview(box, startDelay) {
        if (!box) return;

        const showTime = 5600;
        const hideTime = 1600;
        let currentName = null;

        function next() {
            const rev = pickReview();
            if (currentName) {
                usedNames.delete(currentName);
            }
            currentName = rev.author;
            usedNames.add(currentName);

            putReviewInBox(box, rev);
            box.classList.add("show");

            setTimeout(() => {
                box.classList.remove("show");
                setTimeout(next, hideTime);
            }, showTime);
        }

        setTimeout(next, startDelay);
    }

    reviewBoxes.forEach(({ el, delay }) => loopReview(el, delay));

    // bestil bord popup formular
    const bookForm = document.getElementById("bookForm");
    const bookAlert = document.getElementById("bookAlert");

    if (bookForm && bookAlert) {
        bookForm.addEventListener("submit", (event) => {
            event.preventDefault();
            bookAlert.classList.remove("d-none");
            bookForm.reset();
        });
    }

    // catering popup: vælger automatisk pakke når man trykker på knappen (magi!)
    const catBody = document.getElementById("catBody");
    const catFormSec = document.getElementById("catFormSec");
    const pkgSelect = document.getElementById("pkgSelect");
    const goToFormBtns = document.querySelectorAll(".go-to-form");
    const pickPkgBtns = document.querySelectorAll(".pick-pkg-btn");
    const catForm = document.getElementById("catForm");
    const catAlert = document.getElementById("catAlert");

    function scrollToForm() {
        if (!catBody || !catFormSec) return;
        catBody.scrollTo({
            top: catFormSec.offsetTop - 16,
            behavior: "smooth"
        });
    }

    goToFormBtns.forEach((btn) => {
        btn.addEventListener("click", scrollToForm);
    });

    pickPkgBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const pkg = btn.getAttribute("data-pkg");
            if (pkgSelect && pkg) {
                pkgSelect.value = pkg;
            }
            scrollToForm();
        });
    });

    if (catForm && catAlert) {
        catForm.addEventListener("submit", (event) => {
            event.preventDefault();
            catAlert.classList.remove("d-none");
            catForm.reset();
            scrollToForm();
        });
    }

    // sætter årstallet automatisk så vi ikke skal rette det hver januar
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});