// TUTAJ ZMIENIASZ TREŚCI. Miejsca do uzupełnienia mają znacznik [UZUPEŁNIJ].
const DANE = {
  imiona: ["Bubusiu", "Martulo", "Ziutku", "Kochanie"], // używane po kolei, w formie zwrotu do niej

  // Każda część otwiera się sama o godzinie z pola "otwarcie" (rok-miesiąc-dzieńTgodzina).
  // Podgląd wszystkich części bez czekania: dopisz ?podglad na końcu adresu.
  // poprawna: numer dobrej odpowiedzi, licząc od 0
  // Nagroda z polem "zastepuje" ulepsza wcześniejszą o podanym id.
  // Po ostatniej części pojawia się rolka i życzenia.
  czesci: [
    {
      id: "dzis", tytul: "Urodziny", opis: "Prezenty na dziś",
      otwarcie: "2026-12-31T00:00",
      pewne: 2, // tyle pierwszych nagród dostanie zawsze
      ratunek: { pytanie: "Kto ma dziś urodziny?", odpowiedzi: ["Ja!", "Najlepsza osoba na świecie"] }, // każda odpowiedź jest dobra
      pytania: [
        { pytanie: "Gdzie się poznaliśmy?", odpowiedzi: ["W kolejce po pączki", "Na Tinderze", "W pociągu"], poprawna: 1, podpowiedz: "Wystarczył jeden ruch palcem w prawo." },
        { pytanie: "Co piłaś na naszym pierwszym spotkaniu?", odpowiedzi: ["Podwójne espresso", "Herbatkę z termosu", "Małe cappuccino"], poprawna: 2, podpowiedz: "Małe, z mleczną pianką." },
        { pytanie: "Co było w menu na naszej drugiej randce?", odpowiedzi: ["Pizza i wino", "Sushi i sake", "Kebab i kompot"], poprawna: 0, podpowiedz: "Pomyśl o Włoszech." }
      ],
      nagrody: [
        { id: "paczek", prog: 1, ikona: "🍩", nazwa: "Pączek z ulubionej pączkarni", opis: "Do odebrania w dniu urodzin" },
        { id: "burger", prog: 2, ikona: "🍔", nazwa: "Wyjście na burgery", opis: "Nasza ulubiona burgerownia, w dniu urodzin" },
        { id: "film", prog: 3, ikona: "🎬", nazwa: "Wieczór pod Twoje dyktando", opis: "Ty wybierasz film, muzykę i przekąski" }
      ]
    },
    {
      id: "polska", tytul: "Góry i morze", opis: "Dwa wypady po Polsce",
      otwarcie: "2026-12-31T16:00",
      pewne: 1, // tyle pierwszych nagród dostanie zawsze
      ratunek: { pytanie: "Góry czy morze?", odpowiedzi: ["Góry i morze", "Morze i góry"] }, // każda odpowiedź jest dobra
      pytania: [
        { pytanie: "Który tatrzański szczyt nazywają śpiącym rycerzem?", odpowiedzi: ["Giewont", "Rysy", "Kasprowy Wierch"], poprawna: 0, podpowiedz: "Widać go z Zakopanego, a na szczycie stoi krzyż." },
        { pytanie: "Jaki okręt-muzeum stoi w Gdyni?", odpowiedzi: ["Titanic", "Czarna Perła", "ORP Błyskawica"], poprawna: 2, podpowiedz: "Najpierw ją widać, potem słychać grzmot." },
        { pytanie: "[UZUPEŁNIJ] Dokąd pojechaliśmy na pierwszy wspólny wyjazd?", odpowiedzi: ["Zła odpowiedź", "Dobra odpowiedź", "Śmieszna odpowiedź"], poprawna: 1, podpowiedz: "Tu wpisz podpowiedź." },
        { pytanie: "[UZUPEŁNIJ] Które z nas pierwsze powiedziało „kocham”?", odpowiedzi: ["Ja", "Ty", "Kot sąsiadów"], poprawna: 0, podpowiedz: "Tu wpisz podpowiedź." }
      ],
      nagrody: [
        { id: "gdynia1", prog: 1, ikona: "🌊", nazwa: "Gdynia na 1 dzień", opis: "Spacer nad morzem i gofry" },
        { id: "zakopane1", prog: 2, ikona: "⛰️", nazwa: "Zakopane na 1 dzień", opis: "Górskie widoki i oscypek" },
        { id: "gdynia2", prog: 3, ikona: "🌊", nazwa: "Cały weekend w Gdyni", opis: "Jeden dzień zamienia się w weekend", zastepuje: "gdynia1" },
        { id: "zakopane2", prog: 4, ikona: "⛰️", nazwa: "Cały weekend w Zakopanem", opis: "Jeden dzień zamienia się w weekend", zastepuje: "zakopane1" }
      ]
    },
    {
      id: "madera", tytul: "Madera", opis: "Wielki finał",
      otwarcie: "2027-01-01T00:00",
      pewne: 1, // tyle pierwszych nagród dostanie zawsze
      ratunek: { pytanie: "Kto kocha Cię najbardziej na świecie?", odpowiedzi: ["Ty!", "Oczywiście, że Ty!"] }, // każda odpowiedź jest dobra
      pytania: [
        { pytanie: "Jak nazywa się stolica Madery?", odpowiedzi: ["Porto", "Funchal", "Faro"], poprawna: 1, podpowiedz: "Zaczyna się tak samo jak „fun”." },
        { pytanie: "Z czego robi się tradycyjną ponchę na Maderze?", odpowiedzi: ["Z wina i coli", "Z rumu, miodu i cytryny", "Z mleka i banana"], poprawna: 1, podpowiedz: "Słodkie, kwaśne i mocne." },
        { pytanie: "[UZUPEŁNIJ] Co najbardziej w Tobie uwielbiam?", odpowiedzi: ["Uśmiech", "Poczucie humoru", "Wszystko naraz"], poprawna: 2, podpowiedz: "Nie da się wybrać jednej rzeczy." }
      ],
      nagrody: [
        { id: "madera", prog: 1, ikona: "🌴", nazwa: "Wakacje na Maderze", opis: "Następny duży przystanek: 2027" },
        { id: "delfiny", prog: 2, ikona: "🐬", nazwa: "Rejs na delfiny", opis: "Podczas wakacji na Maderze" },
        { id: "tak", prog: 3, ikona: "🌅", nazwa: "Dzień na tak", opis: "Jeden dzień na Maderze w całości według Twojego planu" }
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
  podpis: "Kocham Cię"
};
