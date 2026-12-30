// TUTAJ ZMIENIASZ TREŚCI. Miejsca do uzupełnienia mają znacznik [UZUPEŁNIJ].
const DANE = {
  haslo: "Co wujek stawia ciotce w 2027 roku",
  imiona: ["Ciociu", "Bubusiu", "Martulo", "Ziutku", "Kochanie"], // losowane, w formie zwrotu do niej

  // Każda część otwiera się sama o godzinie z pola "otwarcie" (rok-miesiąc-dzieńTgodzina).
  // Każdy etap ma swoją nagrodę (pole "nagroda" to id z listy nagród tej części).
  // Etap to pytanie albo mini gra (pole "gra"): lap, pary, narty, samolot, walizka.
  // poprawna: numer dobrej odpowiedzi, licząc od 0
  // pewna: true oznacza nagrodę, którą dostanie nawet po przegranym etapie.
  // zastepuje: ulepsza inną nagrodę. animacja: deszcz, skok albo przejazd.
  czesci: [
    {
      id: "dzis", tytul: "Urodziny", opis: "Prezenty na dziś",
      otwarcie: "2026-12-31T00:00",
      ratunek: { pytanie: "Kto ma dziś urodziny?", odpowiedzi: ["Ciocia!", "Najlepsza ciocia na świecie!"] }, // każda odpowiedź jest dobra
      pytania: [
        { nagroda: "burger", pytanie: "Gdzie ciocia poznała wujka?", odpowiedzi: ["W kolejce po pączki", "Na Tinderze", "W pociągu"], poprawna: 1, podpowiedz: "Wystarczył jeden ruch palcem w prawo." },
        { nagroda: "paczek", pytanie: "Co ciocia piła na pierwszym spotkaniu z wujkiem?", odpowiedzi: ["Podwójne espresso", "Herbatkę z termosu", "Małe cappuccino"], poprawna: 2, podpowiedz: "Małe, z mleczną pianką." },
        { nagroda: "wieczor", gra: "lap", pytanie: "Druga randka cioci i wujka: złap pizzę i wino!", opis: "Dotykaj pizzy i wina, zanim spadną. Uważaj na resztę menu.", dobre: ["🍕", "🍷"], zle: ["🍣", "🥦", "🌮"], cel: 10, sekundy: 25 }
      ],
      nagrody: [
        { id: "paczek", pewna: true, ikona: "🍩", animacja: "deszcz", nazwa: "Pączek z ulubionej pączkarni", opis: "Do kawy, w dniu urodzin" },
        { id: "burger", pewna: true, ikona: "🍔", animacja: "deszcz", nazwa: "Randka w burgerowni", opis: "Nasza ulubiona, w dniu urodzin" },
        { id: "wieczor", ikona: "🍕", animacja: "deszcz", nazwa: "Wieczór z pizzą, winem i filmem", opis: "Ciocia wybiera film, wujek nie marudzi" }
      ]
    },
    {
      id: "polska", tytul: "Góry i morze", opis: "Wypady po Polsce",
      otwarcie: "2026-12-31T16:00",
      ratunek: { pytanie: "Góry czy morze?", odpowiedzi: ["Góry i morze", "Morze i góry"] },
      pytania: [
        { nagroda: "zakopane1", pytanie: "Który tatrzański szczyt nazywają śpiącym rycerzem?", odpowiedzi: ["Giewont", "Rysy", "Kasprowy Wierch"], poprawna: 0, podpowiedz: "Widać go z Zakopanego, a na szczycie stoi krzyż." },
        { nagroda: "zakopane2", gra: "pary", pytanie: "Znajdź pary z Zakopanego", opis: "Odkrywaj po dwie karty i dobieraj takie same.", ikony: ["⛰️", "🐑", "🧀", "🚠", "🌲", "🐻"], ruchy: 18 },
        { nagroda: "narty", gra: "narty", pytanie: "Zjedź na sam dół!", opis: "Przesuwaj palcem po stoku i omijaj przeszkody. Możesz zaliczyć dwie wywrotki, trzecia kończy zjazd.", postacie: [["⛷️", "Narty"], ["🏂", "Snowboard"]], sekundy: 18 },
        { nagroda: "gdynia1", pytanie: "Jaki okręt-muzeum stoi w Gdyni?", odpowiedzi: ["Titanic", "Czarna Perła", "ORP Błyskawica"], poprawna: 2, podpowiedz: "Najpierw ją widać, potem słychać grzmot." },
        { nagroda: "gdynia2", gra: "samolot", pytanie: "Wyląduj w Gdyni!", opis: "Zatrzymaj samolot nad celem. Wystarczą dwa trafienia w trzech podejściach.", cel: "Gdynia" }
      ],
      nagrody: [
        { id: "zakopane1", ikona: "⛰️", animacja: "deszcz", nazwa: "Zakopane na 1 dzień", opis: "Widoki gratis, oscypek stawia wujek" },
        { id: "zakopane2", ikona: "🚠", animacja: "przejazd", nazwa: "Cały weekend w Zakopanem", opis: "Dwa dni widoków i oscypków", zastepuje: "zakopane1" },
        { id: "narty", ikona: "🏂", animacja: "przejazd", nazwa: "Wyjazd na narty lub snowboard", opis: "Ciocia wybiera sprzęt, wujek nosi" },
        { id: "gdynia1", pewna: true, ikona: "🌊", animacja: "deszcz", nazwa: "Gdynia na 1 dzień", opis: "Spacer nad morzem, gofry na koszt wujka" },
        { id: "gdynia2", ikona: "⛵", animacja: "przejazd", nazwa: "Cały weekend w Gdyni", opis: "Dwa dni morza, plaży i gofrów", zastepuje: "gdynia1" }
      ]
    },
    {
      id: "madera", tytul: "Madera", opis: "Wielki finał",
      otwarcie: "2027-01-01T00:00",
      ratunek: { pytanie: "Kto kocha ciocię najbardziej na świecie?", odpowiedzi: ["Wujek!", "Oczywiście, że wujek!"] },
      pytania: [
        { nagroda: "madera", gra: "walizka", pytanie: "Spakuj walizkę na wakacje", opis: "Wybierz 6 rzeczy, które przydadzą się na ciepłej wyspie z górami.", rzeczy: [
          ["🧴", "Krem z filtrem", true], ["🥾", "Buty na szlak", true], ["👙", "Strój kąpielowy", true], ["🧥", "Kurtka od wiatru", true], ["🪪", "Dowód osobisty", true], ["📷", "Aparat", true],
          ["🛷", "Sanki", false], ["🎄", "Choinka", false], ["🌵", "Kaktus", false], ["📺", "Telewizor", false]] },
        { nagroda: "delfiny", gra: "pary", pytanie: "Kto pływa w oceanie?", opis: "Znajdź wszystkie pary morskich stworzeń.", ikony: ["🐬", "🐋", "🐢", "🐙", "🐠", "🦀"], ruchy: 18 },
        { nagroda: "tak", pytanie: "Co wujek najbardziej uwielbia w cioci?", odpowiedzi: ["Uśmiech", "Poczucie humoru", "Wszystko naraz"], poprawna: 2, podpowiedz: "Nie da się wybrać jednej rzeczy." }
      ],
      nagrody: [
        { id: "madera", pewna: true, ikona: "🌴", animacja: "deszcz", nazwa: "Wakacje na Maderze", opis: "Następny duży przystanek: 2027" },
        { id: "delfiny", ikona: "🐬", animacja: "skok", nazwa: "Rejs na delfiny", opis: "Podczas wakacji na Maderze" },
        { id: "tak", ikona: "🌅", animacja: "deszcz", nazwa: "Dzień na tak", opis: "Jeden dzień na Maderze: ciocia mówi, wujek robi" }
      ]
    }
  ],

  // Zdjęcia wrzuć do folderu "zdjecia" i wpisz np. plik: "zdjecia/01.jpg"
  rolka: [
    { plik: "", podpis: "Zaczęło się od przesunięcia w prawo" },
    { plik: "", podpis: "Nasz pierwszy wyjazd" },
    { plik: "", podpis: "Dzień, w którym wszystko poszło nie tak" },
    { plik: "", podpis: "I ten, który był idealny" },
    { plik: "", podpis: "Najlepsze dopiero przed nami" }
  ],
  sekundyNaZdjecie: 3.5,
  muzyka: "", // np. "piosenka.mp3"

  zyczenia: "[UZUPEŁNIJ] Wszystkiego najlepszego! Dziękuję Ci za każdą wspólną podróż, tę daleką i tę do sklepu po mleko. Nie mogę się doczekać kolejnych.",
  podpis: "Kocham Cię, Twój wujek"
};
