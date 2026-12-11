/* ktronics.se/brief: the home energy brief. Eleven questions, then a profile, up to three
   levers and one next step. Nothing leaves the browser until the visitor presses send. */
(function () {
  "use strict";

  var EMAIL = "ktronicsdev@gmail.com", WA = "46721819572";

  // Each option: [value, label, short label for the one-line summary ("" = left out)].
  var Q = [
    { id: "house", q: { sv: "Vilket slags hus?", en: "What kind of house?" }, opts: [
      ["villa", { sv: "Villa eller fristående hus", en: "Detached house" }, { sv: "Villa", en: "Detached house" }],
      ["rad", { sv: "Radhus eller parhus", en: "Terraced or semi-detached house" }, { sv: "Radhus/parhus", en: "Terraced house" }],
      ["fritid", { sv: "Fritidshus", en: "Holiday home" }, { sv: "Fritidshus", en: "Holiday home" }],
      ["foretag", { sv: "Företag eller gård", en: "Business or farm" }, { sv: "Företag/gård", en: "Business or farm" }]] },
    { id: "heat", q: { sv: "Hur värms huset?", en: "How is the house heated?" }, opts: [
      ["berg", { sv: "Bergvärme eller jordvärme", en: "Ground-source heat pump" }, { sv: "bergvärme", en: "ground-source heat pump" }],
      ["luftvatten", { sv: "Luft/vatten-värmepump", en: "Air-to-water heat pump" }, { sv: "luft/vatten-värmepump", en: "air-to-water heat pump" }],
      ["franluft", { sv: "Frånluftsvärmepump", en: "Exhaust-air heat pump" }, { sv: "frånluftsvärmepump", en: "exhaust-air heat pump" }],
      ["luftluft", { sv: "Luft/luft-värmepump och annan värme", en: "Air-to-air heat pump plus other heating" }, { sv: "luft/luft-värmepump", en: "air-to-air heat pump" }],
      ["direkt", { sv: "Direktverkande el eller elpanna", en: "Direct electric heating or an electric boiler" }, { sv: "elvärme", en: "electric heating" }],
      ["fjarr", { sv: "Fjärrvärme", en: "District heating" }, { sv: "fjärrvärme", en: "district heating" }],
      ["annat", { sv: "Pellets, ved eller annat", en: "Pellets, wood or other" }, { sv: "pellets/ved/annat", en: "pellets/wood/other" }]] },
    { id: "solar", q: { sv: "Har du solceller?", en: "Do you have solar panels?" }, opts: [
      ["ja", { sv: "Ja", en: "Yes" }, { sv: "solceller", en: "solar" }],
      ["plan", { sv: "Jag planerar att skaffa", en: "I am planning to" }, { sv: "solceller planeras", en: "solar planned" }],
      ["nej", { sv: "Nej", en: "No" }, { sv: "", en: "" }]] },
    { id: "batt", q: { sv: "Har du ett hembatteri?", en: "Do you have a home battery?" }, opts: [
      ["ja", { sv: "Ja", en: "Yes" }, { sv: "batteri", en: "battery" }],
      ["plan", { sv: "Jag planerar att skaffa", en: "I am planning to" }, { sv: "batteri planeras", en: "battery planned" }],
      ["nej", { sv: "Nej", en: "No" }, { sv: "", en: "" }]] },
    { id: "ev", q: { sv: "Har du elbil?", en: "Do you have an electric car?" }, opts: [
      ["ja", { sv: "Ja, och den laddas hemma", en: "Yes, and it charges at home" }, { sv: "elbil", en: "electric car" }],
      ["plan", { sv: "Jag planerar att skaffa", en: "I am planning to" }, { sv: "elbil planeras", en: "car planned" }],
      ["nej", { sv: "Nej", en: "No" }, { sv: "", en: "" }]] },
    { id: "contract", q: { sv: "Vilket elavtal har du?", en: "What electricity contract do you have?" },
      hint: { sv: "Det står på elhandelsfakturan.", en: "It says on your electricity invoice." }, opts: [
      ["kvart", { sv: "Kvartspris eller timpris", en: "A price per 15 minutes or per hour" }, { sv: "kvartspris", en: "15-minute price" }],
      ["manad", { sv: "Rörligt månadspris", en: "A variable monthly price" }, { sv: "månadspris", en: "monthly price" }],
      ["fast", { sv: "Fast pris", en: "A fixed price" }, { sv: "fast pris", en: "fixed price" }],
      ["vetej", { sv: "Vet inte", en: "I don't know" }, { sv: "elavtal okänt", en: "contract unknown" }]] },
    { id: "effect", q: { sv: "Tar ditt elnätsbolag ut en effektavgift?", en: "Does your grid company charge an effect fee?" },
      hint: { sv: "Leta efter ”effekt” eller ”kW” på fakturan från elnätsbolaget. Avgiften sätts av månadens timmar med högst förbrukning.", en: "Look for “effekt” or “kW” on your grid company’s invoice. The fee is set by the month’s busiest hours." }, opts: [
      ["ja", { sv: "Ja", en: "Yes" }, { sv: "effektavgift", en: "effect fee" }],
      ["nej", { sv: "Nej", en: "No" }, { sv: "ingen effektavgift", en: "no effect fee" }],
      ["vetej", { sv: "Vet inte", en: "I don't know" }, { sv: "effektavgift okänd", en: "effect fee unknown" }]] },
    { id: "use", q: { sv: "Hur mycket el köper du per år?", en: "How much electricity do you buy a year?" }, opts: [
      ["lt10", { sv: "Under 10 000 kWh", en: "Under 10,000 kWh" }, { sv: "under 10 000 kWh/år", en: "under 10,000 kWh/yr" }],
      ["10_20", { sv: "10 000–20 000 kWh", en: "10,000–20,000 kWh" }, { sv: "10 000–20 000 kWh/år", en: "10,000–20,000 kWh/yr" }],
      ["20_30", { sv: "20 000–30 000 kWh", en: "20,000–30,000 kWh" }, { sv: "20 000–30 000 kWh/år", en: "20,000–30,000 kWh/yr" }],
      ["gt30", { sv: "Över 30 000 kWh", en: "Over 30,000 kWh" }, { sv: "över 30 000 kWh/år", en: "over 30,000 kWh/yr" }],
      ["vetej", { sv: "Vet inte", en: "I don't know" }, { sv: "", en: "" }]] },
    { id: "apps", multi: true, q: { sv: "Vilka appar använder du för husets energi?", en: "Which apps do you use for the house's energy?" },
      hint: { sv: "Välj alla som stämmer.", en: "Pick all that apply." }, opts: [
      ["inv", { sv: "Solceller eller växelriktare", en: "Solar panels or inverter" }, { sv: "solceller", en: "solar" }],
      ["batt", { sv: "Batteri", en: "Battery" }, { sv: "batteri", en: "battery" }],
      ["hp", { sv: "Värmepump", en: "Heat pump" }, { sv: "värmepump", en: "heat pump" }],
      ["ev", { sv: "Laddbox eller bil", en: "Car charger or car" }, { sv: "laddbox/bil", en: "charger/car" }],
      ["supplier", { sv: "Elhandlaren", en: "Electricity supplier" }, { sv: "elhandlare", en: "supplier" }],
      ["grid", { sv: "Elnätsbolaget", en: "Grid company" }, { sv: "elnätsbolag", en: "grid company" }],
      ["smart", { sv: "Smarta uttag eller smarta hem", en: "Smart plugs or smart home" }, { sv: "smarta hem", en: "smart home" }],
      ["white", { sv: "Tvättmaskin, torktumlare eller diskmaskin", en: "Washer, dryer or dishwasher" }, { sv: "vitvaror", en: "appliances" }],
      ["none", { sv: "Inga appar", en: "No apps" }, { sv: "", en: "" }]] },
    { id: "prio", multi: true, max: 2, q: { sv: "Vad är viktigast för dig?", en: "What matters most to you?" },
      hint: { sv: "Välj upp till två.", en: "Pick up to two." }, opts: [
      ["bill", { sv: "Lägre elräkning", en: "A lower bill" }, { sv: "lägre elräkning", en: "a lower bill" }],
      ["peak", { sv: "Lägre effektavgift", en: "A lower effect fee" }, { sv: "lägre effektavgift", en: "a lower effect fee" }],
      ["solar", { sv: "Använda mer av min egen solel", en: "Use more of my own solar power" }, { sv: "mer egen solel", en: "more own solar" }],
      ["comfort", { sv: "Alltid varmt och skönt hemma", en: "Warm and comfortable, always" }, { sv: "komfort", en: "comfort" }],
      ["simple", { sv: "Mindre att hålla koll på", en: "Less to keep track of" }, { sv: "mindre att hålla koll på", en: "less to keep track of" }],
      ["backup", { sv: "Ström vid strömavbrott", en: "Power during a power cut" }, { sv: "reservkraft", en: "backup power" }]] },
    { id: "stage", q: { sv: "Var står du nu?", en: "Where are you now?" }, opts: [
      ["installed", { sv: "Allt är installerat", en: "Everything is installed" }, { sv: "allt installerat", en: "all installed" }],
      ["buying", { sv: "Ska köpa något inom 12 månader", en: "Buying something in the next 12 months" }, { sv: "köper inom 12 månader", en: "buying within 12 months" }],
      ["building", { sv: "Bygger eller renoverar", en: "Building or renovating" }, { sv: "bygger/renoverar", en: "building/renovating" }],
      ["looking", { sv: "Vill bara förstå min elräkning", en: "I just want to understand my bill" }, { sv: "vill förstå elräkningen", en: "wants to understand the bill" }]] }
  ];

  var T = {
    q: { sv: "Fråga {n} av {m}", en: "Question {n} of {m}" },
    back: { sv: "Tillbaka", en: "Back" },
    next: { sv: "Nästa", en: "Next" },
    see: { sv: "Visa min energikoll", en: "Show my brief" },
    profile: { sv: "Din energiprofil", en: "Your energy profile" },
    money: { sv: "Vart pengarna tar vägen", en: "Where your money goes" },
    step: { sv: "Ditt nästa steg", en: "Your next step" },
    ref: { sv: "Vårt referenshus i Sverige", en: "Our reference home in Sweden" },
    refText: { sv: "Solceller, batteri och bergvärme styrs efter en gemensam plan sedan oktober 2026. Den 1–21 november 2026 var snittet av de fem högsta timmarna 3,77 kW. Med den gamla timern för nattladdning: 5,23 kW. I växelriktarens eget egenförbrukningsläge: 3,39 kW.",
               en: "Solar, a battery and a ground-source heat pump on one plan since October 2026. From 1 to 21 November 2026 its five highest hours averaged 3.77 kW. With the old night-charge timer: 5.23 kW. In the inverter's own self-use mode: 3.39 kW." },
    send: { sv: "Skicka din energikoll till oss", en: "Send your brief to us" },
    sendIntro: { sv: "Vill du att vi tittar på ditt hus? Skicka svaren så återkommer vi.", en: "Want us to look at your house? Send your answers and we will get back to you." },
    name: { sv: "Namn", en: "Name" },
    town: { sv: "Ort", en: "Town" },
    contact: { sv: "Telefon eller e-post", en: "Phone or email" },
    more: { sv: "Något mer vi bör veta? (valfritt)", en: "Anything else we should know? (optional)" },
    byMail: { sv: "Skicka med e-post", en: "Send by email" },
    byWa: { sv: "Skicka på WhatsApp", en: "Send on WhatsApp" },
    copy: { sv: "Kopiera", en: "Copy" },
    copied: { sv: "Kopierat", en: "Copied" },
    privacy: { sv: "Inget skickas förrän du trycker på en knapp. Vi använder svaren bara för att svara dig.", en: "Nothing is sent until you press a button. We use your answers only to reply to you." },
    again: { sv: "Gör om energikollen", en: "Start again" },
    appsN: { sv: "Du använder {n} appar för husets energi. Ingen av dem vet vad de andra gör.", en: "You use {n} apps for the house's energy. None of them knows what the others are doing." },
    apps1: { sv: "Du använder en app för husets energi. Resten går på egna inställningar.", en: "You use one app for the house's energy. Everything else runs on its own settings." },
    apps0: { sv: "Du använder inga appar. Allt går på sina egna inställningar.", en: "You use no apps. Everything runs on its own settings." },
    mailSubject: { sv: "Min energikoll", en: "My home energy brief" },
    msgHello: { sv: "Hej Ktronics! Här är min energikoll.", en: "Hello Ktronics! Here is my home energy brief." },
    mProfile: { sv: "Profil", en: "Profile" }, mHouse: { sv: "Huset", en: "House" }, mApps: { sv: "Appar", en: "Apps" },
    mPrio: { sv: "Viktigast", en: "Matters most" }, mStage: { sv: "Läge", en: "Stage" }, mStep: { sv: "Nästa steg", en: "Next step" },
    mName: { sv: "Namn", en: "Name" }, mTown: { sv: "Ort", en: "Town" }, mContact: { sv: "Kontakt", en: "Contact" }, mMore: { sv: "Övrigt", en: "Other" }
  };

  var PROFILES = {
    foretag: { sv: ["Företaget eller gården", "Maskiner som kan starta tidigare eller senare är värda mest där elnätsbolaget tar ut en effektavgift."],
               en: ["The business or farm", "Machines that can start earlier or later are worth the most where the grid company charges an effect fee."] },
    allel: { sv: ["Det helelektriska huset", "Solceller, batteri, eluppvärmning och elbil: fyra stora system som alla kan styras efter elpriset. Det här huset tjänar mest på en gemensam plan."],
             en: ["The all-electric house", "Solar, a battery, electric heating and a car: four big systems that can all follow the price. This house gains the most from one plan."] },
    solbatt: { sv: ["Sol- och batterihuset", "Batteriet bestämmer när solelen används. Frågan är när det ska ladda från nätet och när det ska vänta."],
               en: ["The solar and battery house", "The battery decides when your solar power is used. The question is when it should charge from the grid and when it should wait."] },
    batt: { sv: ["Batterihuset", "Ett batteri utan solceller tjänar bara på prisskillnader och lägre effekttoppar. Då är tidpunkten allt."],
            en: ["The battery house", "A battery without solar earns only from price differences and lower peaks. Timing is everything."] },
    sol: { sv: ["Solhuset", "En stor del av solelen säljs mitt på dagen. Att använda den hemma lönar sig bättre än att sälja den."],
           en: ["The solar house", "A large part of the solar power is sold at midday. Using it at home pays better than selling it."] },
    heatcar: { sv: ["Värme- och elbilshuset", "Två stora laster som båda kan vänta en timme eller två. När de går avgör elräkningen, och effektavgiften om du har en."],
               en: ["The heating and car house", "Two big loads that can both wait an hour or two. When they run decides your bill, and your effect fee if you pay one."] },
    hp: { sv: ["Värmepumpshuset", "Uppvärmningen drar mest el. Huset och varmvattnet lagrar värme, så det går att värma före de dyra timmarna."],
          en: ["The heat-pump house", "Heating uses the most power. The house and the hot water store heat, so it can be heated before the expensive hours."] },
    el: { sv: ["Elvärmehuset", "Uppvärmningen drar mest el. Huset lagrar värme, så det går att värma lite mer före de dyra timmarna."],
          en: ["The electrically heated house", "Heating uses the most power. The house stores heat, so it can be heated a little more before the expensive hours."] },
    bil: { sv: ["Elbilshuset", "Bilen är den lättaste lasten att flytta: de flesta nätter har den många timmar på sig att ladda."],
           en: ["The electric-car house", "The car is the easiest load to move: most nights it has many hours to charge."] },
    plan: { sv: ["Huset under planering", "Bästa tillfället att få systemen att samarbeta är innan du köper dem."],
            en: ["The house in planning", "The best time to make the systems work together is before you buy them."] },
    stable: { sv: ["Det stabila huset", "Huset har få laster som kan flyttas. De största vinsterna finns oftast i elavtalet, inte i ny utrustning."],
              en: ["The steady house", "Your house has few loads that can move. The biggest gains are usually in the electricity contract, not in new equipment."] }
  };

  var LEVERS = {
    contract: { sv: ["Ditt elavtal döljer de billiga timmarna", "Med månadspris eller fast pris kostar varje kWh lika mycket, oavsett när du använder den. Att flytta förbrukning sparar då nästan inget på elpriset. Med kvartspris betalar du mindre för el du använder när den är billig."],
                en: ["Your contract hides the cheap hours", "On a monthly or fixed price, every kWh costs the same whenever you use it, so moving a load saves almost nothing on the energy price. On a 15-minute price, power you use in the cheap hours costs less."] },
    contractUnknown: { sv: ["Ta reda på vilket elavtal du har", "Det står på elhandelsfakturan. Bara med kvarts- eller timpris lönar det sig att flytta förbrukning till billigare timmar."],
                       en: ["Find out which contract you have", "It says on your electricity invoice. Only on a 15-minute or hourly price does moving a load to cheaper hours pay."] },
    peak: { sv: ["Några timmar sätter effektavgiften", "Elnätsbolaget tar betalt för månadens timmar med högst förbrukning. När flera stora laster går samma timme är det den timmen som sätter avgiften."],
            en: ["A few hours set the effect fee", "Your grid company charges for the month's busiest hours. When several big loads run in the same hour, that hour sets the fee."] },
    peakUnknown: { sv: ["Kolla om du betalar effektavgift", "Leta efter ”effekt” eller ”kW” på fakturan från elnätsbolaget. Finns den, avgör några få timmar en del av varje räkning."],
                   en: ["Check whether you pay an effect fee", "Look for “effekt” or “kW” on your grid company’s invoice. If it is there, a few busy hours decide part of every bill."] },
    battery: { sv: ["Batteriet kan ladda vid fel tid", "En fast laddtimer laddar ofta från nätet samtidigt som värmepumpen går på natten. I vårt referenshus var det den gamla timern för nattladdning som satte effekttoppen. Ladda från nätet bara när vinsten är större än batteriets slitage."],
               en: ["The battery may be charging at the wrong time", "A fixed charging timer often charges from the grid while the heat pump runs at night. At our reference home, the old night-charge timer set the monthly peak. Charge from the grid only when the gain is bigger than the battery wear."] },
    solarUse: { sv: ["Använd solelen hemma", "Såld solel ger ungefär spotpriset. Köpt el kostar spotpriset plus energiskatt, nätavgift och moms. Kör disk- och tvättmaskinen och värm varmvattnet när solen skiner."],
                en: ["Use your solar power at home", "Solar power you sell earns about the spot price. Power you buy costs the spot price plus energy tax, grid fee and VAT. Run the dishwasher and the washer, and heat the hot water, while the sun shines."] },
    ev: { sv: ["Ladda bilen på natten, inte direkt när du kommer hem", "De flesta kopplar in bilen när de kommer hem, ofta mitt i dagens dyraste timmar. Bilen har oftast hela natten på sig att ladda i de billigaste."],
          en: ["Charge the car at night, not as soon as you get home", "Most people plug in when they get home, often in the most expensive hours of the day. The car usually has all night to charge in the cheapest ones."] },
    heat: { sv: ["Värm innan priset stiger", "Huset och varmvattentanken lagrar värme. Värmepumpen kan gå före de dyra timmarna och vila en timme eller två under dem utan att huset blir kallt. En kompressor som går ska aldrig stoppas mitt i en körning."],
            en: ["Heat before the price rises", "The house and the hot-water tank store heat. The heat pump can run before the expensive hours and rest for an hour or two during them without the house getting cold. A running compressor should never be stopped halfway."] },
    heatEl: { sv: ["Värm innan priset stiger", "Huset lagrar värme. Lite mer värme före de dyra timmarna och lite mindre under dem sparar pengar utan att det blir kallt."],
              en: ["Heat before the price rises", "The house stores heat. A little more heat before the expensive hours and a little less during them saves money without the house getting cold."] },
    sizing: { sv: ["Dimensionera efter dina mätvärden", "Elmätarens tim- eller kvartsvärden visar när du använder el, och därmed vilken storlek på solceller eller batteri som lönar sig. Kolla också att märkena du väljer går att styra tillsammans."],
              en: ["Size it from your meter data", "Your meter's hourly or 15-minute values show when you use power, and so which size of solar or battery pays. Also check that the brands you pick can be controlled together."] },
    evPlan: { sv: ["Välj en laddbox som går att styra", "En laddbox som kan starta och stoppa efter elpriset sparar mer än en med bara en timer."],
              en: ["Pick a charger that can be controlled", "A charger that can start and stop by the price saves more than one with only a timer."] },
    backup: { sv: ["Reservkraft kräver rätt växelriktare", "Alla batterier ger inte ström vid strömavbrott. Det krävs en växelriktare med reservutgång och en egen grupp för det som måste fungera."],
              en: ["Backup needs the right inverter", "Not every battery gives power in a power cut. It needs an inverter with a backup output and its own circuit for what must keep running."] },
    machines: { sv: ["Flytta maskinerna som kan vänta", "En ugn, en brännugn, en tork eller ett stort batteri kan ofta starta några timmar tidigare eller senare. Startar den medan allt annat går kan den sätta månadens effektavgift."],
                en: ["Move the machines that can wait", "An oven, a kiln, a dryer or a large battery can often start a few hours earlier or later. Started while everything else runs, it can set the month's effect fee."] },
    compare: { sv: ["Jämför elavtal på totalpris per kWh", "Jämför vad du faktiskt betalar per kWh på fakturan, inte påslaget i annonsen. Månadsavgifter och tillägg gör ofta stor skillnad."],
               en: ["Compare contracts on the total price per kWh", "Compare what you actually pay per kWh on the invoice, not the advertised markup. Monthly fees and extras often make a big difference."] }
  };

  var STEPS = {
    pilot: { sv: ["Bli pilotanläggning 2027", "Skicka oss elmätarens tim- eller kvartsvärden. Vi visar vad ett schema kunde spara innan vi rör någon utrustning. Första steget kräver ingen installation."],
             en: ["Become a pilot site for 2027", "Send us your meter's hourly or 15-minute values. We show what a schedule could save before we touch any equipment. The first step needs nothing installed."] },
    switchContract: { sv: ["Byt till kvarts- eller timpris", "Be din elhandlare om kvarts- eller timpris. Har du fast pris, byt när avtalet går ut så slipper du brytavgift. Skicka sedan dina mätvärden till oss."],
                      en: ["Switch to a 15-minute or hourly price", "Ask your electricity supplier for a 15-minute or hourly price. On a fixed price, switch when the contract ends, to avoid a break fee. Then send us your meter data."] },
    checkContract: { sv: ["Kolla ditt elavtal", "Titta på elhandelsfakturan. Står det månadspris eller fast pris, be om kvarts- eller timpris. Skicka sedan dina mätvärden till oss."],
                     en: ["Check your contract", "Look at your electricity invoice. If it says monthly or fixed price, ask for a 15-minute or hourly price. Then send us your meter data."] },
    beforeBuy: { sv: ["Låt mätvärdena styra innan du köper", "Skicka oss elmätarens tim- eller kvartsvärden innan du väljer utrustning. Vi visar vilken storlek som är rimlig och vad en gemensam plan kunde spara."],
                 en: ["Let your meter data decide before you buy", "Send us your meter's hourly or 15-minute values before you choose equipment. We show which size makes sense and what one plan could save."] },
    sendData: { sv: ["Skicka oss dina mätvärden", "Hämta elmätarens tim- eller kvartsvärden på elnätsbolagets Mina sidor och skicka dem till oss. Vi visar vad en gemensam plan kunde spara i ditt hus innan något installeras."],
                en: ["Send us your meter data", "Download your meter's hourly or 15-minute values from your grid company's customer portal and send them to us. We show what one plan could save in your house before anything is installed."] },
    stable: { sv: ["Räkna ut vad du betalar per kWh", "Ta fram förra årets fakturor och räkna ut vad du betalade per kWh, allt inräknat. Planerar du värmepump, solceller eller elbil: gör energikollen igen då."],
              en: ["Work out what you pay per kWh", "Take last year's invoices and work out what you paid per kWh, everything included. If a heat pump, solar or an electric car is on your list, do the brief again then."] }
  };

  function flags(A) {
    var hp = A.heat === "berg" || A.heat === "luftvatten" || A.heat === "franluft";
    var elheat = hp || A.heat === "direkt" || A.heat === "luftluft";
    var solar = A.solar === "ja", batt = A.batt === "ja", ev = A.ev === "ja";
    var prio = A.prio || [];
    return {
      biz: A.house === "foretag", hp: hp, elheat: elheat, solar: solar, batt: batt, ev: ev,
      planAny: A.solar === "plan" || A.batt === "plan" || A.ev === "plan",
      flex: elheat || batt || ev,
      dyn: A.contract === "kvart",
      effect: A.effect === "ja", effectUnknown: A.effect === "vetej",
      buying: A.stage === "buying" || A.stage === "building",
      p: function (k) { return prio.indexOf(k) >= 0; }
    };
  }

  function profileKey(A) {
    var f = flags(A);
    if (f.biz) return "foretag";
    if (f.solar && f.batt && f.elheat && f.ev) return "allel";
    if (f.solar && f.batt) return "solbatt";
    if (f.batt) return "batt";
    if (f.solar) return "sol";
    if (f.elheat && f.ev) return "heatcar";
    if (f.hp) return "hp";
    if (f.elheat) return "el";
    if (f.ev) return "bil";
    if (f.planAny) return "plan";
    return "stable";
  }

  function leverKeys(A) {
    var f = flags(A), s = [];
    function add(k, score) { s.push([k, score]); }
    if (f.flex && (A.contract === "manad" || A.contract === "fast")) add("contract", 100 + (f.p("bill") ? 5 : 0));
    if (f.flex && A.contract === "vetej") add("contractUnknown", 85);
    if (f.flex && f.effect) add("peak", 90 + (f.p("peak") ? 15 : 0));
    if (f.flex && f.effectUnknown) add("peakUnknown", 60 + (f.p("peak") ? 10 : 0));
    if (f.batt) add("battery", 80);
    if (f.solar && (!f.batt || f.p("solar"))) add("solarUse", 75 + (f.p("solar") ? 15 : 0));
    if (f.ev) add("ev", 70);
    if (f.hp) add("heat", 65 + (f.p("comfort") ? 15 : 0));
    else if (f.elheat) add("heatEl", 65 + (f.p("comfort") ? 15 : 0));
    if (A.solar === "plan" || A.batt === "plan") add("sizing", 55 + (f.buying ? 10 : 0));
    if (f.p("backup")) add("backup", 72);
    if (f.biz) add("machines", 95);
    if (A.ev === "plan") add("evPlan", 40);
    add("compare", 30);
    s.sort(function (a, b) { return b[1] - a[1]; });
    return s.slice(0, 3).map(function (x) { return x[0]; });
  }

  function stepKey(A) {
    var f = flags(A);
    if (f.biz) return "pilot";
    if (f.flex && (A.contract === "manad" || A.contract === "fast")) return "switchContract";
    if (f.flex && A.contract === "vetej") return "checkContract";
    if (f.buying || (f.planAny && !f.flex)) return "beforeBuy";
    if (f.flex || f.solar) return "sendData";
    return "stable";
  }

  function short(qid, val, l) {
    var q = Q.filter(function (x) { return x.id === qid; })[0];
    for (var i = 0; i < q.opts.length; i++) if (q.opts[i][0] === val) return q.opts[i][2][l];
    return "";
  }

  function oneLine(A, l) {
    return ["house", "heat", "solar", "batt", "ev", "contract", "effect", "use"]
      .map(function (k) { return short(k, A[k], l); })
      .filter(function (x) { return x; }).join(" · ");
  }

  function appList(A) { return (A.apps || []).filter(function (x) { return x !== "none"; }); }

  function message(A, l, c) {
    var apps = appList(A), lines = [
      T.msgHello[l], "",
      T.mProfile[l] + ": " + PROFILES[profileKey(A)][l][0],
      T.mHouse[l] + ": " + oneLine(A, l),
      T.mApps[l] + ": " + apps.length + (apps.length ? " (" + apps.map(function (a) { return short("apps", a, l); }).join(", ") + ")" : ""),
      T.mPrio[l] + ": " + (A.prio || []).map(function (p) { return short("prio", p, l); }).join(", "),
      T.mStage[l] + ": " + short("stage", A.stage, l),
      T.mStep[l] + ": " + STEPS[stepKey(A)][l][0]
    ];
    c = c || {};
    lines.push("");
    if (c.name) lines.push(T.mName[l] + ": " + c.name);
    if (c.town) lines.push(T.mTown[l] + ": " + c.town);
    if (c.contact) lines.push(T.mContact[l] + ": " + c.contact);
    if (c.more) lines.push(T.mMore[l] + ": " + c.more);
    return lines.join("\n");
  }

  var api = { Q: Q, flags: flags, profileKey: profileKey, leverKeys: leverKeys, stepKey: stepKey, oneLine: oneLine, message: message, PROFILES: PROFILES, LEVERS: LEVERS, STEPS: STEPS, T: T };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  if (typeof document === "undefined") return;

  // ---------- page ----------
  var A = {}, step = 0, app = document.getElementById("app"), intro = document.getElementById("intro");
  function L() { return document.documentElement.lang === "en" ? "en" : "sv"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; }); }

  function render(focus) {
    var l = L();
    if (step >= Q.length) return renderResult(l, focus);
    var q = Q[step], sel = A[q.id], h = [];
    h.push('<div class="qcount">' + T.q[l].replace("{n}", step + 1).replace("{m}", Q.length) + "</div>");
    h.push('<div class="bar"><i style="width:' + Math.round(step / Q.length * 100) + '%"></i></div>');
    h.push('<h2 class="qtitle" tabindex="-1">' + esc(q.q[l]) + "</h2>");
    if (q.hint) h.push('<p class="hint">' + esc(q.hint[l]) + "</p>");
    h.push('<div class="opts" role="group" aria-label="' + esc(q.q[l]) + '">');
    q.opts.forEach(function (o) {
      var on = q.multi ? (sel || []).indexOf(o[0]) >= 0 : sel === o[0];
      h.push('<button type="button" class="opt' + (q.multi ? " multi" : "") + '" data-v="' + o[0] + '" aria-pressed="' + on + '"><span class="tick"></span>' + esc(o[1][l]) + "</button>");
    });
    h.push("</div>");
    h.push('<div class="navrow"><button type="button" class="linkbtn" id="back">← ' + T.back[l] + "</button>");
    if (q.multi) h.push('<button type="button" class="btn btn-primary" id="next">' + (step === Q.length - 1 ? T.see[l] : T.next[l]) + " →</button>");
    h.push("</div>");
    app.innerHTML = h.join("");
    app.querySelectorAll(".opt").forEach(function (b) { b.addEventListener("click", function () { pick(q, b.getAttribute("data-v")); }); });
    document.getElementById("back").addEventListener("click", function () {
      if (step === 0) { app.hidden = true; intro.hidden = false; document.getElementById("start").focus(); return; }
      step--; render(true);
    });
    var nx = document.getElementById("next");
    if (nx) nx.addEventListener("click", function () { if (!A[q.id]) A[q.id] = []; step++; render(true); });
    if (focus) app.querySelector(".qtitle").focus();
  }

  var busy = false;
  function pick(q, v) {
    if (!q.multi) {
      if (busy) return;
      busy = true; A[q.id] = v; render(false);
      setTimeout(function () { busy = false; step++; render(true); }, 160);
      return;
    }
    var cur = (A[q.id] || []).slice(), i = cur.indexOf(v);
    if (i >= 0) cur.splice(i, 1);
    else if (v === "none") cur = ["none"];
    else {
      cur = cur.filter(function (x) { return x !== "none"; });
      cur.push(v);
      if (q.max && cur.length > q.max) cur.shift();
    }
    A[q.id] = cur;
    render(false);
    var b = app.querySelector('.opt[data-v="' + v + '"]'); if (b) b.focus();
  }

  var contactVals = {};
  function renderResult(l, focus) {
    var pk = PROFILES[profileKey(A)][l], st = STEPS[stepKey(A)][l], apps = appList(A), h = [];
    var appsText = apps.length >= 2 ? T.appsN[l].replace("{n}", apps.length) : apps.length === 1 ? T.apps1[l] : T.apps0[l];
    h.push('<div class="res-card"><h2>' + T.profile[l] + '</h2><div class="profile-name" tabindex="-1">' + esc(pk[0]) + "</div>");
    h.push("<p>" + esc(pk[1]) + '</p><p class="oneline" style="margin-top:10px">' + esc(oneLine(A, l)) + '</p><p class="apps">' + esc(appsText) + "</p></div>");
    h.push('<div class="res-card"><h2>' + T.money[l] + "</h2>");
    leverKeys(A).forEach(function (k) { var v = LEVERS[k][l]; h.push('<div class="lever"><h3>' + esc(v[0]) + "</h3><p>" + esc(v[1]) + "</p></div>"); });
    h.push("</div>");
    h.push('<div class="res-card next"><h2>' + T.step[l] + '</h2><div class="step">' + esc(st[0]) + "</div><p>" + esc(st[1]) + "</p></div>");
    h.push('<div class="res-card ref"><h2>' + T.ref[l] + "</h2><p>" + esc(T.refText[l]) + "</p></div>");
    h.push('<div class="res-card"><h2>' + T.send[l] + '</h2><p class="muted">' + esc(T.sendIntro[l]) + '</p><div class="form">');
    [["name", T.name[l], "name"], ["town", T.town[l], "address-level2"], ["contact", T.contact[l], "email"]].forEach(function (f) {
      h.push("<label>" + esc(f[1]) + '<input id="c-' + f[0] + '" autocomplete="' + f[2] + '" value="' + esc(contactVals[f[0]] || "") + '"></label>');
    });
    h.push("<label>" + esc(T.more[l]) + '<textarea id="c-more" rows="3">' + esc(contactVals.more || "") + "</textarea></label>");
    h.push('<div class="sendrow"><a class="btn btn-primary" id="s-mail" href="#">' + T.byMail[l] + '</a><a class="btn btn-outline" id="s-wa" href="#" rel="noopener" target="_blank">' + T.byWa[l] + '</a><button type="button" class="btn btn-outline" id="s-copy">' + T.copy[l] + '</button><span class="copied" id="s-ok" hidden>' + T.copied[l] + "</span></div>");
    h.push('<p class="fine">' + esc(T.privacy[l]) + "</p></div></div>");
    h.push('<div class="navrow"><button type="button" class="linkbtn" id="back">← ' + T.back[l] + '</button><button type="button" class="linkbtn" id="again">' + T.again[l] + "</button></div>");
    app.innerHTML = h.join("");

    function c() {
      ["name", "town", "contact", "more"].forEach(function (k) { contactVals[k] = document.getElementById("c-" + k).value.trim(); });
      return message(A, L(), contactVals);
    }
    function links() {
      var msg = c();
      document.getElementById("s-mail").href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(T.mailSubject[L()]) + "&body=" + encodeURIComponent(msg);
      document.getElementById("s-wa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
    }
    links();
    app.querySelectorAll(".form input, .form textarea").forEach(function (el) { el.addEventListener("input", links); });
    document.getElementById("s-copy").addEventListener("click", function () {
      var ok = document.getElementById("s-ok");
      function done() { ok.hidden = false; setTimeout(function () { ok.hidden = true; }, 2000); }
      if (navigator.clipboard) navigator.clipboard.writeText(c()).then(done, function () {}); else done();
    });
    document.getElementById("back").addEventListener("click", function () { step--; render(true); });
    document.getElementById("again").addEventListener("click", function () { A = {}; step = 0; render(true); });
    if (focus) app.querySelector(".profile-name").focus();
    window.scrollTo(0, 0);
  }

  var alt = document.getElementById("lang-alt");
  if (alt) alt.addEventListener("click", function () { var b = document.getElementById(L() === "en" ? "b-sv" : "b-en"); if (b) b.click(); });
  document.getElementById("start").addEventListener("click", function () {
    intro.hidden = true; app.hidden = false; step = 0; render(true);
  });
  // Re-draw the open question or result when the SV/EN switch changes the page language.
  new MutationObserver(function () { if (!app.hidden) render(false); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  // ?lang=en (for English posts) switches the page to English, as the EN button would.
  if (/[?&]lang=en\b/.test(location.search) && L() !== "en") { var b = document.getElementById("b-en"); if (b) b.click(); }
})();
