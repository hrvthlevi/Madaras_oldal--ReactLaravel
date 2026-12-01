
export type Article = {
  title: string;
  description: string;
  content: string;
  image: string;
  category: string;
  slug: string;
};

export const articles: Article[] = [
  {
    title: "A madarak vándorlása",
    description:
      "Ismerd meg, miért indulnak útnak a madarak, és hogyan tájékozódnak hosszú vándorlásaik során.",
    content:
      "A madárvonulás a természet egyik legkülönlegesebb jelensége. Számos madárfaj az évszakok változásával hosszú utakat tesz meg, hogy megfelelő táplálékot, kedvező időjárást és biztonságos szaporodási helyeket találjon. A vonulás során a madarak különböző tájékozódási módszereket használnak, amelyek segítik őket abban, hogy akár több ezer kilométert is megtegyenek.",
    image: "",
    category: "Madárvilág",
    slug: "madarak-vandorlasa",
  },
  {
    title: "Hogyan kommunikálnak a madarak?",
    description:
      "A madarak hangokkal, testbeszéddel és különböző viselkedési formákkal kommunikálnak egymással.",
    content:
      "A madarak kommunikációja rendkívül változatos. Az énekek és hívóhangok segítségével területet jelölhetnek ki, párt kereshetnek, figyelmeztethetik társaikat a veszélyre, vagy kapcsolatot tarthatnak a csoport többi tagjával. A hangok mellett a testtartás, a tollak mozgatása és más viselkedési formák is fontos szerepet játszanak a kommunikációban.",
    image: "",
    category: "Érdekességek",
    slug: "madarak-kommunikacioja",
  },
  {
    title: "Miért fontos a madarak védelme?",
    description:
      "A madarak fontos szerepet töltenek be az ökoszisztémák működésében, ezért védelmük a természet megőrzésének egyik alapja.",
    content:
      "A madarak számos ökológiai folyamatban vesznek részt. Segítenek a rovarpopulációk szabályozásában, a magvak terjesztésében és az ökoszisztémák egyensúlyának fenntartásában. Az élőhelyek pusztulása, a környezetszennyezés és az éghajlatváltozás azonban egyre több madárfaj számára jelent veszélyt. A természetes élőhelyek megőrzése és a környezettudatos életmód fontos szerepet játszik a madárvilág védelmében.",
    image: "",
    category: "Madárvédelem",
    slug: "madarak-vedelme",
  },
  {
    title: "A madarak fészkelési szokásai",
    description:
      "A különböző madárfajok eltérő módon építik fészkeiket, és különböző helyeket választanak utódaik felnevelésére.",
    content:
      "A madarak fészkelési szokásai fajonként jelentősen eltérhetnek. Egyes madarak ágakból, fűből és mohából építenek fészket, míg mások odúkban, sziklák között vagy akár a talajon költenek. A fészek kialakítása, elhelyezkedése és az utódok gondozása mind olyan alkalmazkodási formák, amelyek segítik a fajok fennmaradását.",
    image: "",
    category: "Madárvilág",
    slug: "madarak-feszkelesi-szokasai",
  },
];
