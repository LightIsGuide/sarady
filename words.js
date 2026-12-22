// Slovník hry. Slová sú oddelené čiarkami; hra si z nich skladá zásobu podľa bodov:
//   3 body: L3 (jedno ľahké slovo)
//   4 body: L4 a L4_OPIS (stredne ťažké, najviac dve slová) + kombinácie PRÍDAVNÉ MENO + POSTAVA
//   5 bodov: L5 a L5_ABS (ťažké, najviac štyri slová) + kombinácie POSTAVA + SITUÁCIA
// L4_OPIS sa používa len pri opise, L5_ABS pri opise a kreslení (na pantomímu sú príliš abstraktné).
const list = s => [...new Set(s.split(",").map(w => w.trim()).filter(Boolean))];

const L3 = list(`
pes, mačka, kôň, krava, prasa, ovca, koza, sliepka, kohút, kačka, hus, zajac, myš, had, žaba, ryba, vták, lev, tiger, slon,
žirafa, opica, medveď, vlk, líška, jeleň, veverička, jež, krokodíl, korytnačka, delfín, žralok, veľryba, tučniak, papagáj, sova, orol, holub, vrabec, lastovička,
bocian, labuť, páv, včela, osa, mucha, komár, motýľ, pavúk, mravec, slimák, červík, chrobák, lienka, kobylka, rak, krab, medúza, chobotnica, tuleň,
zebra, ťava, klokan, koala, panda, nosorožec, hroch, gorila, netopier, krt, bobor, somár, býk, teľa, jahňa, kura, šteňa, mačiatko, baran, moriak,
pštros, jašterica, húsenica, kapor, dinosaurus,
chlieb, rožok, maslo, syr, mlieko, vajce, šunka, saláma, párok, klobása, polievka, rezeň, zemiaky, ryža, cestoviny, špagety, pizza, hamburger, hranolky, kečup,
horčica, soľ, cukor, med, džem, koláč, torta, zmrzlina, čokoláda, cukrík, lízanka, žuvačka, keks, palacinka, buchta, šiška, jogurt, puding, jablko, hruška,
slivka, čerešňa, jahoda, malina, čučoriedka, hrozno, banán, pomaranč, citrón, melón, ananás, broskyňa, marhuľa, orech, mrkva, paradajka, uhorka, paprika, cibuľa, cesnak,
kapusta, šalát, hrach, fazuľa, kukurica, tekvica, huba, hríb, čaj, káva, kakao, džús, voda, limonáda, pivo, víno, halušky, guláš, knedľa, omáčka,
sendvič, pukance, čipsy, perník, smotana, tvaroh, slanina,
stôl, stolička, posteľ, skriňa, polica, gauč, kreslo, lampa, koberec, záclona, okno, dvere, kľúč, zámok, zrkadlo, obraz, hodiny, budík, váza, kvetináč,
vankúš, perina, deka, uterák, mydlo, šampón, hrebeň, kefa, vaňa, sprcha, umývadlo, záchod, kôš, metla, vedro, handra, vysávač, žehlička, práčka, chladnička,
sporák, rúra, hrniec, panvica, pokrievka, tanier, miska, pohár, šálka, hrnček, lyžica, vidlička, nôž, fľaša, kanvica, obrus, servítka, sviečka, zápalky, zapaľovač,
žiarovka, vypínač, zásuvka, kábel, telefón, mobil, televízor, rádio, počítač, klávesnica, tlačiareň, fotoaparát, slúchadlá, reproduktor, ovládač, batéria, nabíjačka, kniha, zošit, pero,
ceruzka, guma, pravítko, nožnice, lepidlo, papier, obálka, známka, pohľadnica, noviny, časopis, kalendár, mapa, glóbus, taška, batoh, kufor, peňaženka, dáždnik, okuliare,
hodinky, prsteň, náhrdelník, náramok, náušnice, kladivo, klinec, píla, vŕtačka, skrutkovač, kliešte, rebrík, lopata, hrable, motyka, krhla, hadica, kosačka, sekera, lano,
reťaz, drôt, vrece, krabica, sud, lavička, hojdačka, šmykľavka, pieskovisko, bábika, lopta, švihadlo, kocky, puzzle, šarkan, kolobežka, bicykel, trojkolka, sánky, lyže,
korčule, balón, bublina, plyšák, vláčik, robot, hrkálka, cumlík,
tričko, košeľa, sveter, mikina, bunda, kabát, nohavice, rifle, šortky, sukňa, šaty, oblek, kravata, motýlik, opasok, ponožky, pančuchy, topánky, čižmy, tenisky,
sandále, papuče, šľapky, čiapka, klobúk, šiltovka, šál, rukavice, pyžamo, plavky, župan, zástera, vesta, gombík, zips, vrecko, golier, rukáv, kapucňa,
hlava, vlasy, čelo, oko, ucho, nos, ústa, zub, jazyk, brada, fúzy, krk, rameno, ruka, lakeť, dlaň, prst, necht, brucho, chrbát,
noha, koleno, päta, srdce, kosť, sval, koža, slza, úsmev,
slnko, mesiac, hviezda, obloha, oblak, dážď, sneh, ľad, vietor, búrka, blesk, hrom, dúha, hmla, mráz, strom, list, konár, koreň, kvet,
tráva, krík, les, lúka, pole, hora, kopec, skala, kameň, piesok, blato, rieka, potok, jazero, more, vlna, ostrov, pláž, jaskyňa, vodopád,
púšť, sopka, oheň, dym, popol, ruža, tulipán, slnečnica, púpava, ihličie, žaluď, gaštan, borovica, breza, dub, lipa, palma, kaktus, mach, hniezdo,
pavučina, mravenisko, úľ, nora,
dom, byt, izba, kuchyňa, kúpeľňa, pivnica, povala, strecha, komín, schody, výťah, balkón, garáž, plot, brána, dvor, záhrada, ulica, cesta, chodník,
most, tunel, námestie, park, ihrisko, škola, škôlka, trieda, obchod, trh, pekáreň, lekáreň, nemocnica, kostol, hrad, veža, kino, divadlo, múzeum, knižnica,
pošta, banka, hotel, reštaurácia, kaviareň, krčma, stanica, letisko, prístav, zastávka, parkovisko, pumpa, továreň, farma, stodola, mlyn, studňa, fontána, socha, cintorín,
stan, chata, bazén, štadión, telocvičňa, cirkus, zoo,
auto, autobus, vlak, električka, metro, lietadlo, vrtuľník, loď, čln, ponorka, raketa, motorka, traktor, bager, kamión, sanitka, taxík, koč, voz, kočík,
koleso, volant, brzda, motor, sedadlo, semafor, koľajnice, lístok, benzín, padák, plachetnica, kanoe, veslo, kotva,
mama, otec, babka, dedko, brat, sestra, dieťa, bábätko, chlapec, dievča, kamarát, sused, učiteľ, lekár, zubár, sestrička, hasič, policajt, kuchár, čašník,
pekár, mäsiar, predavač, šofér, pilot, rušňovodič, poštár, murár, maliar, stolár, záhradník, farmár, rybár, poľovník, vojak, kráľ, kráľovná, princ, princezná, rytier,
pirát, čarodejnica, duch, drak, víla, trpaslík, obor, klaun, kúzelník, spevák, herec, tanečnica, futbalista, plavec, lyžiar, boxer, zlodej, kovboj, indián, námorník,
kozmonaut, upír, anjel, čert, Mikuláš, snehuliak, strašiak, múmia,
spánok, beh, skok, chôdza, plávanie, tanec, spev, smiech, plač, jedenie, pitie, varenie, pečenie, umývanie, česanie, obliekanie, čítanie, písanie, kreslenie, maľovanie,
počítanie, upratovanie, zametanie, žehlenie, pranie, nakupovanie, šoférovanie, bicyklovanie, lyžovanie, korčuľovanie, sánkovanie, kopanie, hádzanie, chytanie, lezenie, tlieskanie, mávanie, zívanie, kýchanie, kašeľ,
chrápanie, žmurkanie, šepkanie, krik, pískanie, bozk, objatie, telefonovanie, fotenie, rybačka, kúpanie, sprchovanie, holenie, strihanie, šitie, pletenie, vŕtanie, pílenie, kosenie, polievanie,
sadenie, hojdanie, skákanie, cvičenie, bubnovanie, klopanie, zvonenie, fúkanie, hryzenie, lízanie, žuvanie, čuchanie, počúvanie, schovávanie, naháňačka, šteklenie, bitka, potápanie, veslovanie,
futbal, hokej, tenis, basketbal, volejbal, golf, box, šach, karty, kocka, gól, bránka, sieť, puk, hokejka, píšťalka, medaila, gitara, klavír, husle,
bubon, flauta, trúbka, harmonika, mikrofón, pesnička, koncert,
narodeniny, Vianoce, darček, stromček, ohňostroj, svadba, prázdniny, výlet, piknik, oslava, zima, leto, jar, jeseň, ráno, noc, tieň, svetlo, tma, peniaze,
minca, správa, rozprávka, film, hra, meno, číslo, farba, kruh, štvorec, trojuholník, šípka, kríž, vlajka, koruna, meč, štít, luk, šíp, poklad,
truhlica, zvon, maska, parochňa, bábka, kostým, dres
`);

const L4 = list(`
ďalekohľad, mikroskop, teplomer, kompas, váha, kalkulačka, sponka, zošívačka, dierkovač, zvýrazňovač, peračník, tabuľa, krieda, špongia, lavica, vysvedčenie, písomka, ťahák, diplom, bankomat,
pokladňa, košík, nákupný vozík, eskalátor, výklad, figurína, vešiak, žehliaca doska, sušiak, štipec, drez, kohútik, bojler, radiátor, krb, anténa, satelit, zvonček, kukátko, rohožka,
poštová schránka, kľučka, roleta, žalúzie, tapeta, dlažba, parkety, luster, predlžovačka, hasiaci prístroj, lekárnička, náplasť, obväz, sadra, barla, invalidný vozík, injekcia, tabletka, sirup, röntgen,
zubný strojček, plomba, šošovky, nosidlá, čakáreň, očkovanie, nádcha, horúčka, vyrážka, modrina, pľuzgier, jazva, kŕč, štikútka, závrat, alergia,
praženica, bábovka, štrúdľa, lokša, langoš, pirohy, parené buchty, žemľovka, kapustnica, vyprážaný syr, zemiaková placka, ovsená kaša, volské oko, majonéza, chren, škorica, droždie, strúhanka, šľahačka, poleva,
marcipán, želé, cukrová vata, medovník, trdelník, oblátka, korbáčik, parenica, oštiepok, žinčica, bryndza, lekvár, hrianka,
chameleón, leňochod, mravčiar, pásavec, dikobraz, tchor, kuna, vydra, jazvec, rys, diviak, srnka, kamzík, svišť, sysel, potkan, škrečok, morča, andulka, kanárik,
ďateľ, kukučka, sýkorka, straka, vrana, havran, jastrab, sokol, sup, pelikán, volavka, čajka, tukan, kolibrík, mlok, salamandra, ropucha, užovka, vretenica, kobra,
pytón, leguán, aligátor, piraňa, sumec, úhor, morský koník, hviezdica, ustrica, kreveta, homár, mrož, kosatka, antilopa, hyena, šakal, gepard, leopard, jaguár, puma,
lama, bizón, los, sob, surikata, lemur, šimpanz, orangutan, škorpión, tarantula, stonožka, kliešť, blcha, voš, šváb, moľa, sršeň, čmeliak, svätojánska muška, modlivka,
cvrček, plameniak, vážka, pstruh, šťuka,
kominár, zvárač, pokrývač, inštalatér, elektrikár, automechanik, zámočník, kováč, hrnčiar, sklár, krajčír, obuvník, hodinár, zlatník, kaderníčka, holič, kozmetička, masér, barman, vrátnik,
strážnik, colník, sudca, advokát, sekretárka, riaditeľ, starosta, poslanec, prezident, tlmočník, novinár, moderátor, kameraman, režisér, dirigent, skladateľ, sochár, básnik, spisovateľ, knihovník,
archeológ, astronóm, zverolekár, chirurg, lekárnik, záchranár, plavčík, horský vodca, kaskadér, žonglér, akrobat, krotiteľ, povrazolezec, potápač, parašutista, horolezec, jaskyniar, džokej, rozhodca, tréner,
maskot, roztlieskavačka, žobrák, tulák, pustovník, mních, mníška, kňaz, biskup, pápež, šaman, veštica, gladiátor, samuraj, nindža, viking, faraón, cisár, šašo, kat,
pašerák, detektív, špión, väzeň, vreckár, mimozemšťan, vlkolak, kostlivec, morská panna, snehová kráľovná, vodník, škriatok, kyklop, kentaur, jednorožec, zombie,
vešanie bielizne, maľovanie steny, kosenie trávy, výmena žiarovky, balenie darčeka, venčenie psa, pečenie palaciniek, umývanie okien, umývanie riadu, čistenie zubov, viazanie šnúrok, krájanie cibule, lúpanie zemiakov, miesenie cesta, dojenie kravy, strihanie oviec, rúbanie dreva, zakladanie ohňa, stavanie stanu, nafukovanie balóna,
púšťanie šarkana, stavanie snehuliaka, guľovačka, opekačka, zbieranie húb, chytanie motýľov, kŕmenie holubov, tankovanie, parkovanie, predbiehanie, stopovanie, sťahovanie, tapetovanie, vysávanie, zatĺkanie klincov, zváranie, murovanie, lakovanie nechtov, líčenie, masáž,
meditácia, joga, drep, kľuk, zhyb, stojka, premet, kotrmelec, mostík, špagát, žonglovanie, balet, tango, valčík, polka, čardáš, karaoke, dirigovanie, potlesk, úklon,
salutovanie, pochod, plazenie, zakrádanie, krívanie, šmyk, pád, zrážka, podanie ruky, grganie, zimomriavky, triaška, schovávačka, slepá baba, stoličkový tanec, preťahovanie lanom, pretláčanie rukou, hod mincou, tichá pošta, horúci zemiak,
šerm, lukostreľba, vzpieranie, zápasenie, džudo, karate, sumo, ragby, bejzbal, bedminton, stolný tenis, biliard, bowling, šípky, kolky, curling, biatlon, snoubording, surfovanie, vodné lyže,
rafting, šnorchlovanie, cyklistika, motokros, formula, maratón, štafeta, prekážkový beh, hod oštepom, hod diskom, vrh guľou, trojskok, gymnastika, krasokorčuľovanie, boby, dostihy, rodeo, paintball, paragliding, zoskok padákom,
turistika, poľovačka, penalta, ofsajd, rohový kop, žltá karta, červená karta, vlastný gól, remíza, predĺženie,
katapult, trampolína, kolotoč, ruské kolo, horská dráha, strelnica, cukráreň, bludisko, vodotrysk, akvárium, terárium, vtáčia búdka, psia búda, obojok, vôdzka, náhubok, podkova, sedlo, bič, laso,
pasca, udica, návnada, harpúna, kormidlo, sťažeň, záchranné koleso, plávacia vesta, bója, maják, mólo, hrádza, priehrada, vodný mlyn, veterný mlyn, elektráreň, stožiar, vysielač, radar, planetárium,
kruhový objazd, diaľnica, zvodidlá, odťahovka, autoumyváreň, čerpacia stanica, stierače, klaksón, spätné zrkadlo, bezpečnostný pás, airbag, zdvihák, výfuk, prívesný vozík, karavan, lanovka, vlek, drezina, rikša, vznášadlo,
lietajúci koberec, čarovný prútik, krištáľová guľa, metla čarodejnice, zlatá rybka, perníková chalúpka, sklenená črievička, zakliaty zámok, tajná chodba, poklad pirátov, mapa pokladu, stroj času, časová slučka, čierna diera, padajúca hviezda, lietajúci tanier, snežný muž, ohnivý drak, zlaté vajce, sedemmíľové čižmy,
helikoptéra, strašidlo, zemetrasenie, povodeň, lavína, tornádo, víchrica, krupobitie, poľadovica, cencúľ, snehová guľa, záveja, odmäk, horúčava, sucho, požiar, výbuch, dymový signál, ozvena
`);

const L4_OPIS = list(`
víkend, heslo, zvyk, klebeta, sprepitné, prezývka, reklamácia, záruka, brigáda, nájomné, pokuta, dôchodok, dedičstvo, pôžička, dlh, zľava, výpredaj, reklama, konkurencia, zákazník,
sťažnosť, ospravedlnenie, výhovorka, tajomstvo, prekvapenie, sľub, stávka, žart, vtip, hádanka, povesť, legenda, báseň, rým, refrén, premiéra, generálka, prestávka, dovolenka, nadčas,
výpoveď, porada, šéf, kolega, nováčik, návšteva, príbuzný, svokra, švagor, krstný otec, krstná mama, dvojičky, jedináčik, sirota, vdova, starý mládenec, rozvod, zásnuby, medové týždne, výročie,
meniny, krstiny, promócie, stužková, maturita, prijímačky, internát, spolužiak, triedny učiteľ, poznámka, opravná skúška, rozvrh, vodičský preukaz, občiansky preukaz, cestovný pas, predpoveď počasia, pohovor, konkurz, výplata, účtenka,
šťastie, smola, nuda, zvedavosť, hanba, strach, hnev, radosť, smútok, únava, hlad, smäd, bolesť, zdravie, sila, odvaha, lenivosť, pravda, lož, chyba,
omyl, náhoda, nápad, plán, cieľ, spomienka, budúcnosť, minulosť, ticho, hluk, zápach, vôňa, chuť, počasie, ročné obdobie, prestupný rok, polnoc, poludnie, úsvit, súmrak,
zatmenie, sused odvedľa, susedská hádka, rodinná oslava, triedna kniha, domáca úloha, voľný deň, štátny sviatok, letný čas, zimný spánok, ranná rosa, babie leto, čierny humor, biela lož,
recept, batožina, svedok, dôchodca, tetovanie, móda, účes, diéta, rekord, víťazstvo, prehra, súťaž, výhra, lotéria, tombola, veštba, horoskop, znamenie, talizman
`);

const L5 = list(`
námesačník, hypnotizér, bruchovravec, klaustrofóbia, beztiaž, akupunktúra, pyrotechnik, nespavosť, šepkár, krasokorčuliar, gajdoš, cunami, zosuv pôdy, erupcia sopky, polárna žiara, fatamorgána, gravitácia, magnetizmus, elektrina, hibernácia,
metamorfóza, sťahovanie vtákov, reanimácia, transfúzia, transplantácia, amputácia, anestézia, kóma, amnézia, halucinácia, hypnóza, telepatia, levitácia, teleportácia, vyháňanie diabla, špiritistická seansa, veštenie z ruky, karanténa, epidémia, migréna,
morská choroba, úpal, omrzlina, podchladenie, kocovina, dražba, úplatok, vydieranie, únos, výkupné, atentát, sabotáž, špionáž, štátny prevrat, revolúcia, demonštrácia, štrajk, petícia, voľby, cenzúra,
kartograf, preparátor, ornitológ, kaligraf, filatelista, someliér, degustátor, reštaurátor, choreograf, scenárista, kulisár, osvetľovač, zvukár, dabér, komparzista, hadia žena, fakír, hltač mečov, zaklínač hadov, hrobár,
balzamovač, súdny znalec, porotca, žalobca, obhajca, exekútor, žoldnier, dezertér, dvojitý agent, prevádzač, alchymista, inkvizítor, krotiteľ levov, kúzelníkova asistentka, veštec z kávy, lovec perál, hľadač pokladov, zberateľ motýľov, pojedač ohňa, chodec na chodúľoch,
kaleidoskop, periskop, stetoskop, metronóm, sextant, barometer, seizmograf, gramofón, telegraf, morzeovka, gilotína, baranidlo, padací most, hladomorňa, mučiareň, pranier, erb, pečať, pergamen, hieroglyfy,
mumifikácia, sarkofág, pyramída, sfinga, obelisk, akvadukt, amfiteáter, katakomby, perpetuum mobile, presýpacie hodiny, slnečné hodiny, kyvadlo, zvonkohra, hrací automat, detektor lži, ponorný varič, šijací stroj, tkáčsky stav, kolovrat, mlynské koleso,
chytanie komára v noci, zaseknutý výťah, zmeškaný autobus, prvé rande, výmena pneumatiky, zlodej v múzeu, sťahovanie klavíra, spev v sprche, zápcha na ceste, ranné vstávanie, strata kľúčov, čakanie u lekára, kontrola na letisku, prvý deň v posilňovni, hľadanie signálu, dáždnik vo vetre, odraz v zrkadle, chôdza po horúcom piesku, jazda na horskej dráhe, skladanie nábytku,
prebaľovanie bábätka, potápač a žralok, astronaut v beztiaži, vybitý mobil, rozliata káva, pripálený obed, zabudnuté heslo, stratený turista, pokazený zips, mokré ponožky, studená sprcha, horúca polievka, šmykľavý chodník, rozbité okno, tesné topánky, žuvačka na topánke, mucha v polievke, vlas v jedle, kameň v topánke, piesok v plavkách,
komár v stane, pavúk vo vani, myš v kuchyni, slon v porceláne, ihla v kope sena, výpadok prúdu, pondelok ráno, piatok trinásteho, nedeľný obed, silvestrovská noc, prvý sneh, posledný autobus, plný výťah, prázdna chladnička, kameň papier nožnice, pes naháňa svoj chvost, mačka na horúcej streche, medveď v obchode, ryba na suchu, vlk v ovčom rúchu,
chôdza po lane, skok do bazéna, let teplovzdušným balónom, jazda na ťave, plavba na pltiach, lov na mamuta, súboj kovbojov, útek z väzenia, vykrádanie banky, prepadnutie vlaku, stroskotanie lode, pristátie na Mesiaci, výstup na Everest, objavenie Ameriky, korunovácia kráľa, rytiersky turnaj, pasovanie za rytiera, pálenie čarodejníc, stavanie mája, pochovávanie basy,
oblievačka a šibačka, krájanie svadobnej torty, hádzanie svadobnej kytice, prvý školský deň, rodičovské združenie, skúška z matematiky, odpoveď pri tabuli, opisovanie od suseda, neskorý príchod, zabudnutá desiata, výmena plienky, uspávanie bábätka, prvé kroky, vypadnutý mliečny zub, návšteva u svokry, rodinná fotografia, sťahovanie do nového bytu, susedova vŕtačka v nedeľu, hľadanie parkovacieho miesta, státie v rade,
zamrznutý počítač, pomalý internet, zaseknutý papier v tlačiarni, nekonečná porada, videohovor v pyžame, rozbitý displej, zlé heslo, plná pamäť, selfie na útese, fotka jedla, nepodarená fotka, zatúlaný balík, pokazený navigačný systém, auto bez benzínu, defekt na diaľnici, štartovanie v mraze, škrabanie ľadu z okna, nasadzovanie snehových reťazí, zablúdenie v lese, stan v búrke,
krotiteľ hadov, bábkar, sochár pri práci, maliar bez farieb, dirigent bez orchestra, klaun bez úsmevu, kuchár bez soli, zubár so strachom, pilot so závratom, hasič bez vody
`);

const L5_ABS = list(`
nostalgia, inflácia, svedomie, kompromis, irónia, sarkazmus, byrokracia, predsudok, intuícia, demokracia, trpezlivosť, alibi, paradox, závisť, charizma, ilúzia, tradícia, zodpovednosť, metafora, osud,
improvizácia, dôvera, pokrytectvo, kariéra, nezávislosť, inšpirácia, rutina, optimizmus, pesimizmus, povera, kompliment, súcit, empatia, apatia, eufória, melanchólia, panika, hystéria, paranoja, fóbia,
trauma, komplex menejcennosti, ego, podvedomie, inštinkt, reflex, génius, talent, ambícia, motivácia, prokrastinácia, perfekcionizmus, workoholik, minimalizmus, konzumná spoločnosť, globalizácia, digitalizácia, automatizácia, recyklácia, udržateľnosť,
biodiverzita, ekosystém, skleníkový efekt, ozónová diera, uhlíková stopa, kyslý dážď, globálne otepľovanie, algoritmus, umelá inteligencia, virtuálna realita, kryptomena, hacker, aktualizácia, synchronizácia, šifrovanie, rozlíšenie, sociálna sieť, falošná správa, konšpiračná teória, verejná mienka,
filozofia, etika, logika, dilema, hypotéza, teória, dogma, utópia, absurdita, nekonečno, večnosť, ničota, existencia, vedomie, slobodná vôľa, zdravý rozum, čistý štít, čierna ovca, biela vrana, začarovaný kruh,
jazykolam, palindróm, anagram, prirovnanie, zveličenie, zdrobnenina, nadávka, eufemizmus, citoslovce, príslovie, porekadlo, pranostika, dvojzmysel, slovná hračka, básnická otázka, rečnícka otázka, dvojitý zápor, cudzie slovo, nárečie, prízvuk,
bankrot, exekúcia, korupcia, sprenevera, propaganda, diktatúra, monarchia, anarchia, diplomacia, embargo, amnestia, imunita, referendum, volebná kampaň, daňové priznanie, minimálna mzda, čierny trh, daňový raj, pranie špinavých peňazí, hospodárska kríza,
evolúcia, fotosyntéza, radiácia, relativita, entropia, zotrvačnosť, odstredivá sila, zemská príťažlivosť, rýchlosť svetla, veľký tresk, paralelný vesmír, cestovanie v čase, efekt motýlích krídel, zákon schválnosti, placebo efekt, déjà vu, šiesty zmysel, vnútorný hlas, zlá predtucha, dobrý pocit, zlatá stredná cesta,
žiarlivosť, pýcha, pokora, ľútosť, vďačnosť, odpustenie, pomsta, zrada, vernosť, česť, hrdosť, skromnosť, štedrosť, lakomstvo, márnivosť, ľahostajnosť, zatrpknutosť, sklamanie, nádej, zúfalstvo,
osamelosť, clivota, túžba, vášeň, nenávisť, opovrhnutie, obdiv, úcta, rešpekt, autorita, sloboda, spravodlivosť, rovnosť, solidarita, tolerancia, diskriminácia, predpojatosť, stereotyp, tabu, kliatba,
nesmrteľnosť, znovuzrodenie, zázrak, proroctvo, zjavenie, osvietenie, pokušenie, hriech, vykúpenie, zatratenie, posledná večera, potopa sveta, koniec sveta, zlatý vek, doba kamenná, stredovek, renesancia, priemyselná revolúcia, studená vojna, železná opona,
kríza stredného veku, syndróm vyhorenia, jarná únava, cestovná horúčka, tréma pred vystúpením, strach z výšok, strach z lietania, závislosť od mobilu, pocit viny, výčitky svedomia
`);

// Postavy podľa rodu, aby sa prídavné meno dalo správne vyskloňovať.
const WHO = {
  m: list(`hasič, policajt, kuchár, čašník, pekár, zubár, pilot, poštár, murár, maliar, rybár, vojak, kráľ, princ, rytier, pirát, kúzelník, klaun, spevák, herec,
    futbalista, hokejista, lyžiar, boxer, zlodej, kovboj, námorník, kozmonaut, upír, duch, drak, obor, trpaslík, robot, mimozemšťan, dedko, učiteľ, lekár, šofér, taxikár,
    záhradník, farmár, poľovník, detektív, kominár, dirigent, fotograf, bubeník, gitarista, tanečník, plavčík, horolezec, potápač, tréner, rozhodca, turista, sused, ženích, Mikuláš, snehuliak,
    strašiak, medveď, lev, tiger, slon, pes, kocúr, kôň, zajac, vlk, had, krokodíl, tučniak, papagáj, kohút, somár, býk, ježko, klokan, delfín,
    žralok, pavúk, komár, slimák, bocian, netopier, dinosaurus, kapor`),
  f: list(`babka, mama, učiteľka, sestrička, kuchárka, čašníčka, predavačka, kaderníčka, speváčka, herečka, tanečnica, baletka, princezná, kráľovná, čarodejnica, víla, nevesta, suseda, letuška, upratovačka,
    veštica, mačka, krava, koza, ovca, sliepka, kačka, hus, myš, žaba, ryba, opica, žirafa, líška, veverička, korytnačka, veľryba, sova, včela, mucha,
    zebra, ťava, panda, gorila, múmia, bábika, turistka, lekárka, policajtka, pilotka, plavkyňa, lyžiarka, tenistka`),
  n: list(`dieťa, bábätko, šteňa, mačiatko, kura, prasa, teľa, jahňa, strašidlo, dievča, kuriatko, káčatko, žriebä, kozliatko, levíča, medvieďa, slonča`)
};

// Prídavné mená v mužskom rode; ženský a stredný rod si hra odvodí z koncovky.
const ADJ = list(`ospalý, nahnevaný, zamilovaný, hladný, unavený, vystrašený, lenivý, smutný, veselý, nervózny, zvedavý, hanblivý, hrdý, nemotorný, obrovský, maličký, starý, neviditeľný, zmrznutý, mokrý,
  chorý, šťastný, zúfalý, ukričaný, tichý, rýchly, pomalý, bláznivý, namyslený, urazený, prekvapený, znudený, opálený, špinavý, bosý, tučný, chudý, silný, slabý, múdry,
  lakomý, žiarlivý, roztržitý, zábudlivý, pažravý, smädný, prechladnutý, zranený, stratený, zakliaty, lietajúci, tancujúci, spievajúci, plačúci, chrápajúci, krívajúci, utekajúci, skákajúci, kýchajúci, zívajúci,
  bojazlivý, odvážny, nešikovný, popletený, začarovaný, plešatý, fúzatý, bezzubý, elegantný, bohatý, chudobný, vysmiaty, uplakaný, rozospatý, uponáhľaný, zamyslený, zasnený, rozčúlený, vydesený, šteklivý`);

// Situácie, ktoré sa pripájajú za postavu (napr. „hasič na lyžiach“). Spolu najviac štyri slová.
const WHERE = list(`na bicykli, na lyžiach, na korčuliach, na kolobežke, na koni, na ťave, na motorke, na trampolíne, na hojdačke, na šmykľavke, na pláži, na dovolenke, na svadbe, na diskotéke, na koncerte, na rybačke, na lane, na ľade, na Mesiaci, na streche,
  na strome, na rebríku, na horskej dráhe, na prvom rande, na pódiu, na nákupoch, na pošte, na úteku, na diéte, v daždi, v snehu, v hmle, v búrke, v posilňovni, v saune, v zoo, v kine, v zápche, vo výťahu, v lietadle,
  v ponorke, v stane, vo vani, v posteli, v kuchyni, v knižnici, v múzeu, v cirkuse, v nemocnici, v škole, v lese, v jaskyni, na púšti, v džungli, vo vesmíre, v balóne, v autobuse, v rade, v pyžame, v plavkách,
  v obleku, v kroji, v skafandri, v maske, u zubára, u kaderníka, pod vodou, pod sprchou, pod stolom, pod dáždnikom, bez okuliarov, bez topánok, bez peňazí, bez signálu, s horúčkou, s nádchou, s kufrom, s dáždnikom, s gitarou, s vysávačom,
  s metlou, s balónom, s kočíkom, so psom, s boľavým zubom, po maratóne, po výplate, pred zrkadlom, pred kamerou, za volantom`);

// Rod prídavného mena podľa koncovky: -ý/-á/-é, -y/-a/-e, -i/-a/-e.
const ENDINGS = {"ý":{f:"á",n:"é"}, "y":{f:"a",n:"e"}, "i":{f:"a",n:"e"}};
function adjFor(adj, g){
  if(g === "m") return adj;
  return adj.slice(0,-1) + ENDINGS[adj.slice(-1)][g];
}

const WORDBANK = {L3, L4, L4_OPIS, L5, L5_ABS, WHO, ADJ, WHERE, adjFor};
