
export type Habitat = {
  name: string;
  description: string;
  image: string;
  slug: string;
};

export const habitats: Habitat[] = [
  {
    name: "Erdők",
    description:
      "Az erdők számos madárfaj számára biztosítanak táplálékot, búvóhelyet és fészkelési lehetőséget. A lombkorona, a cserjék és az erdő talajának élővilága különböző fajok számára nyújt ideális környezetet.",
    image: "",
    slug: "erdok",
  },
  {
    name: "Vizes élőhelyek",
    description:
      "A tavak, folyók, mocsarak és nádasok rendkívül gazdag élővilággal rendelkeznek. Ezek az élőhelyek fontos táplálkozási, pihenési és szaporodási területek a vízhez kötődő madarak számára.",
    image: "",
    slug: "vizes-elohelyek",
  },
  {
    name: "Mezők és rétek",
    description:
      "A nyílt füves területek számos olyan madárfajnak adnak otthont, amelyek a talajon vagy a növényzet között keresik táplálékukat. A természetes rétek különösen fontosak a rovarokban gazdag környezetet kedvelő madarak számára.",
    image: "",
    slug: "mezok-es-retek",
  },
  {
    name: "Városi környezet",
    description:
      "A parkok, kertek és városi zöldterületek meglepően sok madárfaj számára jelentenek élőhelyet. Egyes fajok kiválóan alkalmazkodtak az emberi környezethez, és a városokban is megtalálják a szükséges táplálékot és fészkelőhelyeket.",
    image: "",
    slug: "varosi-kornyezet",
  },
];
