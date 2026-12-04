/* ═══ EXACT ORIGINAL DATA ═══ */
const rotation = [
  "Deoxys","Ho-oh","Diancie","Greninja (Bond Form)","Tapu-Bulu","Terrakion","Poipole",
  "Genesect","Groudon","Darkrai","Zeraora","Celesteela","Cobalion","Meloetta",
  "Tapu-Koko","Tapu-Lele","Regigigas","Latios","Nihilego","Suicune","Landorus",
  "Tapu-Fini","Zygarde","Latias","Keldeo","Buzzwole","Magearna","Azelf",
  "Tornadus","Stakataka","Heatran","Marshadow","Raikou","Cresselia","Thundurus",
  "Yveltal","Zoroark","Lugia","Solgaleo","Blacephalon","Celebi","Entei",
  "Dialga","Palkia","Xerneas","Victini","Silvally","Uxie","Mesprit",
  "Lunala","Mewtwo","Volcanion","Jirachi","Xurkitree","Kartana","Virizion"
];

const pokedexId = {
  "Deoxys":386,"Ho-oh":250,"Diancie":719,"Greninja (Bond Form)":658,"Tapu-Bulu":787,
  "Terrakion":639,"Poipole":803,"Genesect":649,"Groudon":383,"Darkrai":491,"Zeraora":807,
  "Celesteela":797,"Cobalion":638,"Meloetta":648,"Tapu-Koko":785,"Tapu-Lele":786,
  "Regigigas":486,"Latios":381,"Nihilego":793,"Suicune":245,"Landorus":645,
  "Tapu-Fini":788,"Zygarde":718,"Latias":380,"Keldeo":647,"Buzzwole":794,
  "Magearna":801,"Azelf":482,"Tornadus":641,"Stakataka":805,"Heatran":485,
  "Marshadow":802,"Raikou":243,"Cresselia":488,"Thundurus":642,"Yveltal":717,
  "Zoroark":571,"Lugia":249,"Solgaleo":791,"Blacephalon":806,"Celebi":251,
  "Entei":244,"Dialga":483,"Palkia":484,"Xerneas":716,"Victini":494,
  "Silvally":773,"Uxie":480,"Mesprit":481,"Lunala":792,"Mewtwo":150,"Volcanion":721,
  "Jirachi":385,"Xurkitree":796,"Kartana":798,"Virizion":640
};

const showdownSlug = {
  "Deoxys":"deoxys","Ho-oh":"hooh","Diancie":"diancie","Greninja (Bond Form)":"greninjaash",
  "Tapu-Bulu":"tapubulu","Terrakion":"terrakion","Poipole":"poipole","Genesect":"genesect",
  "Groudon":"groudon","Darkrai":"darkrai","Zeraora":"zeraora","Celesteela":"celesteela",
  "Cobalion":"cobalion","Meloetta":"meloetta","Tapu-Koko":"tapukoko","Tapu-Lele":"tapulele",
  "Regigigas":"regigigas","Latios":"latios","Nihilego":"nihilego","Suicune":"suicune",
  "Landorus":"landorus","Tapu-Fini":"tapufini","Zygarde":"zygarde","Latias":"latias",
  "Keldeo":"keldeo","Buzzwole":"buzzwole","Magearna":"magearna","Azelf":"azelf",
  "Tornadus":"tornadus","Stakataka":"stakataka","Heatran":"heatran","Marshadow":"marshadow",
  "Raikou":"raikou","Cresselia":"cresselia","Thundurus":"thundurus","Yveltal":"yveltal",
  "Zoroark":"zoroark","Lugia":"lugia","Solgaleo":"solgaleo","Blacephalon":"blacephalon",
  "Celebi":"celebi","Entei":"entei","Dialga":"dialga","Palkia":"palkia",
  "Xerneas":"xerneas","Victini":"victini","Silvally":"silvally","Uxie":"uxie",
  "Mesprit":"mesprit","Lunala":"lunala","Mewtwo":"mewtwo","Volcanion":"volcanion",
  "Jirachi":"jirachi","Xurkitree":"xurkitree","Kartana":"kartana","Virizion":"virizion"
};

const pokemonTypes = {
  "Deoxys":["Psychic"],"Ho-oh":["Fire","Flying"],"Diancie":["Rock","Fairy"],
  "Greninja (Bond Form)":["Water","Dark"],"Tapu-Bulu":["Grass","Fairy"],"Terrakion":["Rock","Fighting"],
  "Poipole":["Poison"],"Genesect":["Bug","Steel"],"Groudon":["Ground"],"Darkrai":["Dark"],
  "Zeraora":["Electric"],"Celesteela":["Steel","Flying"],"Cobalion":["Steel","Fighting"],
  "Meloetta":["Normal","Psychic"],"Tapu-Koko":["Electric","Fairy"],"Tapu-Lele":["Psychic","Fairy"],
  "Regigigas":["Normal"],"Latios":["Dragon","Psychic"],"Nihilego":["Rock","Poison"],
  "Suicune":["Water"],"Landorus":["Ground","Flying"],"Tapu-Fini":["Water","Fairy"],
  "Zygarde":["Dragon","Ground"],"Latias":["Dragon","Psychic"],"Keldeo":["Water","Fighting"],
  "Buzzwole":["Bug","Fighting"],"Magearna":["Steel","Fairy"],"Azelf":["Psychic"],
  "Tornadus":["Flying"],"Stakataka":["Rock","Steel"],"Heatran":["Fire","Steel"],
  "Marshadow":["Fighting","Ghost"],"Raikou":["Electric"],"Cresselia":["Psychic"],
  "Thundurus":["Electric","Flying"],"Yveltal":["Dark","Flying"],"Zoroark":["Dark"],
  "Lugia":["Psychic","Flying"],"Solgaleo":["Psychic","Steel"],"Blacephalon":["Fire","Ghost"],
  "Celebi":["Psychic","Grass"],"Entei":["Fire"],"Dialga":["Steel","Dragon"],
  "Palkia":["Water","Dragon"],"Xerneas":["Fairy"],"Victini":["Psychic","Fire"],
  "Silvally":["Normal"],"Uxie":["Psychic"],"Mesprit":["Psychic"],"Lunala":["Psychic","Ghost"],
  "Mewtwo":["Psychic"],"Volcanion":["Fire","Water"],"Jirachi":["Steel","Psychic"],
  "Xurkitree":["Electric"],"Kartana":["Grass","Steel"],"Virizion":["Grass","Fighting"]
};

/* Co-rotating items per capsule day (from the community rotation sheet) */
const CO_CAT = {
  team:      { label: "Universal support", c: "#e8433a" },
  support:   { label: "Support",           c: "#e5a52b" },
  exclusive: { label: "Monthly exclusive", c: "#2fb26a" },
  gears:     { label: "Gears",             c: "#7d4bc4" }
};
const capsuleTier = {
  "Regigigas":"support","Zygarde":"support","Mewtwo":"support","Volcanion":"support",
  "Latios":"team","Latias":"team","Cresselia":"team","Celebi":"team","Victini":"team","Mesprit":"team"
};
const coRotation = {
  "Deoxys":[["exclusive","F.Zygarde / D.Dialga"]],
  "Ho-oh":[["exclusive","F.Zygarde / D.Dialga"]],
  "Diancie":[["exclusive","CorviKnight"]],
  "Greninja (Bond Form)":[["exclusive","CorviKnight"]],
  "Tapu-Bulu":[["exclusive","Eternatus Dyna"]],
  "Terrakion":[["exclusive","Eternatus Dyna"]],
  "Genesect":[["exclusive","C.Arc / D.Hooh"]],
  "Groudon":[["exclusive","C.Arc / D.Hooh"]],
  "Darkrai":[["exclusive","Melmetal"]],
  "Zeraora":[["exclusive","Melmetal"]],
  "Meloetta":[["exclusive","Armorouge / Ceruledge"]],
  "Tapu-Koko":[["exclusive","Sword"],["gears","Doyen / Eternity"]],
  "Tapu-Lele":[["exclusive","Sword"],["gears","Doyen / Eternity"]],
  "Regigigas":[["exclusive","Shield"],["gears","Mars / Thunder"]],
  "Latios":[["exclusive","Shield"],["gears","Mars / Thunder"]],
  "Nihilego":[["exclusive","Reshi Zek Ashachu"],["gears","Endless / Origin"]],
  "Suicune":[["exclusive","Reshi Zek Ashachu"],["gears","Endless / Origin"]],
  "Landorus":[["exclusive","Urshifu"],["gears","Regigigas / Hooh"]],
  "Buzzwole":[["exclusive","BNW"]],
  "Magearna":[["exclusive","BNW"]],
  "Azelf":[["exclusive","Rayquaza OL Stickers"]],
  "Tornadus":[["exclusive","F.Zygarde / D.Dialga"]],
  "Stakataka":[["exclusive","F.Zygarde / D.Dialga"]],
  "Heatran":[["exclusive","CorviKnight"]],
  "Marshadow":[["exclusive","CorviKnight"]],
  "Raikou":[["exclusive","Eternatus Dyna"]],
  "Cresselia":[["exclusive","Eternatus Dyna"]],
  "Yveltal":[["exclusive","C.Arc / D.Hooh"]],
  "Zoroark":[["exclusive","C.Arc / D.Hooh"]],
  "Lugia":[["exclusive","Melmetal"]],
  "Solgaleo":[["exclusive","Melmetal"]],
  "Entei":[["exclusive","Armorouge / Ceruledge"]],
  "Dialga":[["exclusive","Sword"],["gears","Doyen / Eternity"]],
  "Palkia":[["exclusive","Sword"],["gears","Doyen / Eternity"]],
  "Xerneas":[["exclusive","Shield"],["gears","Mars / Thunder"]],
  "Victini":[["exclusive","Shield"],["gears","Mars / Thunder"]],
  "Silvally":[["gears","Endless / Origin"]],
  "Uxie":[["gears","Endless / Origin"]],
  "Mesprit":[["exclusive","Urshifu"],["exclusive","Phermosa / Guzzlord OL Stickers"],["gears","Regigigas / Hooh"]],
  "Xurkitree":[["exclusive","BNW"]],
  "Kartana":[["exclusive","BNW"]]
};
/* Abbreviation -> the real Pokemon it means (dex id drives the 3D render) */
const HAPPY = {
  "F.Zygarde / D.Dialga": [["Flare Zygarde", 718], ["Primal Dialga", 483]],
  "CorviKnight": [["Corviknight", 823]],
  "Eternatus Dyna": [["Eternatus Dynamax", 890]],
  "C.Arc / D.Hooh": [["Creator Arceus", 493], ["Dark Ho-oh", 250]],
  "Melmetal": [["Melmetal", 809]],
  "Armorouge / Ceruledge": [["Armarouge", 936], ["Ceruledge", 937]],
  "Sword": [["Zacian · Crowned Sword", 10188]],
  "Shield": [["Zamazenta · Crowned Shield", 10189]],
  "Reshi Zek Ashachu": [["Reshiram", 643], ["Zekrom", 644], ["Ash Pikachu", 25]],
  "Urshifu": [["Urshifu", 892]],
  "BNW": [["Black Kyurem", 10022], ["White Kyurem", 10023]],
  "Rayquaza OL Stickers": [["Rayquaza · Ovl Stickers", 384]],
  "Phermosa / Guzzlord OL Stickers": [["Pheromosa · Ovl Stickers", 795], ["Guzzlord · Ovl Stickers", 799]]
};
/* Form art PokeAPI doesn't carry */
const HAPPY_ART = {
  "Flare Zygarde": "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e8ddc4da-23dd-4502-b65b-378c9cfe5efa/dfrnrd6-3552058d-515b-45b3-b616-768b3d1db6c1.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9lOGRkYzRkYS0yM2RkLTQ1MDItYjY1Yi0zNzhjOWNmZTVlZmEvZGZybnJkNi0zNTUyMDU4ZC01MTViLTQ1YjMtYjYxNi03NjhiM2QxZGI2YzEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.qEoMAa9OqTzZxLkmbaLMihts18QepScdjHoqv400hOE",
  "Primal Dialga": "https://archives.bulbagarden.net/media/upload/7/7a/Primal_Dialga_art.png",
  "Dark Ho-oh": "data:image/png;base64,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",
  "Ash Pikachu": "https://img.pokemondb.net/sprites/home/normal/pikachu-original-cap.png"
};
function dexSprite(id) { return id ? ART_3D + id + ".png" : BLANK; }
const GEARS = {"Hooh": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], "Eternity": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], "Mars": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], "Thunder": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], "Origin": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], "Doyen": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], "Endless": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], "Regigigas": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwQDAwQEBAQFBQQFBwsHBwYGBw4KCggLEA4RERAOEA8SFBoWEhMYEw8QFh8XGBsbHR0dERYgIh8cIhocHRz/2wBDAQUFBQcGBw0HBw0cEhASHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBz/wAARCAB4AHgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5K+JnxO1f4oeMb/X9XuZJPOlbyIWYlYY8/KoH0rP0nxAbJlIONtc/e2MlqFOPlI61XQnr2FONZwOOrTVTc9v0T4qTadDtWQgn3qbUfitPefelNeHpI54q7Asjg+1S8TZ3ZyywkGrHoNz41lnJYyEZqtF4taJ87+a4VmcnvTfMcdaUsW2VHCwjsenSeP5pIgnmHgVmyeLpWOQx61xdrBd3kixW8Ek0h6JGpYn8q6uz+GXjK7QSJ4e1DyzzuaBgKzWJ5TSWHUuhLJ4quJk2ljg1lT3T3DnIzV+XwLr9idtxYyqw/hIII/CtLRvClzfN5XlMtwP4GHJrlxOYckbt6HXhcEpOyRh6faNPcxRgE72AqXxFpUlhqEkQBwADXufw6+Cmq+I7g3UEKCO0cFw5wT64qL4m+AGtvEFwqx/wjjFeDLO4+2Svoe7HLFycvU+dG3RtkjAFbmi66bKVGBwQc1sa74Sl0yEyToULfdUjk1xE0bQN7Zr6DB5gqqvFni43Acm6Pe/D/j+eymtNY0qX7Lrdgd8csZx5gHVHHcGivIdAvHjlHzGivWSjLVnjRlUpe7F6FzU9D/0aPcvylBz+FczF4XvtRvY7XT7SW4uH+7FEpZm+gr2m50pZLOH5eNi5H4UeEtUvfAniGHWtPhhe4iUrskGVYGvOqS5dT0pHii6RPbTvBPC8U8bFXRxgqfQiuq8O+GXvY7o7D8iZ6V6NFoNx4+8QX2o3aJHf3chkIUYUn0FeyfCr4XWwl1GPU4pEiWE7tq85r5fH5vGm3BPU8qti7S5UfJNjbWunNeC808XYkhaOPcxXynPR+OuK9N8G/s+NcaRaeJPGN7/ZWiXA3wQKM3N2P9kdh7mum1z4W+ULm6ZGSzjZtrMMFhmvoGx8I6Z8Tf2fbKyurhrK80yJ1t7wZ3Qlf4T/ALJFFLN41UlF2O7LK0MRO0unQ8FuPif4d8BoLDwnptppiJ8rPHGJriT3Zz0/CnaL8cdVuLoTO2rXMYPIEgArwy8tjaXM8DYLwyNGxHQkHrXYeAodQuJDDY273MzniKOMu2PoK9f6jCcOacmz6WGIUfdjFJH094f+IXhnxuUtNZsJI58YQXUeGJ/2XHf61vp8IdN1SJNQ0pxJBuwsoXDxsP4WFch4N8B+Np4Fku4LbRbE/euNRRVZR6hTyTX0Z4b8Q2Wm2UGl2En22RBiS6ZQolb1wK+VzODw0nHn919Nz0PdqQ56cfeX5HO+F/h5fQzII2e1lDDzgOFkX/GoPiF8Ore0u7jWblPNTaBHEB1PvXqsvii20y/ht7uWNZHCjA6ljWJ478XqltPa2EkRvogG2SAHI9q8adLBxw0pe0fOmcsMRWdRaaHwX8SNLnu7iaaSJh1AG3hRXgmr2bRSMCjDHtX138Q/i1qot5LX7PZLIrHLmBd30r5r8S+M9Q1B3WVbfBP8MQFfRZHUqci00Lx6i4+9ochpTGKYZzxRRDfSSzYbbj2GKK+6o1Hyq58lWpJzdj6QhsFuLS1P3W8tfx4FOg8N290+WmEYB5z2rft7MS6fakDDCJce/Aqs1tzkDDjqPWuLERck0ma1E7HeeAfh1ZX95bxwX6G4dhtCjnNfWfh3wVY6ZZRrIiTXGza8uPvV4z+zn4YHlXOvXEfCnyoM+v8AEa+hdNuluLbcowOf515mDyimqjq1lzNnNhKEFJyluzk/Enw90DUbVhdwgRL0UYArz/4dWejmw8Q6JZ3UbW/2l/Jj3AkptwSPbNeh/EXV4bHw3qNwZRG8FvJIpPrjA/WviT4X+M2sPEEDET/axq0cYKqdmxxhwx7A5rzcXl0a9ecKK5VFdOrOmDhQrRlTitd2eO/Enw8NC8b6zZBwR5xKjHUmvpjw1aS/CHwhoGmaOttHr9/ALvUL1owzqG5CD8K8s+N2kwt8bre22/JcXUYKjuC4r074r60mjarql4EBaIpbW6npkDA/Kt6lWrLD0qUN5aH0dCEFVlOey1Gal4iDOb7XtVY8bi91Jx+C9K2fAnji51DxJZx6ZEhtYjvbzR99f7x9B6V8z67qDap5tvdS/aZ2/wBa78hR1wPSvrP9mbwHDZaNa395l7q6AuW8w5IjHEa/TvXRLIadO3tnzTf4B/a86sWqa5YfmemXXw+1HV9XttWnIMjyByofBRe3H0rn/iB8LPEWqa3Je6VKFUgYLNjGK9ujtmF0JBL8hOdteNfHP4uJ4dI8N6ZMBqVyo+0TA/6lD2+pqVwthas7W1OF5hKn7z2Pmj4l/Dy7uhfytewPd2a4lEByrn2NfKOql455I5OHRiCDX2st2GUROcwuNp+hr5Z+L3hptC16WRV/cynIPrXpf2THA2jDY4JZk8Q9Tzy3k/ekg0VHbnaxBortpuyMHqz7PseLC2/65L/IVJJAJjkcNUemuJNNtCDyIkyPwFWBwaU0avU+k/h9r1noulWcFum20uoAYwf4Zl++D9etdv4c8QQRwXMNxKqyRsWA/wBk818+6BNKvh6Ek/fkLxnP3GHf8a0tH1C8/t0m4LiWVdrBuhHtW9BXXLLRnJiISh+8p6mr8fPEUU3g3WltHLiSFIs9MEuK+fvhlZPHot/OQS0us2pJx1AYV6z8W7Z5fB1wmDmeaNVX+/g5OK5jwn4bhXxFo1mbiWPfdQypAp+Sb+9kdyKwjRjTdST63/I2hFypwfU4X41qF/ad8P2yjh7uHj6kV33xT8MWXia+v7W+aRbdPOuWMZxyo4rjvjPaGT9q7w9tXlL23/Imu2+KF7qNpeakmnWAu2lSRJtz7RDGWOXyfSvHwtNPE0E+l2exiJtUKjXkjxP4f+Bo9dhjnuXdoHmWGIA8uc4yfwr7X8MzpaWshtokRFfyVx/cjG0D86+d/hHHDFpfh9lAZV3ScdCQDzXrukXdzbWlvhyMjcw7ZJzX0GEpOtipSf2UePj6zpUIxj1O58UfEJ/DOgzXEXzXsn7uCNucue/0HWvlTxDC9/dTXt07XF1OxaaVuSWPevUvFNxNr2pO68QWw2RqehPc15trFwkMk0aLvdQd4zhU+p7V7kKVOkueR48q9WraC1M231WOC1KzyYaPgerVxXxgtbfV/B8WqzfuREfLy3Vm7AetRalqJnkYQPu/6ajoP93/ABqn8fb2S48PeFraPEdlb2ybI16FiPmY+pJry8fVlON0rR/M6adKFN2bvL8jwCMfNRToRlj60V5sNjtTPrvTLkLY2zJ1Ea5H4CtaKVZQGHXvXCadqYFrbDd0RefwFdDZXgZgUbrjIrSZrF3PcPDdvJd+HtLt4I98sjPx269T7V1y6PPpUEZt7gSueEWVAw9yD1Arf8C+GrLR/C8EsTGS4mhV2dzyAedq1mTarFc3t9bQuHktk/fOp4Uk4CD6dTXPGbxlWMY6RidF44am76yZ5/4o0641OG4vdRnklkVDDBHEvyp36dh71m3K3WnPp+r2KKdQ04rNGCMhsDkfiK9Qs7SO485JZBFFKjR7z6kYFcJqkSWNjeG4vFtryxVVjgkHExzg/pXfjIxglFLQxwc3K7keD+I/FkmvfGi08V3dm6JFdxTeSpywVOoroPiHcXnxO1l10hbqw0JtyzSynabgFs4xW1L8ONRm8RDVx9he3J3GIPjcCK6VdCurjStUvTPawx6aMGBWyW+npXnVadKnKNV6W2O+DlJOC6nG2Vzb+B7LTooIpGt4G2MqDLbSME16BY+MdN1Szj+zXC7SoG5ec+1cxpmlrquowJKWEZjeRmHVV2Hn2rxzxHoi6HNZR2NxcxShSXkSQqx9zivVwdGrrUouzfc8jMJ0nJUqy0XVHot9qOo6H4t1F7vWGuLC6T9xpcWDMD64/hHua43xl/bkckSalbC00+b95BFEDsb/AH27t9a8tsPEt/4H8X/2tC7XUu7Li4Yt5inqCTX1V4Z8TaF8TvDgPkLNBLxLaSj5o29j/UV5OZZhjMBiI1K0ean1t0PQwWFwmKw7p0nyz7nz/jH0pPjBC114Q0OdUyVjC8D0Ney+JvgPc2luL3Rb+N4mP/Hrdna6+wbvXO3HgTVLXw/PFrU0Mudy21uhDeTxnk+9ehWzjB42jFUp6voeO8rxWHk5Sjoup8k2Cr9o+fpnmirOpW32DVrqDrsc0VjTslqapXVz06y1fZHEN3yhR/Kuq0nWAGUh/TmvH5NSNuY0JxwMVs6NruyXaTVVUa03dH1bF8W9Ql06G1glcSRxiMOT0HsK9L8A28S+D1vXkzcXtwzMp6kD/wCvXyXpOpiTb83Xoa+pPBWo2tz4c01IJv30MeyWJhghuuR65rXBQXPoTWk7XZ1M0jPNAp+4G3Y+lN1fQLfxPYMZh513ED5nGGdezD3FJHmSUnsFpTJIizJFO0EjgBZU6ofWvRq0lNGNKbi7o8W17w00etQWVteTrE+zD7yMZPpVzSPhvdDUfL+1zS723PAjkK+O7n0FdrrMEWoeMbVCArOsO90GN7Z5bHYmuhu7uWzuLu3jiiisQB5e05kc9957iuGOG53aWx3TxPJG63OO18Po6Lp1nHC9ncRN9su84ct2VR/drwfxHM1/P5g5MY8vPuK9g8S3rzO4BO7off2Fec3um7XlVkwH/eA/WvVppU0lE8Wu3Ud2eO61oU2r3scMO1ZSCct04r0D4XXF94LtNS0+/CT2N0A8fln54pB3B7cVWa0RdYhjz+8wxAHpitm3tSWAI5qK1ONVOM1dG2HTUb7M66D4g+Ir94rN2F3Hu2xIy5c+2RWb4s8UarNpl5Z2lrHFqJzGvnEgRHuT6mvRfg/4OWe9bWrmPMdsdsII6v6/hR8XvB629+us28eIbn5Zsdn9fxr5WFDL4Y72UY2ffzPfnLEzwnvS0PjRvhdrksss811bM7kszFjkmivbbu38uOTj+E0V9D9Upo8pNnzLrLgKhHBCj+VU7DU2RwrNg9jRqUrMitnjAFYxOGyO1cNZFUtD1fQtbKbQW49691+G/jIJIkMz4B4Bz1FfKtlrUQgtYkh8uaMESSFs+Z6cdq7nw9r7QSxMshUAjn0rGnNwldGko8ysfcun69jbtYSq44IPOa1bTVLWecG48xYx94Ac/SvnfSPHMEF2sK3TTwrtK3AG0k46EV6jpPiS11HDm7gDDsRg16kMVCS10Of2bi7o2fEusWsHi+wu7WNzAkaDBXGSDUt5qMl0roscnzHO7HSszWFtdWtY1juLdbhGyG3VYsbiRLeNJnheQDBZX4NKNWCk9SprmijJktMyF5oJGK8gY61yuvQTbzIyFHYcZ6D8K9IkAlHJiHod9c7rkWngq1/dqip0SL5matXVgle5h7M8o0/Tw2tRnBZmVizY5X611+l6BJf6hBaRqN8zhQfSm6frUNxqg07T7NYLeQMZHfmSTHTJ9K6GO3KMGQlWU5BHUVCqOpF8pvTjy7o9z0rSodE06CxgGI4Vxn1Pc0zWNLh1rTLixnAKTKR06Hsa5LwFruoX169hdS+bEkZcFvvAj3rN+JXibUdNvhp1vN5MJjDkpwxz718R/Z1f677Pm97e59H9Zp+w5raHjfiXTH02e8tZR+8hLKT60VX1q5zBO8jknaSSTz0or7xXikpbnzujd0fOXxQ+HWq+CL+Vfs8s+ju5NveIuVZTyAcdCK813EHnNFFeXPXc6nBIcGxyM5ra0zVjEyh2wR3oorFpEpHdaN4jji2gyrt9z0rvNK8T2rgD7WikdDvoopWHZHV2fiazOD9uiVx/00HNb9t4nsHT/kIQhvTzBRRVpD5UT/8ACS2R/wCYlD/39FVrnWNNulIbULct2PmCiijlDlQzw9qemR63E0l/bLtVvmMgx0rtD4k0bvqdoGH/AE1FFFddF2WhEkjtfCfi/QbXw/fy2WqaYNa3YAlmUZX2rE+JHi3QLvwzZTXuqaadb34YQzAkL74oory1FfW+brc7b/ubeR4Y0tx44uJNL0Xe9uSFur4DEcEZ6kHucdhRRRXqzqSucsIJI//Z", "data:image/jpeg;base64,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"]};
function gsrc(n, i) { return (GEARS[n] || [])[i] || ""; }
function gnames(row) { return row.label.split(" / ").map(function (s) { return s.trim(); }); }
function gearPair(row, size) { var names = gnames(row); var icons = names.map(function (n) { return '<img src="' + gsrc(n, 0) + '" alt="' + n + '" style="width:' + size + 'px;height:' + size + 'px">'; }).join(""); if (names.indexOf("Endless") !== -1 && names.indexOf("Origin") !== -1) { icons += '<img src="' + dexSprite(1018) + '" alt="Archaludon" loading="eager" decoding="async" style="width:' + size + 'px;height:' + size + 'px;object-fit:contain;flex-shrink:0;transform:translateY(-42px)">'; } return '<span class="gpair">' + icons + '</span>'; }
function gearEmblems(rows) { const g = rows.find(function (r) { return r.cat === "gears"; }); return g ? gearPair(g, 22) : ""; }
function ensureOv() {
  let o = document.getElementById("gearOv");
  if (!o) { o = document.createElement("div"); o.id = "gearOv"; o.className = "gov"; o.innerHTML = '<div class="gov-bg"></div><div class="gov-panel" id="govPanel"></div>'; document.body.appendChild(o); o.querySelector(".gov-bg").addEventListener("click", closeGear); o.addEventListener("click", function (e) { if (e.target.closest(".gov-x")) closeGear(); }); }
  return o;
}
function closeGear() { document.getElementById("gearOv").classList.remove("open"); }
function openGear(row, w, ms) { const o = ensureOv(); document.getElementById("govPanel").innerHTML = govHTML(row, w, new Date(ms)); o.classList.add("open"); govInit(); }
function dlabel(d) { return DOW[d.getDay()] + " " + d.getDate() + " " + MON[d.getMonth()]; }

function govHTML(row, w, d) { const ns = gnames(row);
  return '<button class="gov-x" type="button">\u2715</button><div class="c-wrap"><div class="c-k">GEAR EXCHANGE \u2014 ' + dlabel(d).toUpperCase() + '</div><h2 class="c-t">Rotates with<br>' + w + '</h2>' +
    ns.map(function (n, si) { return '<div class="c-set"><div class="c-sh"><span class="c-n">0' + (si + 1) + '</span><span class="c-name">' + n.toUpperCase() + '</span></div><div class="c-grid">' + [0, 1, 2].map(function (i) { return '<div class="c-cell"><img src="' + gsrc(n, i) + '" alt=""><small>PIECE 0' + (i + 1) + '</small></div>'; }).join("") + '</div></div>'; }).join("") + '</div>'; }
function govInit() {}
/* One row per entry: paired mons (Black + White Kyurem) stay together */
function happyRows(name) {
  return (coRotation[name] || []).map(([cat, label]) => {
    const mons = HAPPY[label];
    return {
      cat: cat, label: label,
      title: mons ? mons.map(m => m[0]).join(" & ") : label,
      mons: mons ? mons.map(([mon, id]) => ({ title: mon, id: id, art: HAPPY_ART[mon] || null })) : []
    };
  });
}
function happySprites(row, size) {
  if (row.cat === "gears") return gearPair(row, size);
  if (!row.mons.length) return `<i style="width:${size}px;height:${size}px;flex-shrink:0;display:grid;place-items:center;border-radius:50%;background:${CO_CAT[row.cat].c}14;border:1px solid ${CO_CAT[row.cat].c}40"><span style="width:${Math.max(7, Math.round(size / 4.5))}px;height:${Math.max(7, Math.round(size / 4.5))}px;border-radius:50%;background:${CO_CAT[row.cat].c}"></span></i>`;
  const w = row.mons.length > 2 ? Math.round(size * 0.78) : size;
  return '<span style="display:flex;align-items:center;gap:1px;flex-shrink:0">' + row.mons.map(m =>
    `<img src="${m.art || dexSprite(m.id)}" alt="" loading="lazy" style="width:${w}px;height:${w}px;object-fit:contain">`).join("") + '</span>';
}

const natureMap = {
  "Ho-oh":"Cheerful or Stubborn","Dialga":"Modest or Timid","Palkia":"Timid or Modest",
  "Celebi":"Timid or Cheerful","Zygarde":"Cheerful or Stubborn","Tornadus":"Timid",
  "Regigigas":"Cheerful or Stubborn","Deoxys":"Modest or Timid","Groudon":"Cheerful or Stubborn",
  "Tapu-Lele":"Timid","Lunala":"Modest or Timid"
};

const typeChart = {
  Normal:{weak:["Fighting"],resist:[],immune:["Ghost"]},
  Fire:{weak:["Water","Ground","Rock"],resist:["Fire","Grass","Ice","Bug","Steel","Fairy"],immune:[]},
  Water:{weak:["Electric","Grass"],resist:["Fire","Water","Ice","Steel"],immune:[]},
  Electric:{weak:["Ground"],resist:["Electric","Flying","Steel"],immune:[]},
  Grass:{weak:["Fire","Ice","Poison","Flying","Bug"],resist:["Water","Electric","Grass","Ground"],immune:[]},
  Ice:{weak:["Fire","Fighting","Rock","Steel"],resist:["Ice"],immune:[]},
  Fighting:{weak:["Flying","Psychic","Fairy"],resist:["Bug","Rock","Dark"],immune:[]},
  Poison:{weak:["Ground","Psychic"],resist:["Grass","Fighting","Poison","Bug","Fairy"],immune:[]},
  Ground:{weak:["Water","Grass","Ice"],resist:["Poison","Rock"],immune:["Electric"]},
  Flying:{weak:["Electric","Ice","Rock"],resist:["Grass","Fighting","Bug"],immune:["Ground"]},
  Psychic:{weak:["Bug","Ghost","Dark"],resist:["Fighting","Psychic"],immune:[]},
  Bug:{weak:["Fire","Flying","Rock"],resist:["Grass","Fighting","Ground"],immune:[]},
  Rock:{weak:["Water","Grass","Fighting","Ground","Steel"],resist:["Normal","Fire","Poison","Flying"],immune:[]},
  Ghost:{weak:["Ghost","Dark"],resist:["Poison","Bug"],immune:["Normal","Fighting"]},
  Dragon:{weak:["Ice","Dragon","Fairy"],resist:["Fire","Water","Electric","Grass"],immune:[]},
  Dark:{weak:["Fighting","Bug","Fairy"],resist:["Ghost","Dark"],immune:["Psychic"]},
  Steel:{weak:["Fire","Fighting","Ground"],resist:["Normal","Grass","Ice","Flying","Psychic","Bug","Rock","Dragon","Steel","Fairy"],immune:["Poison"]},
  Fairy:{weak:["Poison","Steel"],resist:["Fighting","Bug","Dark"],immune:["Dragon"]}
};

const typeColors = {
  Normal:'#A8A878',Fire:'#F08030',Water:'#6890F0',Electric:'#F8D030',Grass:'#78C850',
  Ice:'#98D8D8',Fighting:'#C03028',Poison:'#A040A0',Ground:'#E0C068',Flying:'#A890F0',
  Psychic:'#F85888',Bug:'#A8B820',Rock:'#B8A038',Ghost:'#705898',Dragon:'#7038F8',
  Dark:'#705848',Steel:'#B8B8D0',Fairy:'#EE99AC'
};

const DAILY_EVENTS = [
  { id: 'reset', name: 'Day Reset', icon: '🌅', desc: 'Daily quests & activity reset', h: 5, m: 0, dur: 1, dow: null },
  { id: 'vit1', name: 'Vit Gift (Noon)', icon: '⚡', desc: 'Pikachu friendship vit · 12–14', h: 12, m: 0, dur: 120, dow: null },
  { id: 'vit2', name: 'Vit Gift (Evening)', icon: '⚡', desc: 'Pikachu friendship vit · 18–20', h: 18, m: 0, dur: 120, dow: null },
  { id: 'wb', name: 'World Boss', icon: '🐉', desc: 'Server boss · shards + diamonds', h: 20, m: 0, dur: 30, dow: null },
  { id: 'riot', name: 'Monster Riot', icon: '🔥', desc: 'High diamond / resource event', h: 21, m: 0, dur: 30, dow: null },
  { id: 'vit3', name: 'Vit Gift (Night)', icon: '⚡', desc: 'Pikachu friendship vit · 21–22', h: 21, m: 0, dur: 60, dow: null },
  { id: 'guild', name: 'Guild War', icon: '⚔️', desc: 'Saturday guild battles', h: 19, m: 30, dur: 90, dow: 6 },
];




/* ═══ EXACT ORIGINAL WEATHER ENGINE ═══ */
/* ---- inlined weather-engine ---- */
// Live Poke Weather feed — scrapes the public schedule through CORS proxies.
const WMETA = {
  'Mưa lớn':    { en: 'Heavy Rain',   c: '#3f8fd0' },
  'Mưa giông':  { en: 'Rainstorm',    c: '#9277e8' },
  'Mưa':        { en: 'Rain',         c: '#5aa7d8' },
  'Tuyết nhiều':{ en: 'Snow',         c: '#7fc0e0' },
  'Bão tuyết':  { en: 'Blizzard',     c: '#6ad0e8' },
  'Tuyết':      { en: 'Slight Snow', c: '#a9dcea' },
  'Sương mù':   { en: 'Fog',          c: '#9aa5b1' },
  'Bão cát':    { en: 'Sandstorm',    c: '#d8a552' },
  'Trời đẹp':   { en: 'Clear',        c: '#e6cf5c' }
};
const ICON = id => 'https://cdn-icons-png.magnific.com/128/8047/' + id + '.png';
const WICON = {
  'Mưa': ICON(8047141), 'Mưa lớn': ICON(8047161), 'Mưa giông': ICON(8047131),
  'Tuyết': ICON(8047134), 'Tuyết nhiều': ICON(8047149), 'Bão tuyết': ICON(8047158),
  'Sương mù': ICON(8047126), 'Bão cát': ICON(8047202), 'Trời đẹp': ICON(8047103)
};

/* Spawns per weather type — fixed in the game (same every day). [common, premium]. All 9 types (from thangtinshop). */
const WX_SPAWNS = {
  'Mưa lớn':     [['jolteon'], ['kartana', 'froakie']],
  'Sương mù':    [[], ['latias', 'latios']],
  'Bão cát':     [['rockruff'], ['entei', 'regirock', 'beldum']],
  'Bão tuyết':   [['moltres'], ['yveltal', 'articuno']],
  'Tuyết':       [['shelmet'], ['registeel']],
  'Tuyết nhiều': [[], ['regice', 'kyurem']],
  'Trời đẹp':    [[], []],
  'Mưa':         [['phione'], ['shaymin-land']],
  'Mưa giông':   [['zapdos'], ['phione', 'lugia']]
};
const WORDER = ['Mưa','Mưa lớn','Mưa giông','Tuyết','Tuyết nhiều','Bão tuyết','Sương mù','Bão cát','Trời đẹp'];

const EVENT_RE = /(Mưa lớn|Mưa giông|Mưa|Tuyết nhiều|Bão tuyết|Tuyết|Sương mù|Bão cát|Trời đẹp)\s*[:*\s]*(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/g;
const FA_TYPE = {
  'fa-cloud-rain': 'Mưa', 'fa-cloud-showers-heavy': 'Mưa lớn', 'fa-thunderstorm': 'Mưa giông',
  'fa-snowflake': 'Tuyết', 'fa-snowflakes': 'Tuyết nhiều', 'fa-snow-blowing': 'Bão tuyết',
  'fa-fog': 'Sương mù', 'fa-tornado': 'Bão cát', 'fa-sun-cloud': 'Trời đẹp'
};
const BASE = 'https://thangtinshop.com';
const NATIVE = typeof window !== 'undefined' && (
  !!window.Capacitor || !!window.cordova || /^(capacitor|ionic|file):$/.test(window.location.protocol)
);
const PROXIES = [].concat(
  NATIVE ? [{ url: u => u, kind: 'html' }] : [],
  [
    { url: u => 'https://api.cors.lol/?url=' + encodeURIComponent(u), kind: 'html' },
    { url: u => 'https://proxy.cors.sh/' + u, kind: 'html' },
    { url: u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u), kind: 'html' },
    { url: u => 'https://api.codetabs.com/v1/proxy/?quest=' + encodeURIComponent(u), kind: 'html' },
    { url: u => 'https://r.jina.ai/' + u, kind: 'text' }
  ]
);
const PROXY_TIMEOUT = 9000;

const pad = n => (n < 10 ? '0' + n : '' + n);
function vnMs(dmy, hm) {
  const [d, m, y] = dmy.split('-').map(Number);
  const [H, M] = hm.split(':').map(Number);
  return Date.UTC(y, m - 1, d, H - 8, M, 0, 0);
}
function dayStartMs(dmy) {
  const [d, m, y] = dmy.split('-').map(Number);
  return Date.UTC(y, m - 1, d, -8, 0, 0, 0);
}
function typeOfBlock(el) {
  const i = el.querySelector('i[class*="fa-"]');
  if (i) { const hit = Array.prototype.find.call(i.classList, c => FA_TYPE[c]); if (hit) return FA_TYPE[hit]; }
  const label = ((el.querySelector('strong') || {}).textContent || '').replace(/[:\s]+$/, '').trim();
  return WMETA[label] ? label : null;
}
const absUrl = s => (s.startsWith('http') ? s : BASE + s);

class WeatherFeed {
  constructor(onChange) {
    this.onChange = onChange || (() => {});
    this.days = [];
    this.loading = true;
    this.error = null;
    this.lastSync = 0;
    this.fetching = false;
    this.spawnCache = {};
    try { const sc = JSON.parse(localStorage.getItem("ph_wx_spawns") || "{}"); if (sc && typeof sc === "object") this.spawnCache = sc; } catch (e) {}
    this.spawnTry = {};
    // Spawns are fixed per weather type (same list every day) — cache by type so every event shows its list instantly
    this.typeSpawns = {};
    try { const ts = JSON.parse(localStorage.getItem("ph_wx_typespawns") || "{}"); if (ts && typeof ts === "object") this.typeSpawns = ts; } catch (e) {}
    // Built-in lists (fixed per weather type) so spawns show instantly even on the very first launch
    const mon = n => ({ name: n, img: BASE + '/images/pokemon/' + n + '.gif', img3d: 'https://img.pokemondb.net/sprites/home/normal/' + n + '.png' });
    Object.keys(WX_SPAWNS).forEach(vi => { if (!this.typeSpawns[vi]) this.typeSpawns[vi] = { normal: WX_SPAWNS[vi][0].map(mon), premium: WX_SPAWNS[vi][1].map(mon), at: 0 }; });
    Object.keys(this.spawnCache).forEach(k => this.learnTypes(this.spawnCache[k]));
    this.monthCache = {};
    this.monthLoading = false;
    this.monthError = null;
    this.month = 0;
    this.notified = {};
    this.goodProxy = null;
    this.started = false;
    this.typeCache = {}; this.typeAt = {};
    try {
      const mc = JSON.parse(localStorage.getItem("ph_wx_months2") || "{}");
      Object.keys(mc).forEach(k => { if (mc[k] && mc[k].s) { this.typeCache[k] = mc[k].s; this.typeAt[k] = mc[k].at || 0; } });
    } catch (e) {}
  }

  saveMonths() {
    try {
      const keys = Object.keys(this.typeCache).filter(k => Object.keys(this.typeCache[k] || {}).length > 0)
        .sort((a, b) => { const [ay, am] = a.split("-").map(Number), [by, bm] = b.split("-").map(Number); return (by * 12 + bm) - (ay * 12 + am); }).slice(0, 4);
      const out = {}; keys.forEach(k => out[k] = { s: this.typeCache[k], at: this.typeAt[k] || Date.now() });
      localStorage.setItem("ph_wx_months2", JSON.stringify(out));
    } catch (e) {}
  }

  // Month grid of every weather type, straight from the site's own JSON API.
  // Cached per weather type so a partial month can be completed on the next attempt.
  async loadMonth(month, year, force) {
    year = year || Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Hong_Kong', year: 'numeric' }).format(new Date()));
    const key = year + '-' + month;
    this.month = month;
    this.lastMonth = month; this.lastYear = year;
    this.typeCache = this.typeCache || {};
    const curKey = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Hong_Kong', year: 'numeric' }).format(new Date()) + '-' + Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Hong_Kong', month: 'numeric' }).format(new Date()));
    const cached = this.typeCache[key] || {};
    const complete = Object.keys(cached).length === WORDER.length;
    const fresh = !force && complete && (key !== curKey || Date.now() - (this.typeAt[key] || 0) < 6 * 3600e3);
    if (fresh) {
      this.monthLoading = false; this.monthError = null; this.build(key, month, year); this.emit(); this.seedFromMonths(); return;
    }
    if (this.monthBusy === key) return;
    // Saved copy exists but is old: show it instantly, refresh quietly in the background
    const background = complete;
    if (background) { this.build(key, month, year); this.monthLoading = false; this.monthError = null; this.emit(); this.seedFromMonths(); }
    const store = background ? {} : (this.typeCache[key] = cached);
    this.monthBusy = key;
    if (!background) { this.monthLoading = true; this.monthError = null; this.emit(); }

    const one = async (vi, i) => {
      const res = await this.grab(BASE + '/api/thoi-tiet/type?type=' + (i + 1) + '&month=' + month, { json: true, direct: true, timeout: 6000, maxProxies: 1 });
      let data;
      try { data = JSON.parse(res.body); }
      catch (e) { const m = res.body.match(/\{[\s\S]*\}/); data = m ? JSON.parse(m[0]) : null; }
      if (!data) throw new Error('unparseable');
      const out = [];
      Object.keys(data).forEach(day => {
        const raw = data[day];
        const list = Array.isArray(raw) ? raw : Object.values(raw || {});
        list.forEach(ev => {
          const raw = String(ev.time || '');
          const t = /24\s*\/\s*24/.test(raw) ? [raw, '00:00', '24:00'] : raw.match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
          if (!t) return;
          const dmy = pad(Number(day)) + '-' + pad(month) + '-' + year;
          out.push({ day: String(Number(day)), vi, start: t[1], end: t[2], date: dmy, startMs: vnMs(dmy, t[1]), endMs: vnMs(dmy, t[2]) });
        });
      });
      store[vi] = out;
      if (!background) this.seedFromMonths();
    };

    // The month API allows direct (CORS) requests — fetch all 9 types at once, retry any misses once.
    for (let attempt = 0; attempt < 2; attempt++) {
      const todo = WORDER.map((vi, i) => [vi, i]).filter(([vi]) => !store[vi]);
      if (!todo.length) break;
      await Promise.all(todo.map(([vi, idx]) => one(vi, idx).catch(() => {})));
      if (!background) { this.build(key, month, year); this.emit(); this.saveMonths(); }
    }

    this.monthBusy = null;
    this.monthLoading = false;
    if (Object.keys(store).length === WORDER.length) {
      this.typeCache[key] = store; this.typeAt[key] = Date.now(); this.saveMonths();
    }
    this.loadedTypes = Object.keys(this.typeCache[key] || {}).length;
    this.build(key, month, year);
    this.monthError = this.loadedTypes === 0 ? 'Month feed unreachable — tap retry.' : null;
    this.lastMonth = month; this.lastYear = year;
    this.emit();
  }

  build(key, month, year) {
    const store = (this.typeCache && this.typeCache[key]) || {};
    const byDay = {};
    // Clear weather has no special spawns — keep it out of the calendar grid (still fetched for Now)
    Object.keys(store).forEach(vi => { if (vi === 'Trời đẹp') return; store[vi].forEach(e => { (byDay[e.day] = byDay[e.day] || []).push(e); }); });
    Object.keys(byDay).forEach(d => byDay[d].sort((a, b) => a.startMs - b.startMs));
    this.monthCache[key] = byDay;
  }

  // One weather type across every month of the year (Find's year view).
  async loadTypeYear(vi) {
    const idx = WORDER.indexOf(vi);
    if (idx < 0) return;
    const year = Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Hong_Kong', year: 'numeric' }).format(new Date()));
    this.typeCache = this.typeCache || {};
    this.yearBusy = vi;
    this.yearLoading = true;
    this.emit();
    for (let m = 1; m <= 12; m += 1) {
      const key = year + '-' + m;
      const store = this.typeCache[key] = this.typeCache[key] || {};
      if (store[vi]) continue;
      try {
        const res = await this.grab(BASE + '/api/thoi-tiet/type?type=' + (idx + 1) + '&month=' + m, { json: true, direct: true, timeout: 6000, maxProxies: 1 });
        let data;
        try { data = JSON.parse(res.body); }
        catch (e) { const mm = res.body.match(/\{[\s\S]*\}/); data = mm ? JSON.parse(mm[0]) : null; }
        if (!data) continue;
        const out = [];
        Object.keys(data).forEach(day => {
          const raw = data[day];
          const list = Array.isArray(raw) ? raw : Object.values(raw || {});
          list.forEach(ev => {
            const t = String(ev.time || '').match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
            if (!t) return;
            const dmy = pad(Number(day)) + '-' + pad(m) + '-' + year;
            out.push({ day: String(Number(day)), month: m, vi, start: t[1], end: t[2], date: dmy, startMs: vnMs(dmy, t[1]), endMs: vnMs(dmy, t[2]) });
          });
        });
        store[vi] = out;
        this.build(key, m, year);
        this.emit();
      } catch (e) {}
    }
    this.yearLoading = false;
    this.yearBusy = null;
    this.emit();
  }

  // Every window of one weather type across the whole year, grouped by month.
  typeYear(vi) {
    const year = Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Hong_Kong', year: 'numeric' }).format(new Date()));
    const out = [];
    for (let m = 1; m <= 12; m += 1) {
      const store = (this.typeCache && this.typeCache[year + '-' + m]) || {};
      if (store[vi]) out.push({ month: m, events: store[vi].slice().sort((a, b) => a.startMs - b.startMs) });
    }
    return out;
  }

  monthTypeCount(month, year) {
    year = year || Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Hong_Kong', year: 'numeric' }).format(new Date()));
    return Object.keys((this.typeCache && this.typeCache[year + '-' + month]) || {}).length;
  }

  retryMonth(month, year) {
    this.monthBusy = null;
    return this.loadMonth(month, year);
  }

  /* Manual refresh: refetch all 9 types; old data stays visible until the new copy is complete */
  refreshMonth(month, year) {
    const key = year + '-' + month;
    if (this.monthBusy === key) return;
    this.monthRefreshing = true; this.emit();
    const done = () => { this.monthRefreshing = false; this.emit(); };
    return Promise.resolve(this.loadMonth(month, year, true)).then(done, done);
  }

  monthDays(month, year) {
    year = year || Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Hong_Kong', year: 'numeric' }).format(new Date()));
    return this.monthCache[year + '-' + month] || null;
  }

  // Fires a notification `lead` minutes before any enabled weather type starts.
  checkAlerts(enabled, leadMinutes) {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const lead = Math.max(1, leadMinutes || 5) * 60000;
    const now = Date.now();
    this.allEvents().forEach(e => {
      const key = e.date + e.start + e.vi;
      if (this.notified[key] || enabled[e.vi] === false) return;
      const dt = e.startMs - now;
      if (dt > 0 && dt <= lead) {
        this.notified[key] = 1;
        try {
          new Notification(((WMETA[e.vi] || {}).en || e.vi) + ' incoming', { body: 'Starts ' + fmtTimeInTz(e.startMs) + ' ' + getCountry().short + ' · ends ' + fmtTimeInTz(e.endMs), tag: key });
        } catch (err) {}
      }
    });
  }

  emit() { this.onChange(this); }

  start(refreshSeconds = 90) {
    if (this.started) return;
    this.started = true;
    // Today's spawn list first (priority) — Now shows it as soon as possible, even before the full sync
    this.ensureSpawns(this.nextDmys(1)[0]);
    this.load();
    // Learn all weather types' spawn lists in the background (doesn't wait for the main sync)
    setTimeout(() => this.learnAllTypes(), 2500);
    this.pollId = setInterval(() => this.load(), Math.max(30, refreshSeconds) * 1000);
    this.onVis = () => { if (!document.hidden) this.load(); };
    document.addEventListener('visibilitychange', this.onVis);
  }
  stop() {
    clearInterval(this.pollId);
    if (this.onVis) document.removeEventListener('visibilitychange', this.onVis);
    this.started = false;
  }

  /* Free proxy handles ~1 request at a time: queue proxied calls so they never collide (collisions = failures = slow
     spawn lists). Priority calls (the spawn list on screen) jump the queue. Direct calls skip it. */
  grab(url, opts) {
    if (opts && opts.direct) return this.grabNow(url, opts);
    this.q = this.q || [];
    return new Promise((res, rej) => {
      const job = { run: () => this.grabNow(url, opts).then(res, rej) };
      if (opts && opts.priority) this.q.unshift(job); else this.q.push(job);
      this.pump();
    });
  }
  pump() {
    if (this.qBusy || !this.q.length) return;
    this.qBusy = true;
    const job = this.q.shift();
    job.run().finally(() => { this.qBusy = false; this.pump(); });
  }

  async grabNow(url, opts) {
    const wantJson = !!(opts && opts.json);
    const bust = url + (url.includes('?') ? '&' : '?') + '_=' + Date.now();
    const pool = PROXIES.filter(p => p.kind !== 'text' || (opts && opts.allowText));
    const pinned = this.goodProxy != null ? PROXIES[this.goodProxy] : null;
    let ordered = pinned && pool.indexOf(pinned) >= 0
      ? [pinned].concat(pool.filter(p => p !== pinned)) : pool.slice();
    if (opts && opts.maxProxies) ordered = ordered.slice(0, opts.maxProxies);
    if (opts && opts.direct) ordered = [{ url: u => u, kind: 'html', direct: true }].concat(ordered);
    const limit = (opts && opts.timeout) || PROXY_TIMEOUT;
    let lastErr = null;
    for (const p of ordered) {
      const ctl = new AbortController();
      const to = setTimeout(() => ctl.abort(), limit);
      try {
        const r = await fetch(p.url(bust), { cache: 'no-store', signal: ctl.signal });
        if (!r.ok) { lastErr = new Error('HTTP ' + r.status); continue; }
        const t = new TextDecoder('utf-8').decode(await r.arrayBuffer());
        const ok = wantJson ? /[{[]/.test(t || '') : (t && t.length > 800);
        if (ok) { if (!p.direct) this.goodProxy = PROXIES.indexOf(p); return { body: t, kind: p.kind }; }
        lastErr = new Error('short response');
      } catch (e) {
        lastErr = e && e.name === 'AbortError' ? new Error('timeout') : e;
      } finally { clearTimeout(to); }
    }
    throw lastErr || new Error('unreachable');
  }

  parseIndex(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const seen = {}, days = [];
    doc.querySelectorAll('a[href*="/thoi-tiet/detail/"]').forEach(a => {
      const m = a.getAttribute('href').match(/(\d{2}-\d{2}-\d{4})/);
      if (!m || seen[m[1]]) return;
      seen[m[1]] = 1;
      const events = [];
      a.querySelectorAll('.weather').forEach(w => {
        const vi = typeOfBlock(w);
        const t = (w.textContent || '').match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
        if (!vi || !t) return;
        events.push({ vi, start: t[1], end: t[2], startMs: vnMs(m[1], t[1]), endMs: vnMs(m[1], t[2]) });
      });
      events.sort((x, y) => x.startMs - y.startMs);
      days.push({ date: m[1], events });
    });
    days.sort((a, b) => dayStartMs(a.date) - dayStartMs(b.date));
    return days.slice(0, 3);
  }

  parseIndexText(txt) {
    const seen = {}, days = [];
    txt.split(/\r?\n/).forEach(line => {
      const dm = line.match(/\/thoi-tiet\/detail\/(\d{2}-\d{2}-\d{4})/);
      if (!dm || seen[dm[1]]) return;
      seen[dm[1]] = 1;
      const events = [];
      EVENT_RE.lastIndex = 0;
      let g;
      while ((g = EVENT_RE.exec(line)) !== null) {
        events.push({ vi: g[1], start: g[2], end: g[3], startMs: vnMs(dm[1], g[2]), endMs: vnMs(dm[1], g[3]) });
      }
      events.sort((x, y) => x.startMs - y.startMs);
      days.push({ date: dm[1], events });
    });
    days.sort((a, b) => dayStartMs(a.date) - dayStartMs(b.date));
    return days.slice(0, 3);
  }

  parseDetail(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const blocks = [];
    const mons = (root, sel) => Array.prototype.slice
      .call(root.querySelectorAll(sel + ' img[src*="/images/pokemon/"]'))
      .map(el => {
        const url = absUrl(el.getAttribute('src') || '');
        const nm = url.split('/').pop().replace(/\.[a-z]+$/i, '');
        return { name: nm, img: url, img3d: monSlugArt(nm) };
      });
    doc.querySelectorAll('.weather').forEach(w => {
      const box = w.parentElement;
      if (!box || !box.querySelector('.finded-pokemon')) return;
      const t = (w.textContent || '').match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
      blocks.push({
        vi: typeOfBlock(w), start: t ? t[1] : null, end: t ? t[2] : null,
        normal: mons(box, '.finded-pokemon .normal'),
        premium: mons(box, '.finded-pokemon .advanced')
      });
    });
    return { blocks };
  }

  learnTypes(parsed) {
    let changed = false;
    ((parsed && parsed.blocks) || []).forEach(b => {
      if (!b.vi) return;
      const has = (b.normal || []).length || (b.premium || []).length, old = this.typeSpawns[b.vi];
      if (!has && old && ((old.normal || []).length || (old.premium || []).length)) return; // never overwrite a real list with an empty one
      this.typeSpawns[b.vi] = { normal: b.normal || [], premium: b.premium || [], at: Date.now() };
      changed = true;
    });
    if (changed) { try { localStorage.setItem("ph_wx_typespawns", JSON.stringify(this.typeSpawns)); } catch (e) {} }
  }
  /* Learn every weather type's spawn list once: for each unknown type, fetch the nearest upcoming day that has it */
  async learnAllTypes() {
    if (this.learning) return;
    this.learning = true;
    try {
      const tried = {};
      for (let guard = 0; guard < 8; guard++) {
        const missing = WORDER.filter(vi => !this.typeSpawns[vi]);
        if (!missing.length) break;
        const today = this.nextDmys(1)[0].split("-").reverse().join("");
        let pick = null;
        Object.keys(this.typeCache || {}).forEach(k => Object.keys(this.typeCache[k] || {}).forEach(vi => {
          if (!missing.includes(vi)) return;
          this.typeCache[k][vi].forEach(e => {
            const o = e.date.split("-").reverse().join("");
            if (o >= today && !tried[e.date] && !this.spawnCache[e.date] && !(this.spawnEmpty || {})[e.date] && (!pick || o < pick.o)) pick = { o, date: e.date };
          });
        }));
        if (!pick) break;
        tried[pick.date] = 1;
        try { await this.fetchSpawns(pick.date); } catch (e) { await new Promise(r => setTimeout(r, 2500)); }
      }
    } finally { this.learning = false; this.emit(); }
  }
  withType(e) {
    if ((e.normal || []).length || (e.premium || []).length) return e;
    const t = this.typeSpawns[e.vi];
    return t ? Object.assign({}, e, { normal: t.normal, premium: t.premium, checked: true }) : e;
  }

  applySpawns(events, parsed) {
    const blocks = (parsed && parsed.blocks) || [];
    const used = {};
    return events.map((e, i) => {
      let b = blocks.find((x, n) => !used[n] && x.start === e.start && (used[n] = 1));
      if (!b) b = blocks.find((x, n) => !used[n] && x.vi === e.vi && (used[n] = 1));
      if (!b && blocks.length === events.length) { b = blocks[i]; used[i] = 1; }
      return Object.assign({}, e, { normal: b ? b.normal : [], premium: b ? b.premium : [], checked: true });
    });
  }

  async fetchSpawns(dmy, priority) {
    if (this.spawnCache[dmy]) return this.spawnCache[dmy];
    const dr = await this.grab(BASE + '/thoi-tiet/detail/' + dmy, { priority: !!priority });
    const parsed = this.parseDetail(dr.body);
    this.learnTypes(parsed);
    if (!parsed.blocks.length) { this.spawnEmpty = this.spawnEmpty || {}; this.spawnEmpty[dmy] = true; }
    if (parsed.blocks.length) {
      this.spawnCache[dmy] = parsed;
      try {
        const ord = k => k.split("-").reverse().join(""), today = ord(this.nextDmys(1)[0]);
        const keep = {}; Object.keys(this.spawnCache).filter(k => ord(k) >= today).sort((a, b) => ord(a).localeCompare(ord(b))).slice(0, 8).forEach(k => keep[k] = this.spawnCache[k]);
        localStorage.setItem("ph_wx_spawns", JSON.stringify(keep));
      } catch (e) {}
    }
    return parsed;
  }

  /* Make sure the spawn list for a given day is loaded; retries every 10s until it succeeds */
  async ensureSpawns(dmy) {
    if (!dmy || this.spawnCache[dmy]) return;
    const t = this.spawnTry[dmy];
    if (t && (t.busy || Date.now() - t.at < 4000)) return;
    this.spawnTry[dmy] = { busy: true, at: Date.now() };
    try {
      const parsed = await this.fetchSpawns(dmy, true);
      if (parsed.blocks.length) {
        this.days = this.days.map(x => x.date === dmy ? Object.assign({}, x, { events: this.applySpawns(x.events, parsed) }) : x);
        this.emit();
      } else {
        // Page loaded fine but lists no spawns for this day — stop showing "Loading…"
        this.days = this.days.map(x => x.date === dmy ? Object.assign({}, x, { events: x.events.map(e => Object.assign({}, e, { checked: true })) }) : x);
        this.spawnTry[dmy] = { busy: false, at: Date.now() + 5 * 60e3 };
        this.emit();
        return;
      }
    } catch (e) {}
    this.spawnTry[dmy] = { busy: false, at: Date.now() };
  }

  /* Near month end the next 3 days spill into next month — fetch that month quietly (direct, no calendar UI state) */
  async quietMonth(month, year) {
    const key = year + '-' + month;
    this.typeCache = this.typeCache || {};
    const store = this.typeCache[key] = this.typeCache[key] || {};
    if (Object.keys(store).length === WORDER.length) return this.seedFromMonths();
    await Promise.all(WORDER.map(async (vi, i) => {
      if (store[vi]) return;
      try {
        const res = await this.grab(BASE + '/api/thoi-tiet/type?type=' + (i + 1) + '&month=' + month, { json: true, direct: true, timeout: 6000, maxProxies: 1 });
        const data = JSON.parse(res.body), out = [];
        Object.keys(data).forEach(day => {
          const raw = data[day];
          (Array.isArray(raw) ? raw : Object.values(raw || {})).forEach(ev => {
            const s = String(ev.time || '');
            const t = /24\s*\/\s*24/.test(s) ? [s, '00:00', '24:00'] : s.match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
            if (!t) return;
            const dmy = pad(Number(day)) + '-' + pad(month) + '-' + year;
            out.push({ day: String(Number(day)), vi, start: t[1], end: t[2], date: dmy, startMs: vnMs(dmy, t[1]), endMs: vnMs(dmy, t[2]) });
          });
        });
        store[vi] = out;
      } catch (e) {}
    }));
    if (Object.keys(store).length === WORDER.length) { this.typeAt[key] = Date.now(); this.saveMonths(); }
    this.build(key, month, year);
    this.seedFromMonths();
  }

  /* Month API (direct, instant) also has today + next days' times — use it so Now paints immediately.
     The proxied /thoi-tiet page still loads after and stays the source of truth (plus spawn lists). */
  monthEventsFor(dmy) {
    const [d, m, y] = dmy.split('-').map(Number);
    const store = (this.typeCache || {})[y + '-' + m] || {};
    const out = [];
    Object.keys(store).forEach(vi => store[vi].forEach(e => { if (e.date === dmy) out.push({ vi: e.vi, start: e.start, end: e.end, startMs: e.startMs, endMs: e.endMs }); }));
    return out.sort((a, b) => a.startMs - b.startMs);
  }
  nextDmys(n) {
    const out = [], base = serverNow();
    for (let i = 0; i < n; i++) { const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i); out.push(pad(d.getDate()) + '-' + pad(d.getMonth() + 1) + '-' + d.getFullYear()); }
    return out;
  }
  seedFromMonths() {
    if (this.lastSync) return; // real feed already arrived
    const days = this.nextDmys(3).map(date => {
      let events = this.monthEventsFor(date);
      const c = this.spawnCache[date]; if (c) events = this.applySpawns(events, c);
      return { date, events };
    });
    if (!days.some(d => d.events.length)) return;
    this.days = days;
    this.loading = false;
    this.emit();
  }
  /* The site's day rolls over on Vietnam time (1h behind HKT), so just after HKT midnight it still lists yesterday.
     Always show exactly today + next 2 days (HKT); fill any missing day from the month API. */
  windowDays(days) {
    const want = this.nextDmys(3);
    return want.map(date => days.find(d => d.date === date) || { date, events: this.monthEventsFor(date) });
  }

  // Add month-API events the page didn't list (e.g. all-day "24/24" windows)
  mergeMonth(days) {
    return days.map(d => {
      const extra = this.monthEventsFor(d.date).filter(m => !d.events.some(e => e.vi === m.vi && e.start === m.start));
      if (!extra.length) return d;
      return Object.assign({}, d, { events: d.events.concat(extra).sort((a, b) => a.startMs - b.startMs) });
    });
  }

  async load() {
    if (this.fetching) return;
    this.fetching = true;
    this.emit();
    try {
      const res = await this.grab(BASE + '/thoi-tiet', { allowText: true });
      let days = res.kind === 'text' ? this.parseIndexText(res.body) : this.parseIndex(res.body);
      days = this.mergeMonth(this.windowDays(days));
      if (!days.length) throw new Error('no forecast rows found');
      const hadEvents = this.days.some(d => (d.events || []).length);
      if (hadEvents && !days.some(d => (d.events || []).length)) {
        this.fetching = false;
        this.error = 'Last sync returned no events — keeping previous data.';
        this.emit();
        return;
      }
      days.forEach(d => {
        const c = this.spawnCache[d.date];
        if (c) d.events = this.applySpawns(d.events, c);
      });
      this.days = days;
      this.loading = false;
      this.error = null;
      this.lastSync = Date.now();
      this.fetching = false;
      this.emit();
      // Calendar month still missing some weather types? Quietly fill the gaps on every sync (after the proxy cools down).
      if (this.lastMonth && this.monthBusy == null) {
        const mk = this.lastYear + '-' + this.lastMonth;
        if (Object.keys((this.typeCache || {})[mk] || {}).length < WORDER.length) this.loadMonth(this.lastMonth, this.lastYear);
      }
      for (const d of days) {
        if (this.spawnCache[d.date]) continue;
        try {
          const parsed = await this.fetchSpawns(d.date);
          if (!parsed.blocks.length) continue;
          this.days = this.days.map(x => x.date === d.date
            ? Object.assign({}, x, { events: this.applySpawns(x.events, parsed) }) : x);
          this.emit();
        } catch (e) {}
      }
      // Next day after the 3-day window too, so the list is ready when the next event rolls in
      const after = this.nextDmys(4)[3];
      if (after && !this.spawnCache[after]) await this.fetchSpawns(after).catch(() => {});
      await this.learnAllTypes();
    } catch (e) {
      this.fetching = false;
      this.loading = false;
      this.error = 'Live feed unreachable (' + (e && e.message ? e.message : 'network') + '). Retrying shortly.';
      this.emit();
    }
  }

  allEvents() {
    const out = [];
    this.days.forEach(d => (d.events || []).forEach(e => out.push(Object.assign({}, e, { date: d.date }))));
    return out.sort((a, b) => a.startMs - b.startMs);
  }
}


const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const REF_SERVER = 1109;
const REF_TIME = Date.UTC(2026, 7, 20, 15, 0, 0, 0);
const pad2 = n => String(n).padStart(2, "0");
const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const daysBetween = (a, b) => Math.round((midnight(b) - midnight(a)) / 86400000);
const clean = n => n.replace(/\s*\([^)]*\)/g, "");
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const TYPE_CLASS = Object.fromEntries(Object.keys(typeColors).map(t => [t, "t-" + t.toLowerCase()]));

/* World Boss: Groudon Mon–Fri, Pheromosa Sat–Sun (based on the day that boss occurrence falls on, server time) */
function evIcon(e) {
  if (e.id !== "wb") return e.icon;
  const d = new Date(+serverNow() + (e.live ? 0 : (e.ms || 0))), wk = d.getDay() === 0 || d.getDay() === 6;
  return '<img src="' + ART_3D + (wk ? 795 : 383) + '.png" alt="' + (wk ? "Pheromosa" : "Groudon") + '" style="width:100%;height:100%;object-fit:contain">';
}
function fmtCd(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60), sec = s % 60;
  return d > 0 ? d + "d " + pad2(h) + ":" + pad2(m) + ":" + pad2(sec) : pad2(h) + ":" + pad2(m) + ":" + pad2(sec);
}
function serverNow() { return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Hong_Kong" })); }
function ictNow() { return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" })); }
function hhmmss(d) { return d.toLocaleTimeString("en-GB", { hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:false }); }

const ART_3D = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/";
const ART_2D = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";
function sprite(name, animated) {
  if (animated && showdownSlug[name]) return "https://play.pokemonshowdown.com/sprites/ani/" + showdownSlug[name] + ".gif";
  const id = pokedexId[name];
  return id ? ART_3D + id + ".png" : BLANK;
}
function sprite2d(name) {
  const id = pokedexId[name];
  return id ? ART_2D + id + ".png" : BLANK;
}
/* 3D HOME render by name, for spawn mons that only arrive as a filename */
function monSlugArt(name) {
  const slug = String(name).toLowerCase().trim()
    .replace(/[_\s]+\d+$/, "").replace(/[_\s]+/g, "-")
    .replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-");
  return slug ? "https://img.pokemondb.net/sprites/home/normal/" + slug + ".png" : BLANK;
}
/* Any <img> on a 3D render silently drops to the 2D artwork if HOME has no model */
document.addEventListener("error", function (ev) {
  const el = ev.target;
  if (el && el.tagName === "IMG" && el.src.indexOf("/other/home/") > -1 && !el.dataset.fell) {
    el.dataset.fell = "1";
    el.src = el.src.replace("/other/home/", "/other/official-artwork/");
  }
}, true);
// Sets an <img>'s src with a one-shot fallback to the static artwork if the
// animated Showdown sprite 404s or fails to load (e.g. an unlisted slug).
function setSpriteWithFallback(el, name) {
  if (!el) return;
  const fallback = sprite2d(name);
  el.onerror = () => { el.onerror = null; el.src = fallback; };
  el.src = sprite(name, false);
}
function typeChips(names, size) {
  return (names || []).map(n => {
    const cls = TYPE_CLASS[n] || "";
    const st = size === "sm" ? "font-size:.55rem;padding:3px 7px;border-radius:6px" : "";
    return `<span class="type-chip ${cls}" style="${st}">${n}</span>`;
  }).join("");
}
function matchups(types) {
  const weak = [], resist = [];
  Object.keys(typeChart).forEach(at => {
    let mult = 1;
    (types || []).forEach(dt => {
      const c = typeChart[dt]; if (!c) return;
      if (c.immune.includes(at)) mult *= 0;
      else if (c.weak.includes(at)) mult *= 2;
      else if (c.resist.includes(at)) mult *= 0.5;
    });
    if (mult > 1) weak.push(at);
    else if (mult < 1 && mult > 0) resist.push(at);
  });
  return { weak, resist };
}

const ROT_PH = { capsule: "Search legendaries…", happy: "Search happy exchange…", flash: "Search flash Pokémon…" };
let rotHxHits = [];
/* Flash (shiny exchange) rotation — one set per week, changes Fri 00:00 HKT */
const FLASH = [
  [["Zamazenta",889],["Zacian",888],["Team Rocket's Meowth",52],["Marshadow",802],["Silvally",773],["Nidoking",34],["Nidoqueen",31],["Magearna",801],["Master of Illusion",571],["Zoroark",571],["Ash's Charizard",6],["Ash's Squirtle",7],["Alolan Exeggutor",10114],["Crystal Onix",95],["Mega Rayquaza",10079],["Electivire",466],["Accelgor",617],["Super Metagross",10076],["Manaphy",490],["Moltres",146]],
  [["White Kyurem",10023],["Black Kyurem",10022],["Kyurem",646],["Palkia",484],["Dialga",483],["Xerneas",716],["Super Latios",10063],["Latios",381],["Super Latias",10062],["Latias",380],["Deoxys",386],["Celebi",251],["Suicune",245],["Entei",244],["Raikou",243],["Earth Devil",383],["Groudon",383],["Super Sceptile",10065],["Super Houndoom",10048],["Super Absol",10057]],
  [["Armor Mewtwo","https://img.pokemondb.net/sprites/go/normal/mewtwo-armored.png"],["Super Steelix",10072],["Super Beedrill",10090],["Super Abomasnow",10060],["Super Garchomp",10058],["Garchomp",445],["Super Banette",10056],["Super Manectric",10055],["Super Medicham",10054],["Super Gallade",10068],["Super Gardevoir",10051],["Super Blaziken",10050],["Super Heracross",10047],["Super Pinsir",10040],["Super Kangaskhan",10039],["Super Ampharos",10045],["Zygarde",10120],["Zygarde 50%",718],["Blissey",242],["Ocean Devil",382]],
  [["Dark Lugia","https://img.pokemondb.net/sprites/go/normal/lugia-apex.png"],["Shadow Mewtwo X",10043],["Sky Forme Shaymin",10006],["Land Forme Shaymin",492],["Cresselia",488],["Regigigas",486],["Heatran",485],["Azelf",482],["Mesprit",481],["Uxie",480],["Jirachi",385],["Registeel",379],["Regice",378],["Regirock",377],["Goodra",706],["Super Diancie",10075],["Diancie",719],["Super Audino",10069]],
  [["Ash's Infernape",392],["Infernape",392],["Vaporeon",134],["Sylveon",700],["Volcanion",721],["Keldeo (Resolute Form)",10024],["Hoopa Unbound",10086],["Hoopa Confined",720],["Genesect",649],["Meloetta Pirouette Forme",10018],["Meloetta",648],["Victini",494],["Landorus Therian Forme",10021],["Landorus",645],["Therian",10020],["Thundurus",642],["Tornadus",641],["Virizion",640],["Terrakion",639],["Earth Devil",383]],
  [["Exeggutor",103],["Ninetales",38],["Oranguru",765],["Pangoro",675],["Necrozma",800],["Guzzlord",799],["Kartana",798],["Celesteela",797],["Xurkitree",796],["Pheromosa",795],["Buzzwole",794],["Nihilego",793],["Tapu Fini",788],["Tapu Bulu",787],["Tapu Lele",786],["Tapu Koko",785],["Lunala",792],["Solgaleo",791],["Primal Dialga","https://archives.bulbagarden.net/media/upload/7/7a/Primal_Dialga_art.png"],["Skeledactyl",142]],
  [["Jessie's Arbok",24],["Umbreon",197],["Espeon",196],["Leafeon",470],["Glaceon",471],["Serena's Eevee",133],["Ash's Hawlucha",701],["Jolteon",135],["James' Mareanie",747],["Lunala",792],["Solgaleo",791],["James's Weezing",110],["Zygarde",10120],["Zygarde 50%",718],["Deoxys",386],["Ash Ketchum's Sceptile",254],["Agatha's Gengar",94],["Ash's Snorlax",143],["Mega Rayquaza",10079],["Rayquaza",384]]
];
const FLASH_NOTE = { 3: "2 more slots not announced yet" };
const FLASH_ANCHOR = new Date(2026, 9, 16), FLASH_ANCHOR_SET = 5; // Fri 16 Oct 2026 = column 6 (Exeggutor … Aerodactyl)
function flashWeek() {
  const now = serverNow();
  const ws = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  ws.setDate(ws.getDate() - ((ws.getDay() + 2) % 7));
  const w = Math.round((ws - FLASH_ANCHOR) / 6048e5);
  return { now, ws, live: (((FLASH_ANCHOR_SET + w) % 7) + 7) % 7 };
}
function flashStart(k, fw) { const d = new Date(fw.ws); d.setDate(d.getDate() + 7 * ((k - fw.live + 7) % 7)); return d; }
function flashTick() {
  if (document.hidden) return;
  const cd = document.getElementById("flCd");
  if (!cd || state.rotTab !== "flash") return;
  const fw = flashWeek(), k = state.flashSel == null ? fw.live : state.flashSel;
  const t = new Date(fw.ws); t.setDate(t.getDate() + (k === fw.live ? 7 : 7 * ((k - fw.live + 7) % 7)));
  cd.textContent = fmtCd(t - fw.now);
}
function renderFlash() {
  const fw = flashWeek(), k = state.flashSel == null ? fw.live : state.flashSel, live = k === fw.live;
  const st = flashStart(k, fw), en = new Date(st); en.setDate(en.getDate() + 6);
  const dm = d => d.getDate() + " " + MON[d.getMonth()];
  const ahead = (k - fw.live + 7) % 7;
  document.getElementById("flKicker").textContent = live ? "Live now" : (ahead === 1 ? "Up next" : "Coming up");
  document.getElementById("flSet").textContent = live ? "This week" : (ahead === 1 ? "Next week" : "In " + ahead + " weeks");
  document.getElementById("flRange").textContent = "Fri " + dm(st) + " – Thu " + dm(en);
  document.getElementById("flCdLabel").textContent = live ? "Changes in" : "Starts in";
  document.getElementById("flSets").innerHTML = FLASH.map((_, j) => {
    const i = (fw.live + j) % 7, s = flashStart(i, fw);
    return '<button class="fl-chip' + (i === k ? " sel" : "") + (i === fw.live ? " live" : "") + '" data-flset="' + i + '" type="button" aria-label="Week of ' + dm(s) + '"><b>' + s.getDate() + '</b><span>' + (i === fw.live ? "Now" : MON[s.getMonth()]) + '</span></button>';
  }).join("");
  const list = FLASH[k];
  document.getElementById("flCount").textContent = list.length + " Pokémon";
  document.getElementById("flGrid").innerHTML = list.map(([n, id]) => '<div class="fl-mon">' +
    (id ? '<img src="' + (typeof id === "string" ? id.replace("/go/normal/", "/go/shiny/") : ART_3D + "shiny/" + id + '.png') + '" alt="" loading="lazy">' : '<span class="fl-ph">' + n.replace(/[^A-Za-z]/g, "")[0] + '</span>') +
    '<span class="fl-n">' + n + '</span></div>').join("");
  document.getElementById("flNote").textContent = FLASH_NOTE[k] || "";
  flashTick();
}
setInterval(flashTick, 1000);
const state = {
  view: "board", favs: [], sel: null, q: "", favOnly: false, rotOffset: 0, rotTab: "capsule", qs: { capsule: "", happy: "", flash: "" }, flashSel: null, rotView: "cal", jumpDay: null,
  wxTab: "now", wxQuery: "", wxType: null, wxMonth: null, wxYear: null, wxDay: null, wxSel: null,
  alerts: {}, notif: "default"
};
try {
  const raw = localStorage.getItem("lh_favs"); if (raw) state.favs = JSON.parse(raw);
  const al = localStorage.getItem("lh_alerts"); if (al) state.alerts = JSON.parse(al);
} catch (e) {}
if (typeof Notification !== "undefined") state.notif = Notification.permission;

let _entries = null, _byKey = {};
function entries() {
  if (_entries) return _entries;
  const start = new Date(2026, 7, 7);
  const today = new Date();
  const friday = new Date(today);
  friday.setDate(friday.getDate() - ((midnight(today).getDay() - 5 + 7) % 7) - 56);
  const offset = daysBetween(start, friday);
  const out = [];
  for (let i = 0; i < 420; i++) {
    const d = new Date(friday);
    d.setDate(d.getDate() + i);
    out.push({ date: d, name: rotation[((offset + i) % 56 + 56) % 56] });
  }
  _entries = out;
  out.forEach(e => { _byKey[e.date.getFullYear() + "-" + e.date.getMonth() + "-" + e.date.getDate()] = e; });
  return out;
}
function entryFor(y, m, d) { entries(); return _byKey[y + "-" + m + "-" + d] || null; }
function serverInfo() {
  const now = Date.now();
  let target = REF_TIME, server = REF_SERVER;
  while (target <= now) { target += 604800000; server++; }
  return { target: new Date(target), server };
}
function eventStatus(ev) {
  const now = serverNow();
  const start = new Date(now);
  start.setHours(ev.h, ev.m, 0, 0);
  if (ev.dow != null) start.setDate(start.getDate() + ((ev.dow - now.getDay() + 7) % 7));
  let end = new Date(start.getTime() + ev.dur * 60000);
  if (ev.dow == null) {
    if (now >= end) { start.setDate(start.getDate() + 1); end = new Date(start.getTime() + ev.dur * 60000); }
  } else if (now >= end && ev.dow === now.getDay()) {
    start.setDate(start.getDate() + 7); end = new Date(start.getTime() + ev.dur * 60000);
  }
  const live = now >= start && now < end;
  // start's Y/M/D + wall h/m are HKT; build UTC then format in user's country tz
  const absStartAdj = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate(), ev.h - 8, ev.m, 0, 0);
  const localAt = fmtTimeInTz(absStartAdj);
  return { live, ms: live ? end - now : start - now, pct: live ? (now - start) / (end - start) * 100 : 0, at: localAt, atHkt: pad2(ev.h) + ":" + pad2(ev.m) };
}

/* Weather feed instance — same automation as original */
let wx = null;
function initWeather() {
  wx = new WeatherFeed(() => { if (state.view === "weather") renderWeather(); });
  wx.start(90);
  const month = Number(new Intl.DateTimeFormat("en", { timeZone: "Asia/Hong_Kong", month: "numeric" }).format(new Date()));
  const year = Number(new Intl.DateTimeFormat("en", { timeZone: "Asia/Hong_Kong", year: "numeric" }).format(new Date()));
  state.wxMonth = month;
  state.wxYear = year;
  wx.loadMonth(month, year);
  const d3 = new Date(serverNow().getFullYear(), serverNow().getMonth(), serverNow().getDate() + 2);
  if (d3.getMonth() + 1 !== month) wx.quietMonth(d3.getMonth() + 1, d3.getFullYear());
}

function go(view) {
  const previousView = state.view;
  if (view !== "weather") state.wxSel = null; // a picked weather window resets when you leave Weather
  state.view = view; state.sel = null;
  document.querySelectorAll(".nav-item").forEach(el => el.classList.toggle("on", el.dataset.view === view));
  ["board","rotation","weather","events","server","download","builds","wiki","teams","guide","guide-tickets","youtube","about"].forEach(v => {
    const el = document.getElementById("view-" + v);
    if (el) el.classList.toggle("hidden", v !== view);
  });
  if (view === "wiki") {
    const f = document.getElementById("wikiFrame");
    if (f) {
      if (!f.getAttribute("src")) f.setAttribute("src", f.dataset.src);
      // Same-origin Wiki: reset its own document scroll, not just the parent page.
      const resetWiki = () => {
        try {
          const doc = f.contentDocument;
          if (doc) {
            if (doc.scrollingElement) doc.scrollingElement.scrollTop = 0;
            doc.documentElement.scrollTop = 0;
            if (doc.body) doc.body.scrollTop = 0;
            f.contentWindow.scrollTo(0, 0);
          }
        } catch (e) {}
      };
      if (f.dataset.topResetBound !== "1") {
        f.addEventListener("load", resetWiki);
        f.dataset.topResetBound = "1";
      }
      resetWiki();
      requestAnimationFrame(resetWiki);
    }
  }
  // The iframe load event can scroll the parent page after the initial navigation.
  // Bind once and force the outer app back to its top after either embed finishes loading.
  const forceAppTop = () => {
    const header = document.querySelector(".header");
    if (header) header.scrollIntoView({ block: "start", behavior: "instant" });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };
  ["wikiFrame", "buildFrame"].forEach(id => {
    const frame = document.getElementById(id);
    if (frame && frame.dataset.parentTopBound !== "1") {
      frame.addEventListener("load", () => {
        forceAppTop();
        requestAnimationFrame(forceAppTop);
        setTimeout(forceAppTop, 120);
        setTimeout(forceAppTop, 400);
      });
      frame.dataset.parentTopBound = "1";
    }
  });
  try { history.replaceState(null, "", "#" + view); } catch (e) {}
  render();
  // Switching views must always start at the top, including after an iframe becomes visible.
  const resetViewScroll = () => {
    const scroller = document.scrollingElement || document.documentElement;
    scroller.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
    const main = document.querySelector("main");
    if (main) main.scrollTop = 0;
    const activeView = document.getElementById("view-" + view);
    if (activeView) activeView.scrollTop = 0;
    if (view === "wiki") {
      const f = document.getElementById("wikiFrame");
      try {
        const doc = f && f.contentDocument;
        if (doc) {
          if (doc.scrollingElement) doc.scrollingElement.scrollTop = 0;
          doc.documentElement.scrollTop = 0;
          if (doc.body) doc.body.scrollTop = 0;
          f.contentWindow.scrollTo(0, 0);
        }
      } catch (e) {}
    }
  };
  resetViewScroll();
  requestAnimationFrame(() => {
    resetViewScroll();
    requestAnimationFrame(resetViewScroll);
  });
  // Late layout/iframe focus can restore a stale scroll offset; override it after layout settles.
  setTimeout(resetViewScroll, 120);
  setTimeout(resetViewScroll, 400);
  setTimeout(resetViewScroll, 700);
}
function toggleFav(name) {
  const i = state.favs.indexOf(name);
  if (i >= 0) state.favs.splice(i, 1); else state.favs.push(name);
  try { localStorage.setItem("lh_favs", JSON.stringify(state.favs)); } catch (e) {}
  render();
}
function toggleAlert(vi) {
  state.alerts = Object.assign({}, state.alerts, { [vi]: state.alerts[vi] === false });
  try { localStorage.setItem("lh_alerts", JSON.stringify(state.alerts)); } catch (e) {}
  renderWeather();
}

function openSheet(name) {
  state.sel = name;
  const types = pokemonTypes[name] || [];
  const mu = matchups(types);
  const next = entries().find(e => e.name === name && midnight(e.date) >= midnight(new Date()));
  const isFav = state.favs.includes(name);
  setSpriteWithFallback(document.getElementById("sheetSprite"), name);
  document.getElementById("sheetName").textContent = name;
  document.getElementById("sheetTypes").innerHTML = typeChips(types);
  document.getElementById("sheetNature").textContent = natureMap[name] || "Any offensive nature";
  document.getElementById("sheetNext").textContent = next
    ? DOW[next.date.getDay()] + " " + next.date.getDate() + " " + MON[next.date.getMonth()]
    : "Not in the next year";
  document.getElementById("sheetWeak").innerHTML = typeChips(mu.weak, "sm") || '<span style="color:var(--dim);font-size:0.75rem">—</span>';
  document.getElementById("sheetResist").innerHTML = typeChips(mu.resist, "sm") || '<span style="color:var(--dim);font-size:0.75rem">—</span>';
  document.getElementById("sheetFav").textContent = isFav ? "On watchlist" : "Add to watchlist";
  document.getElementById("sheetOverlay").classList.add("open");
}
function closeSheet() { document.getElementById("sheetOverlay").classList.remove("open"); state.sel = null; }

function renderClocks() {
  const c = getCountry();
  document.getElementById("clockLocalLabel").textContent = c.short;
  document.getElementById("clockLocal").textContent = hhmmss(localNow());
  document.getElementById("clockHK").textContent = hhmmss(serverNow());
}

function renderBoard() {
  const today = new Date();
  const list = entries();
  const hero = list.find(e => midnight(e.date).getTime() === midnight(today).getTime()) || list[0];
  const heroIdx = list.indexOf(hero);
  const favSet = new Set(state.favs);
  document.getElementById("heroDate").textContent = DOW[today.getDay()].toUpperCase() + " " + today.getDate() + " " + MON[today.getMonth()].toUpperCase();
  document.getElementById("heroName").textContent = hero.name;
  setSpriteWithFallback(document.getElementById("heroSprite"), hero.name);
  document.getElementById("heroTypes").innerHTML = typeChips(pokemonTypes[hero.name]);
  const isFav = favSet.has(hero.name);
  const btnW = document.getElementById("btnWatch");
  btnW.textContent = isFav ? "★ Watching" : "☆ Watch";
  const sn = serverNow();
  const reset = new Date(sn); reset.setHours(5, 0, 0, 0);
  if (sn >= reset) reset.setDate(reset.getDate() + 1);
  const resetMs = reset - sn;
  document.getElementById("resetIn").textContent = fmtCd(resetMs);
  document.getElementById("resetBar").style.width = (100 - (resetMs / 86400000) * 100).toFixed(1) + "%";
  updateNotifNudge();
  const evs = DAILY_EVENTS.map(e => Object.assign({}, e, eventStatus(e))).sort((a, b) => (b.live - a.live) || (a.ms - b.ms));
  const top = evs[0];
  document.getElementById("statEvName").textContent = top.name;
  document.getElementById("statEvName").classList.toggle("live", top.live);
  document.getElementById("statEvCd").textContent = (top.live ? "ends " : "") + fmtCd(top.ms);
  const srv = serverInfo();
  document.getElementById("statSrvNum").textContent = "#" + srv.server;
  document.getElementById("statSrvCd").textContent = fmtCd(srv.target - Date.now());
  document.getElementById("weekStrip").innerHTML = list.slice(heroIdx, heroIdx + 7).map(e => {
    const isT = midnight(e.date).getTime() === midnight(today).getTime();
    return `<button class="week-card${isT ? " today" : ""}" data-name="${e.name}">
      <span class="week-dow">${DOW[e.date.getDay()].toUpperCase()} ${e.date.getDate()}</span>
      <img class="week-sprite" src="${sprite(e.name)}" alt="" loading="lazy">
      <span class="week-name">${clean(e.name)}</span>
    </button>`;
  }).join("");
  const favEl = document.getElementById("favList");
  const favEmpty = document.getElementById("favEmpty");
  if (state.favs.length) {
    favEmpty.classList.add("hidden");
    favEl.innerHTML = state.favs.map(n => {
      const nx = list.find(e => e.name === n && midnight(e.date) >= midnight(today));
      const nextLabel = nx ? (midnight(nx.date).getTime() === midnight(today).getTime() ? "Today" : DOW[nx.date.getDay()] + " " + nx.date.getDate()) : "—";
      return `<button class="fav-chip" data-name="${n}"><img src="${sprite(n)}" alt="" loading="lazy"><div><div>${clean(n)}</div><div class="fav-next">${nextLabel}</div></div></button>`;
    }).join("");
  } else { favEl.innerHTML = ""; favEmpty.classList.remove("hidden"); }

}

function openHappyDay(d) {
  const anchor = new Date(new Date().getFullYear(), new Date().getMonth() + state.rotOffset, 1);
  const y = anchor.getFullYear(), mo = anchor.getMonth();
  const e = entryFor(y, mo, d);
  if (!e) return;
  const rows = happyRows(e.name);
  const dt = new Date(y, mo, d);
  if (rows.length === 1) { openHappySheet(rows[0], e.name, dt.getTime()); return; }
  document.getElementById("hxDayTitle").textContent = DOW[dt.getDay()] + " " + d + " " + MON[mo];
  document.getElementById("hxDayWith").innerHTML = '<span class="rot-tag">Rotates with ' + e.name + '</span>';
  document.getElementById("hxDayList").innerHTML = rows.map((r, ri) => `<span class="hx-row" data-hx="${ri}" data-hxwith="${e.name}" data-hxday="${dt.getTime()}" style="display:flex;align-items:center;gap:12px;cursor:pointer">
    ${happySprites(r, 44)}
    <span style="min-width:0;text-align:left">
      <span class="rot-name" style="display:block">${r.title}</span>
      <span class="rot-sub" style="display:flex;align-items:center;gap:5px;margin-top:2px"><i style="width:6px;height:6px;border-radius:50%;background:${CO_CAT[r.cat].c}"></i>${CO_CAT[r.cat].label}</span>
    </span></span>`).join("");
  document.getElementById("hxDayOverlay").classList.add("open");
}

function openHappySheet(row, withName, dayMs) {
  if (row.cat === "gears") { openGear(row, withName, dayMs); return; }
  const meta = CO_CAT[row.cat];
  document.getElementById("hxSprites").innerHTML = happySprites(row, row.mons.length > 1 ? 74 : 96);
  document.getElementById("hxName").textContent = row.title;
  document.getElementById("hxCat").innerHTML = '<span class="rot-tag"><i style="background:' + meta.c + '"></i>' + meta.label + '</span>';
  document.getElementById("hxWith").textContent = withName;
  const day = new Date(dayMs);
  document.getElementById("hxDay").textContent = DOW[day.getDay()] + " " + day.getDate() + " " + MON[day.getMonth()];
  const y = day.getFullYear(), mo = day.getMonth();
  const dim = new Date(y, mo + 1, 0).getDate();
  const hits = [];
  for (let i = 1; i <= dim; i++) {
    const e = entryFor(y, mo, i);
    if (!e || i === day.getDate()) continue;
    if (happyRows(e.name).some(r => r.label === row.label)) hits.push(i + " " + MON[mo]);
  }
  document.getElementById("hxDates").textContent = hits.length ? hits.join(" · ") : "No other day this month";
  document.getElementById("hxOverlay").classList.add("open");
}

function renderRotation() {
  const today = new Date();
  const tab0 = state.rotTab || "capsule";
  const input = document.getElementById("rotSearch");
  input.placeholder = ROT_PH[tab0];
  if (input.value !== state.qs[tab0]) input.value = state.qs[tab0];
  document.getElementById("favFilter").style.display = tab0 === "capsule" ? "" : "none";
  document.querySelectorAll("#rotTabs .wx-tab").forEach(t => t.classList.toggle("on", t.dataset.rottab === tab0));
  const q = state.qs[tab0].trim().toLowerCase();
  const favSet = new Set(state.favs);
  const upcoming = entries().filter(e => midnight(e.date) >= midnight(today));
  const favOn = tab0 === "capsule" && state.favOnly;
  const showResults = q.length >= 2 || favOn;
  document.getElementById("rotResults").classList.toggle("hidden", !showResults);
  document.getElementById("rotBody").classList.toggle("hidden", showResults);
  document.getElementById("rotViewSw").style.visibility = showResults || tab0 === "flash" ? "hidden" : "";
  const dmy = d => DOW[d.getDay()] + " " + d.getDate() + " " + MON[d.getMonth()];
  const none = '<div class="empty"><p>No matches</p></div>';
  if (showResults && tab0 === "capsule") {
    const results = (q.length >= 2 ? upcoming.filter(e => e.name.toLowerCase().includes(q)) : upcoming.filter(e => favSet.has(e.name))).slice(0, 30);
    document.getElementById("rotResults").innerHTML = results.length
      ? results.map(e => `<button class="result-row" data-name="${e.name}"><img src="${sprite(e.name)}" alt="" loading="lazy"><span class="result-name">${e.name}</span><span class="result-date">${dmy(e.date)}</span></button>`).join("")
      : none;
  } else if (showResults && tab0 === "happy") {
    rotHxHits = [];
    upcoming.slice(0, 120).forEach(e => happyRows(e.name).forEach((r, ri) => {
      if (rotHxHits.length < 30 && (r.title + " " + r.label).toLowerCase().includes(q)) rotHxHits.push({ r, ri, with: e.name, ms: e.date.getTime() });
    }));
    document.getElementById("rotResults").innerHTML = rotHxHits.length
      ? rotHxHits.map((x, i) => `<button class="result-row" data-hxr="${i}" style="text-align:left">${happySprites(x.r, 36)}<span class="result-name">${x.r.title}</span><span class="result-date">${dmy(new Date(x.ms))}</span></button>`).join("")
      : none;
  } else if (showResults && tab0 === "flash") {
    const fw = flashWeek(), hits = [];
    FLASH.forEach((list, k) => list.forEach(([n, id]) => { if (n.toLowerCase().includes(q)) hits.push({ n, id, k, ahead: (k - fw.live + 7) % 7 }); }));
    hits.sort((a, b) => a.ahead - b.ahead);
    document.getElementById("rotResults").innerHTML = hits.length
      ? hits.map(x => `<button class="result-row" data-flr="${x.k}">${x.id ? `<img src="${typeof x.id === "string" ? x.id.replace("/go/normal/", "/go/shiny/") : ART_3D + "shiny/" + x.id + ".png"}" alt="" loading="lazy">` : '<span class="fl-ph">' + x.n[0] + '</span>'}<span class="result-name">${x.n}</span><span class="result-date" style="width:auto;${x.ahead ? "" : "color:var(--green)"}">${x.ahead ? "Fri " + flashStart(x.k, fw).getDate() + " " + MON[flashStart(x.k, fw).getMonth()] : "Live now"}</span></button>`).join("")
      : none;
  } else {
    if (state.rotOffset < 0) state.rotOffset = 0;
    const anchor = new Date(today.getFullYear(), today.getMonth() + state.rotOffset, 1);
    const y = anchor.getFullYear(), mo = anchor.getMonth();
    const dim = new Date(y, mo + 1, 0).getDate();
    const tab = state.rotTab || "capsule";
    document.getElementById("rotMonth").textContent = MONL[mo] + " " + y;
    document.getElementById("rotPrev").disabled = state.rotOffset === 0;
    document.getElementById("rotPrev").style.opacity = state.rotOffset === 0 ? "0.28" : "";
    document.getElementById("rotPrev").style.pointerEvents = state.rotOffset === 0 ? "none" : "";
    document.querySelectorAll("#rotTabs .wx-tab").forEach(t => t.classList.toggle("on", t.dataset.rottab === tab));
    const isFlash = tab === "flash";
    document.getElementById("rotFlash").classList.toggle("hidden", !isFlash);
    document.getElementById("rotNav").style.display = isFlash ? "none" : "";
    document.getElementById("rotBars").style.display = isFlash ? "none" : "";
    if (isFlash) {
      document.getElementById("rotLegend").style.display = "none";
      renderFlash();
      document.getElementById("favFilter").classList.toggle("on", state.favOnly);
      document.getElementById("favFilter").textContent = state.favs.length ? "★ Watchlist · " + state.favs.length : "★ Watchlist";
      return;
    }
    document.querySelectorAll("#rotViewSw [data-rotview]").forEach(b => {
      const on = b.dataset.rotview === (state.rotView || "list");
      b.style.background = on ? "var(--s0)" : "transparent";
      b.style.color = on ? "var(--gold-text)" : "var(--dim)";
      b.style.boxShadow = on ? "0 1px 3px rgba(0,0,0,0.35)" : "none";
    });
    const legend = document.getElementById("rotLegend");
    if (!legend.innerHTML) legend.innerHTML = Object.keys(CO_CAT).map(k =>
      `<span style="display:flex;align-items:center;gap:6px;font-family:var(--mono);font-size:0.55rem;letter-spacing:0.08em;text-transform:uppercase;color:var(--muted)"><i style="width:7px;height:7px;border-radius:50%;background:${CO_CAT[k].c}"></i>${CO_CAT[k].label}</span>`).join("");
    const t0 = +midnight(today);

    if ((state.rotView || "list") === "cal") {
      let grid = DOW.slice(1).concat(DOW[0]).map(d => `<div class="cal-head">${d[0]}</div>`).join("");
      const lead = (new Date(y, mo, 1).getDay() + 6) % 7;
      for (let i2 = 0; i2 < lead; i2++) grid += '<div class="cal-cell empty"></div>';
      for (let d = 1; d <= dim; d++) {
        const e = entryFor(y, mo, d);
        const dt = new Date(y, mo, d);
        const isToday = +midnight(dt) === t0;
        if (!e) { grid += '<div class="cal-cell empty"></div>'; continue; }
        if (tab === "capsule") {
          const tier = capsuleTier[e.name];
          grid += `<button class="cal-cell${isToday ? " today" : ""}" data-name="${e.name}">
            <span class="cal-num">${d}</span>
            <img src="${sprite(e.name)}" alt="" loading="lazy">
            ${tier ? `<span style="width:6px;height:6px;border-radius:50%;background:${CO_CAT[tier].c}"></span>` : ""}
            ${favSet.has(e.name) ? '<span class="cal-star">★</span>' : ""}</button>`;
        } else {
          const rows = happyRows(e.name);
          const cats = [...new Set(rows.map(r => r.cat))];
          grid += `<button class="cal-cell${isToday ? " today" : ""}${rows.some(r => r.cat === "gears") ? " has-gear" : ""}"${rows.length ? ` data-goday="${d}"` : ""} style="${rows.length ? "" : "opacity:.3"};justify-content:space-between">
            <span class="cal-num">${d}</span>
            ${rows.length ? `<span style="display:flex;justify-content:center;gap:1px">${rows.filter(r => r.mons.length).slice(0, 2).map(r =>
              happySprites(r, rows.length > 1 ? 22 : 28)).join("")}</span>` : ""}
            ${gearEmblems(rows)}
            ${rows.length ? `<span style="display:flex;align-items:center;gap:3px;margin-bottom:1px">${cats.map(c =>
              `<i style="width:5px;height:5px;border-radius:50%;background:${CO_CAT[c].c}"></i>`).join("")}${rows.length > 1
              ? `<span style="font-family:var(--mono);font-size:0.46rem;color:var(--dim);margin-left:1px">${rows.length}</span>` : ""}</span>` : ""}
          </button>`;
        }
      }
      document.getElementById("rotBars").innerHTML = '<div class="cal-grid">' + grid + '</div>';
      legend.style.display = "flex";
      document.getElementById("favFilter").classList.toggle("on", state.favOnly);
      document.getElementById("favFilter").textContent = state.favs.length ? "★ Watchlist · " + state.favs.length : "★ Watchlist";
      return;
    }

    let html = "";
    for (let d = 1; d <= dim; d++) {
      const e = entryFor(y, mo, d);
      if (!e) continue;
      const dt = new Date(y, mo, d);
      const md = +midnight(dt);
      const isToday = md === t0, past = md < t0;
      const dateCol = `<span class="rot-date"><span class="rot-dow" style="display:block">${DOW[dt.getDay()]}</span><span class="rot-day" style="display:block">${d}</span></span>`;
      if (tab === "capsule") {
        const tier = capsuleTier[e.name];
        html += `<button class="rot-bar${isToday ? " today" : ""}${past ? " past" : ""}" data-md="${md}" data-name="${e.name}">
          ${dateCol}
          <img src="${sprite(e.name)}" alt="" loading="lazy">
          <span class="rot-body">
            <span class="rot-name" style="display:block">${e.name}${favSet.has(e.name) ? ' <span style="color:var(--gold-text)">★</span>' : ""}</span>
            <span class="rot-sub" style="display:block">${(pokemonTypes[e.name] || []).join(" · ") || "Legendary"}</span>
          </span>
          ${tier ? `<span class="rot-tag"><i style="background:${CO_CAT[tier].c}"></i>${tier === "team" ? "Universal support" : "Support"}</span>` : ""}
        </button>`;
      } else {
        const rows = happyRows(e.name);
        if (!rows.length) continue;
        html += `<div class="rot-bar${isToday ? " today" : ""}${past ? " past" : ""}" data-md="${md}" style="align-items:flex-start">
          ${dateCol}
          <span class="rot-body" style="display:flex;flex-direction:column;gap:8px">
            ${rows.map((r, ri) => `<span class="hx-row" data-hx="${ri}" data-hxwith="${e.name}" data-hxday="${dt.getTime()}" style="display:flex;align-items:center;gap:10px;cursor:pointer">
              ${happySprites(r, 38)}
              <span style="min-width:0">
                <span class="rot-name" style="display:block">${r.title}</span>
                <span class="rot-sub" style="display:flex;align-items:center;gap:5px;margin-top:2px"><i style="width:6px;height:6px;border-radius:50%;background:${CO_CAT[r.cat].c}"></i>${CO_CAT[r.cat].label}</span>
              </span></span>`).join("")}
          </span>
        </div>`;
      }
    }
    document.getElementById("rotBars").innerHTML = html || '<div class="empty"><p>Nothing scheduled this month</p></div>';
    legend.style.display = tab === "happy" ? "flex" : "none";
    /* Park today (or the next upcoming day) at the top; past days stay above */
    if (state.view === "rotation") {
      let cur = null;
      if (state.jumpDay) {
        const target = +midnight(new Date(y, mo, state.jumpDay));
        cur = Array.from(document.querySelectorAll("#rotBars .rot-bar")).find(b => Number(b.dataset.md) === target) || null;
        state.jumpDay = null;
      }
      if (!cur) cur = document.querySelector("#rotBars .rot-bar.today");
      if (!cur) cur = Array.from(document.querySelectorAll("#rotBars .rot-bar")).find(b => Number(b.dataset.md) >= t0) || null;
      const park = () => {
        if (!cur) return;
        const top = cur.getBoundingClientRect().top + window.scrollY - 10;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      };
      park();
      requestAnimationFrame(park);
    }
  }
  document.getElementById("favFilter").classList.toggle("on", state.favOnly);
  document.getElementById("favFilter").textContent = state.favs.length ? "★ Watchlist · " + state.favs.length : "★ Watchlist";
}

function renderEvents() {
  const c = getCountry();
  const sn = localNow();
  document.getElementById("evDate").textContent = sn.toLocaleDateString("en-GB", { weekday:"long", day:"numeric", month:"long" }) + " · " + c.short;
  const evs = DAILY_EVENTS.map(e => Object.assign({}, e, eventStatus(e))).sort((a, b) => (b.live - a.live) || (a.ms - b.ms));
  document.getElementById("eventsFull").innerHTML = evs.map(e => `
    <div class="event-item${e.live ? " live" : ""}">
      <div class="event-ico">${evIcon(e)}</div>
      <div class="event-body"><div class="event-name">${e.name}</div><div class="event-desc">${e.desc} · ${e.at} ${c.short}</div></div>
      <div class="event-right"><div class="event-cd">${fmtCd(e.ms)}</div><div class="event-status">${e.live ? "ENDS IN" : (e.ms < 3600000 ? "SOON" : "STARTS IN")}</div></div>
    </div>`).join("");
}

function renderServer() {
  const c = getCountry();
  const srv = serverInfo();
  const srvMs = srv.target - Date.now();
  document.getElementById("serverNum").textContent = "#" + srv.server;
  document.getElementById("serverWhen").textContent = fmtDateTimeInTz(srv.target) + " " + c.short;
  const blocks = [
    { v: pad2(Math.floor(srvMs / 86400000)), u: "DAYS" },
    { v: pad2(Math.floor(srvMs / 3600000) % 24), u: "HRS" },
    { v: pad2(Math.floor(srvMs / 60000) % 60), u: "MIN" },
    { v: pad2(Math.floor(srvMs / 1000) % 60), u: "SEC" }
  ];
  document.getElementById("serverBlocks").innerHTML = blocks.map(b => `<div class="cd-block"><div class="cd-val">${b.v}</div><div class="cd-unit">${b.u}</div></div>`).join("");
  document.getElementById("serverList").innerHTML = Array.from({ length: 6 }, (_, i) => {
    const t = new Date(srv.target.getTime() + i * 604800000);
    return `<div class="server-row${i === 0 ? " next" : ""}"><span class="num">#${srv.server + i}</span><span class="when">${fmtDateTimeInTz(t)}</span><span class="away">${i === 0 ? "next up" : i + " wk"}</span></div>`;
  }).join("");
}

function renderWeather() {
  document.querySelectorAll(".wx-tab").forEach(t => t.classList.toggle("on", t.dataset.wxtab === state.wxTab));
  document.getElementById("wxNow").classList.toggle("hidden", state.wxTab !== "now");
  document.getElementById("wxCalendar").classList.toggle("hidden", state.wxTab !== "calendar");
  document.getElementById("wxFind").classList.toggle("hidden", state.wxTab !== "find");
  document.getElementById("wxAlerts").classList.toggle("hidden", state.wxTab !== "alerts");

  if (!wx) return;
  const now = Date.now();
  const all = wx.allEvents().map(e => wx.withType(e));
  const current = all.find(e => e.startMs <= now && now < e.endMs) || null;
  const next = all.find(e => e.startMs > now) || null;
  const picked = state.wxSel ? (all.find(e => e.date === state.wxSel.date && e.start === state.wxSel.start && e.vi === state.wxSel.vi)
    || all.find(e => e.date === state.wxSel.date && e.vi === state.wxSel.vi)) : null;
  const hero = picked || current || next;
  const meta = hero ? (WMETA[hero.vi] || { en: hero.vi, c: "#8C94A3" }) : { en: "", c: "#5aa7d8" };
  const heroLive = !!hero && hero.startMs <= now && now < hero.endMs;
  const age = wx.lastSync ? Math.round((now - wx.lastSync) / 1000) : null;
  const todayDmy = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Hong_Kong", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date()).replace(/\//g, "-");
  const dayTitle = dmy => {
    if (dmy === todayDmy) return "Today";
    const [d, m, y] = dmy.split("-").map(Number);
    return DOW[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] + " " + d + " " + MON[m - 1];
  };
  const stateOf = e => (e.startMs <= now && now < e.endMs) ? "LIVE" : (e.endMs <= now ? "DONE" : "SOON");

  const ctry = getCountry();
  document.getElementById("wxTitle").textContent = wx.loading ? "Syncing…" : hero ? meta.en : "All quiet";
  document.getElementById("wxKicker").textContent = heroLive ? "Happening now" : picked ? "Selected window" : hero ? "Next event" : "No events ahead";
  document.getElementById("wxKicker").className = "kicker " + (heroLive ? "green" : "");
  document.getElementById("wxWindow").textContent = hero
    ? (hero.end === "24:00" ? "All day · " + dayTitle(hero.date) : fmtTimeInTz(hero.startMs) + " – " + fmtTimeInTz(hero.endMs) + " " + ctry.short)
    : "Nothing in the next three days";
  document.getElementById("wxIcon").src = hero && WICON[hero.vi] ? WICON[hero.vi] : BLANK;
  const heroDone = !!hero && hero.endMs <= now;
  document.getElementById("wxCd").textContent = hero ? (heroDone ? "Ended" : fmtCd(heroLive ? hero.endMs - now : hero.startMs - now)) : "--:--:--";
  document.getElementById("wxCdLabel").textContent = hero && !heroDone ? (heroLive ? "until it ends" : "until it starts") : "";
  document.getElementById("wxSync").textContent = wx.error ? "Reconnecting" : (wx.loading || (wx.fetching && !wx.lastSync)) ? "Fetching" : age !== null ? "Synced " + (age < 5 ? "just now" : age + "s ago") : "Live";
  document.getElementById("wxDot").className = "dot " + (wx.error ? "red" : wx.fetching ? "gold" : "green");
  document.getElementById("wxHero").style.background = "linear-gradient(155deg," + meta.c + "26,var(--s0))";
  document.getElementById("wxHero").style.borderColor = meta.c + "3d";
  document.getElementById("spawnHeading").textContent = heroLive ? "Appearing now" : heroDone ? "Appeared" : "Will appear";
  if (hero && !((hero.normal || []).length || (hero.premium || []).length)) wx.ensureSpawns(hero.date);

  let groups = "";
  if (hero && hero.normal && hero.normal.length) {
    groups += '<div class="kicker" style="margin-top:12px">Common</div><div class="spawn-grid">' +
      hero.normal.map(m => `<div class="spawn-mon"><img src="${m.img3d || m.img}" alt="" onerror="this.onerror=null;this.src='${m.img}'"><span>${m.name}</span></div>`).join("") + "</div>";
  }
  if (hero && hero.premium && hero.premium.length) {
    groups += '<div class="kicker gold" style="margin-top:12px">Premium</div><div class="spawn-grid">' +
      hero.premium.map(m => `<div class="spawn-mon"><img src="${m.img3d || m.img}" alt="" onerror="this.onerror=null;this.src='${m.img}'"><span>${m.name}</span></div>`).join("") + "</div>";
  }
  if (!groups) groups = !hero ? '<div class="empty"><p>Spawn list loads with the live feed</p></div>'
    : hero.checked ? '<div class="empty"><p>No special spawns listed for this weather</p></div>'
    : '<div class="empty"><p>Loading spawn list…</p></div>';
  document.getElementById("spawnGroups").innerHTML = groups;

  document.getElementById("wxDays").innerHTML = (wx.days || []).map(d => {
    return `<div><div class="wx-day-title">${dayTitle(d.date)}</div>${(d.events || []).map(e => {
      const m2 = WMETA[e.vi] || { en: e.vi, c: "#8C94A3" };
      const st = stateOf(e);
      return `<button class="wx-event" data-wx="${d.date}|${e.start}|${e.vi}">
        <span class="rail" style="background:${m2.c}"></span>
        <img src="${WICON[e.vi] || BLANK}" alt="">
        <span class="wx-event-name">${m2.en}</span>
        <span class="wx-event-window">${e.end === "24:00" ? "All day" : fmtTimeInTz(e.startMs) + " – " + fmtTimeInTz(e.endMs)}</span>
        <span class="wx-event-tag" style="color:${st === "LIVE" ? "var(--green)" : st === "DONE" ? "var(--dim)" : m2.c}">${st}</span>
      </button>`;
    }).join("")}</div>`;
  }).join("");

  // Calendar
  const year = state.wxYear || Number(new Intl.DateTimeFormat("en", { timeZone: "Asia/Hong_Kong", year: "numeric" }).format(new Date()));
  const month = state.wxMonth || 1;
  const byDay = wx.monthDays ? wx.monthDays(month, year) : {};
  const wxTypeCount = wx.monthTypeCount ? wx.monthTypeCount(month, year) : 0;
  document.getElementById("wxMonthLabel").textContent = MONL[month - 1] + " " + year;
  { const hk = serverNow(), atCur = year * 12 + month <= hk.getFullYear() * 12 + hk.getMonth() + 1, pb = document.getElementById("wxMonthPrev");
    pb.disabled = atCur; pb.style.opacity = atCur ? "0.25" : ""; pb.style.pointerEvents = atCur ? "none" : ""; }
  document.getElementById("wxMonthRefresh").textContent = wx.monthRefreshing ? "Refreshing…" : "Refresh";
  document.getElementById("wxMonthStatus").textContent = wx.monthLoading
    ? "Loading " + wxTypeCount + "/9 types…"
    : wxTypeCount === 9
      ? Object.keys(byDay || {}).length + " days mapped"
      : wxTypeCount + "/9 types · tap retry";
  document.getElementById("wxMonthStatus").classList.toggle("wx-status-retry", !wx.monthLoading && wxTypeCount < 9);
  const dim = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const lead = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  let cells = "";
  for (let i = 0; i < lead; i++) cells += '<div class="cal-cell empty"></div>';
  for (let d = 1; d <= dim; d++) {
    const list = (byDay && byDay[String(d)]) || [];
    const isToday = todayDmy === pad2(d) + "-" + pad2(month) + "-" + year;
    const isPicked = state.wxDay === d;
    // One icon per weather type that day (×N if it happens more than once), max 4 + overflow count
    const counts = {}; list.forEach(e => { counts[e.vi] = (counts[e.vi] || 0) + 1; });
    const types = WORDER.filter(vi => counts[vi]);
    const shown = types.slice(0, types.length > 4 ? 3 : 4);
    const icons = shown.map(vi => `<span style="position:relative;width:22px;height:22px;display:grid;place-items:center" title="${(WMETA[vi]||{}).en||vi}"><img src="${WICON[vi]||BLANK}" alt="" style="width:22px;height:22px;margin:0;object-fit:contain">${counts[vi] > 1 ? `<b style="position:absolute;right:-3px;bottom:-3px;min-width:12px;height:12px;padding:0 2px;border-radius:6px;background:var(--s3);border:1px solid var(--line);font:700 0.5rem/10px var(--mono);color:var(--ink);text-align:center">${counts[vi]}</b>` : ""}</span>`).join("")
      + (types.length > shown.length ? `<span style="width:22px;height:22px;display:grid;place-items:center;border-radius:7px;background:var(--s2);font:600 0.58rem var(--mono);color:var(--muted)">+${types.length - shown.length}</span>` : "");
    cells += `<button class="cal-cell${isToday ? " today" : ""}" data-wxday="${d}" style="${isPicked ? "border-color:rgba(var(--gold-rgb),.55);background:rgba(var(--gold-rgb),.14)" : ""}">
      <span class="cal-num">${d}</span><div style="display:grid;grid-template-columns:repeat(2,22px);gap:3px;justify-content:center;margin-top:4px">${icons}</div></button>`;
  }
  document.getElementById("wxCells").innerHTML = cells;
  const legend = document.getElementById("wxCalLegend");
  if (legend && !legend.childElementCount) legend.innerHTML = WORDER.filter(vi => vi !== "Trời đẹp").map(vi =>
    `<span style="display:flex;align-items:center;gap:6px;font-size:0.72rem;color:var(--soft)"><img src="${WICON[vi]||BLANK}" alt="" style="width:18px;height:18px;object-fit:contain">${(WMETA[vi]||{}).en||vi}</span>`).join("");
  const pickedList = (byDay && state.wxDay && byDay[String(state.wxDay)]) || [];
  document.getElementById("wxPickedLabel").textContent = state.wxDay
    ? pickedList.length + " events on " + state.wxDay + " " + MON[month - 1]
    : "Pick a day to list its weather";
  const pDmy = state.wxDay ? pad2(state.wxDay) + "-" + pad2(month) + "-" + year : null;
  const pCache = pDmy && wx.spawnCache[pDmy];
  const pFull = (pCache ? wx.applySpawns(pickedList, pCache) : pickedList).map(e => wx.withType(e));
  const nowMs = Date.now();
  const monGrid = (label, gold, list) => list && list.length ? `<div class="kicker${gold ? " gold" : ""}" style="margin-top:12px">${label}</div><div class="spawn-grid">` +
    list.map(m => `<div class="spawn-mon"><img src="${m.img3d || m.img}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${m.img}'"><span>${m.name}</span></div>`).join("") + "</div>" : "";
  document.getElementById("wxPickedEvents").innerHTML = pFull.map((e, i) => {
    const m2 = WMETA[e.vi] || { en: e.vi, c: "#8C94A3" };
    const key = pDmy + "|" + e.start + "|" + e.vi, open = state.wxCalOpen === key;
    const allDay = e.end === "24:00";
    const win = allDay ? "All day" : fmtTimeInTz(e.startMs) + " – " + fmtTimeInTz(e.endMs) + " " + ctry.short;
    let body = "";
    if (open) {
      const live = e.startMs <= nowMs && nowMs < e.endMs, done = e.endMs <= nowMs;
      const mins = Math.round((e.endMs - e.startMs) / 60000);
      const dur = allDay ? "All day" : (mins >= 60 ? Math.floor(mins / 60) + "h" + (mins % 60 ? " " + (mins % 60) + "m" : "") : mins + "m");
      const status = done ? "Ended" : live ? "Live · ends in " + fmtCd(e.endMs - nowMs) : "Starts in " + fmtCd(e.startMs - nowMs);
      const spawns = monGrid("Common", false, e.normal) + monGrid("Premium", true, e.premium);
      const failed = ((wx.calFail || {})[pDmy] || {}).n >= 2;
      const sp = spawns || (pCache || e.checked || (wx.spawnEmpty || {})[pDmy]
        ? '<div class="empty" style="padding:14px 0 4px"><p>No special spawns listed for this weather</p></div>'
        : failed
        ? '<div class="empty" style="padding:14px 0 4px"><p>Spawn list unavailable right now</p><button type="button" data-wxcal-retry="' + pDmy + '" style="margin-top:8px;font:600 0.72rem var(--mono);color:var(--gold-text);padding:6px 10px">Tap to retry</button></div>'
        : '<div class="empty" style="padding:14px 0 4px"><p>Loading spawn list…</p></div>');
      body = `<div style="padding:4px 14px 14px">
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">
          <div style="padding:8px 10px;border-radius:10px;background:var(--s2)"><div style="font:600 0.55rem var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)">Time</div><div style="font-size:0.78rem;font-weight:600;margin-top:3px">${allDay ? "All day" : fmtTimeInTz(e.startMs) + "–" + fmtTimeInTz(e.endMs)}</div></div>
          <div style="padding:8px 10px;border-radius:10px;background:var(--s2)"><div style="font:600 0.55rem var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)">Lasts</div><div style="font-size:0.78rem;font-weight:600;margin-top:3px">${dur}</div></div>
          <div style="padding:8px 10px;border-radius:10px;background:var(--s2)"><div style="font:600 0.55rem var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)">Status</div><div style="font-size:0.78rem;font-weight:600;margin-top:3px;color:${live ? "var(--green)" : "var(--ink)"}" data-wxcal-cd="${i}">${done ? "Ended" : live ? "Live" : "Upcoming"}</div></div>
        </div>
        <div style="font-family:var(--mono);font-size:0.66rem;color:var(--soft);margin-top:8px">${status}</div>
        <div class="kicker" style="margin-top:14px;margin-bottom:0">${done ? "Appeared" : live ? "Appearing now" : "Will appear"}</div>
        ${sp}
      </div>`;
    }
    return `<div style="border-radius:16px;background:var(--s1);border:1px solid ${open ? m2.c + "66" : "var(--line)"};overflow:hidden">
      <button class="wx-event" data-wxcal="${key}" type="button" style="width:100%;margin:0;text-align:left;border:0;border-radius:0;background:transparent">
        <span class="rail" style="background:${m2.c}"></span><img src="${WICON[e.vi]||BLANK}" alt=""><span class="wx-event-name">${m2.en}</span><span class="wx-event-window">${win}</span>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="flex-shrink:0;margin-left:6px;color:var(--muted);transition:transform .2s;transform:rotate(${open ? 180 : 0}deg)"><path d="M6 9l6 6 6-6"/></svg>
      </button>${body}</div>`;
  }).join("");
  // Fetch the opened day's spawns: throttled per day (20s after a failure), max 2 tries, then a tap-to-retry message
  wx.calFail = wx.calFail || {};
  const cf = pDmy ? wx.calFail[pDmy] : null;
  const openVi = state.wxCalOpen ? state.wxCalOpen.split("|")[2] : null;
  if (state.wxCalOpen && pDmy && state.wxCalOpen.startsWith(pDmy + "|") && !pCache && !(wx.spawnEmpty || {})[pDmy] && !wx.typeSpawns[openVi]
      && wx.calSpawnBusy !== pDmy && !(cf && (cf.n >= 2 || Date.now() - cf.at < 20000))) {
    wx.calSpawnBusy = pDmy;
    wx.fetchSpawns(pDmy, true)
      .catch(() => { const c = wx.calFail[pDmy] || { n: 0 }; wx.calFail[pDmy] = { n: c.n + 1, at: Date.now() }; })
      .then(() => { wx.calSpawnBusy = null; if (state.view === "weather") renderWeather(); });
  }

  // Find
  document.getElementById("wxTypeChips").innerHTML = WORDER.map(vi => {
    const m2 = WMETA[vi];
    const on = state.wxType === vi;
    return `<button class="type-chip" data-wtype="${vi}" style="cursor:pointer;border:1px solid ${on ? m2.c + "77" : "var(--line)"};background:${on ? m2.c + "22" : "var(--s1)"};color:${on ? m2.c : "var(--muted)"}">${m2.en}</button>`;
  }).join("");
  const q = state.wxQuery.trim().toLowerCase();
  let hits = all.slice();
  if (state.wxType) hits = hits.filter(e => e.vi === state.wxType);
  if (q.length >= 2) {
    hits = hits.filter(e => {
      const en = ((WMETA[e.vi] || {}).en || "").toLowerCase();
      const mons = [].concat(e.normal || [], e.premium || []).map(m => m.name.toLowerCase());
      return en.includes(q) || e.vi.toLowerCase().includes(q) || mons.some(n => n.includes(q));
    });
  } else if (!state.wxType) hits = [];
  document.getElementById("wxHits").innerHTML = hits.map(e => {
    const m2 = WMETA[e.vi] || { en: e.vi, c: "#8C94A3" };
    const mons = [].concat(e.normal || [], e.premium || []);
    const st = stateOf(e);
    return `<button class="result-row" data-wx="${e.date}|${e.start}|${e.vi}">
      <img src="${WICON[e.vi]||BLANK}" alt="" style="width:28px;height:28px">
      <span class="result-name">${m2.en}</span>
      <span class="result-date">${dayTitle(e.date)} · ${fmtTimeInTz(e.startMs)}${mons.length ? " · " + mons.length + " spawns" : ""}</span>
    </button>`;
  }).join("");
  document.getElementById("wxFindHint").classList.toggle("hidden", hits.length > 0 || (q.length < 2 && !state.wxType));
  document.getElementById("wxFindHint").innerHTML = `<p>${q.length >= 2 || state.wxType ? "No windows match" : "Type a Pokémon or pick a weather type"}</p>`;

  // Alerts
  document.getElementById("notifText").textContent = state.notif === "granted"
    ? "Notifications are enabled. Alerts fire for weather types switched on."
    : state.notif === "denied"
    ? "Notifications are blocked in browser settings for this page."
    : "Allow notifications to get a heads-up before a weather window opens.";
  document.getElementById("notifBtn").textContent = state.notif === "granted" ? "Enabled" : state.notif === "denied" ? "Blocked" : "Enable notifications";
  document.getElementById("wxAlertRows").innerHTML = WORDER.map(vi => {
    const m2 = WMETA[vi];
    const on = state.alerts[vi] !== false;
    return `<button class="wx-event" data-alert="${vi}" style="opacity:${on ? 1 : 0.55};border-color:${on ? m2.c + "44" : "var(--line)"};background:${on ? m2.c + "14" : "var(--s0)"}">
      <img src="${WICON[vi]||BLANK}" alt=""><span class="wx-event-name">${m2.en}</span>
      <span class="wx-event-tag" style="color:${on ? m2.c : "var(--dim)"}">${on ? "ON" : "OFF"}</span>
    </button>`;
  }).join("");
}

function render() {
  renderClocks();
  if (state.view === "board") renderBoard();
  else if (state.view === "rotation") renderRotation();
  else if (state.view === "weather") renderWeather();
  else if (state.view === "events") renderEvents();
  else if (state.view === "server") renderServer();
}

const THEMES = [
  { id: "orange",   name: "Flareon",  c: "#ef6a2b", mon: 136 },
  { id: "jolteon",  name: "Jolteon",  c: "#ffd93b", mon: 135 },
  { id: "leafeon",  name: "Leafeon",  c: "#7fc85c", mon: 470 },
  { id: "vaporeon", name: "Vaporeon", c: "#4f9fe0", mon: 134 },
  { id: "glaceon",  name: "Glaceon",  c: "#8fd8e8", mon: 471 },
  { id: "espeon",   name: "Espeon",   c: "#b98ae0", mon: 196 },
  { id: "sylveon",  name: "Sylveon",  c: "#ff9dc2", mon: 700 },
  { id: "umbreon",  name: "Umbreon", c: "#4a4a4f", mon: 197 },
  { id: "daily",    name: "Today's legendary", c: null, mon: null, daily: true }
];
/* Daily theme: accent comes from today's legendary artwork (falls back to its type colour) */
function dailyName() {
  // Same "today" as the Board hero card, so the accent always matches the legendary shown there
  const n = new Date(), e = entryFor(n.getFullYear(), n.getMonth(), n.getDate());
  return e ? e.name : null;
}
function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
/* OKLab helpers: keep the artwork's real hue + chroma, normalise only perceived lightness */
const s2l = c => (c /= 255) <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
const l2s = c => Math.round(255 * Math.min(1, Math.max(0, c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055)));
function toOklab(r, g, b) {
  r = s2l(r); g = s2l(g); b = s2l(b);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
}
function oklabToLinear(L, A, B) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.2914855480 * B) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
}
function tuneAccent(r, g, b) {
  const [L0, A, B] = toOklab(r, g, b);
  const h = Math.atan2(B, A);
  let C = Math.min(0.22, Math.max(0.1, Math.hypot(A, B) * 1.1));
  const L = Math.min(0.8, Math.max(0.66, 0.6 + 0.25 * L0));
  let lin;
  for (let k = 0; k < 30; k++) { lin = oklabToLinear(L, C * Math.cos(h), C * Math.sin(h)); if (lin.every(v => v >= -0.001 && v <= 1.001)) break; C *= 0.94; }
  return "#" + lin.map(l2s).map(v => v.toString(16).padStart(2, "0")).join("");
}
function typeAccent(name) { const t = (pokemonTypes[name] || [])[0]; const c = typeColors[t] || "#ef6a2b"; return tuneAccent(...hexToRgb(c)); }
function artAccent(src) {
  return new Promise(res => {
    const img = new Image(); img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const cv = document.createElement("canvas"); cv.width = cv.height = 64;
        const cx = cv.getContext("2d"); cx.drawImage(img, 0, 0, 64, 64);
        const px = cx.getImageData(0, 0, 64, 64).data, bins = Array.from({ length: 36 }, () => ({ w: 0, a: 0, b: 0, l: 0 }));
        for (let i = 0; i < px.length; i += 4) {
          if (px[i + 3] < 200) continue;
          const [L, A, B] = toOklab(px[i], px[i + 1], px[i + 2]);
          const C = Math.hypot(A, B);
          if (C < 0.045 || L < 0.22) continue;
          const deg = (Math.atan2(B, A) * 180 / Math.PI + 360) % 360, bn = bins[Math.floor(deg / 10) % 36], w = C * C;
          bn.w += w; bn.a += A * w; bn.b += B * w; bn.l += L * w;
        }
        /* merge each bin with its neighbours so one hue family wins, then use that family's real average colour */
        let best = null, bestW = 0;
        bins.forEach((bn, i) => { const w = bn.w + 0.5 * (bins[(i + 35) % 36].w + bins[(i + 1) % 36].w); if (w > bestW) { bestW = w; best = bn; } });
        if (!best || best.w < 0.05) return res(null);
        const lin = oklabToLinear(best.l / best.w, best.a / best.w, best.b / best.w).map(l2s);
        res(tuneAccent(lin[0], lin[1], lin[2]));
      } catch (e) { res(null); }
    };
    img.onerror = () => res(null);
    img.src = src;
  });
}
let dailyFor = null;
async function applyDaily(force) {
  const name = dailyName();
  if (!name || (!force && name === dailyFor)) return;
  dailyFor = name;
  let c = null;
  try { const s = JSON.parse(localStorage.getItem("lh_daily_c2") || "null"); if (s && s.name === name) c = s.c; } catch (e) {}
  if (!c) { const src = sprite(name); c = (src !== BLANK && await artAccent(src)) || typeAccent(name); }
  try { localStorage.setItem("lh_daily_c2", JSON.stringify({ name, c })); } catch (e) {}
  if (curTheme !== "daily") return;
  const [r, g, b] = hexToRgb(c), root = document.documentElement;
  root.style.setProperty("--gold", c);
  root.style.setProperty("--gold-rgb", r + "," + g + "," + b);
  const dot = document.querySelector('.theme-row[data-theme="daily"] .theme-dot'); if (dot) dot.style.background = c;
  const mon = document.getElementById("abMon"); if (mon) mon.src = sprite(name);
}
setInterval(() => { if (curTheme === "daily") applyDaily(); }, 60000);
const TZ_DATA = "HK|Hong Kong (Server)|Asia/Hong_Kong\nAF|Afghanistan|Asia/Kabul\nAX|Åland Islands|Europe/Mariehamn\nAL|Albania|Europe/Tirane\nDZ|Algeria|Africa/Algiers\nAD|Andorra|Europe/Andorra\nAO|Angola|Africa/Luanda\nAI|Anguilla|America/Anguilla\nAG|Antigua & Barbuda|America/Antigua\nAR|Argentina|America/Argentina/Buenos_Aires\nAM|Armenia|Asia/Yerevan\nAW|Aruba|America/Aruba\nAU|Australia (Brisbane)|Australia/Brisbane\nAU|Australia (Broken Hill)|Australia/Broken_Hill\nAU|Australia (Darwin)|Australia/Darwin\nAU|Australia (Eucla)|Australia/Eucla\nAU|Australia (Lord Howe)|Australia/Lord_Howe\nAU|Australia (Macquarie)|Antarctica/Macquarie\nAU|Australia (Perth)|Australia/Perth\nAT|Austria|Europe/Vienna\nAZ|Azerbaijan|Asia/Baku\nBS|Bahamas|America/Nassau\nBH|Bahrain|Asia/Bahrain\nBD|Bangladesh|Asia/Dhaka\nBB|Barbados|America/Barbados\nBY|Belarus|Europe/Minsk\nBE|Belgium|Europe/Brussels\nBZ|Belize|America/Belize\nBJ|Benin|Africa/Porto-Novo\nBM|Bermuda|Atlantic/Bermuda\nBT|Bhutan|Asia/Thimphu\nBO|Bolivia|America/La_Paz\nBA|Bosnia & Herzegovina|Europe/Sarajevo\nBW|Botswana|Africa/Gaborone\nBR|Brazil (Belem)|America/Belem\nBR|Brazil (Campo Grande)|America/Campo_Grande\nBR|Brazil (Eirunepe)|America/Eirunepe\nBR|Brazil (Noronha)|America/Noronha\nIO|British Indian Ocean Territory|Indian/Chagos\nBN|Brunei|Asia/Brunei\nBG|Bulgaria|Europe/Sofia\nBF|Burkina Faso|Africa/Ouagadougou\nBI|Burundi|Africa/Bujumbura\nKH|Cambodia|Asia/Phnom_Penh\nCM|Cameroon|Africa/Douala\nCA|Canada (Atikokan)|America/Atikokan\nCA|Canada (Blanc-Sablon)|America/Blanc-Sablon\nCA|Canada (Creston)|America/Creston\nCA|Canada (Edmonton)|America/Edmonton\nCA|Canada (Halifax)|America/Halifax\nCA|Canada (Regina)|America/Regina\nCA|Canada (St Johns)|America/St_Johns\nCA|Canada (Toronto)|America/Toronto\nCA|Canada (Vancouver)|America/Vancouver\nCA|Canada (Winnipeg)|America/Winnipeg\nCV|Cape Verde|Atlantic/Cape_Verde\nBQ|Caribbean NL|America/Kralendijk\nKY|Cayman Islands|America/Cayman\nCF|Central African Rep.|Africa/Bangui\nTD|Chad|Africa/Ndjamena\nCL|Chile (Coyhaique)|America/Coyhaique\nCL|Chile (Easter)|Pacific/Easter\nCL|Chile (Santiago)|America/Santiago\nCN|China (Shanghai)|Asia/Shanghai\nCN|China (Urumqi)|Asia/Urumqi\nCX|Christmas Island|Indian/Christmas\nCC|Cocos (Keeling) Islands|Indian/Cocos\nCO|Colombia|America/Bogota\nKM|Comoros|Indian/Comoro\nCG|Congo|Africa/Brazzaville\nCK|Cook Islands|Pacific/Rarotonga\nCR|Costa Rica|America/Costa_Rica\nHR|Croatia|Europe/Zagreb\nCU|Cuba|America/Havana\nCW|Curaçao|America/Curacao\nCY|Cyprus|Asia/Nicosia\nCZ|Czech Republic|Europe/Prague\nDK|Denmark|Europe/Copenhagen\nDJ|Djibouti|Africa/Djibouti\nDM|Dominica|America/Dominica\nDO|Dominican Republic|America/Santo_Domingo\nCD|DR Congo (Kinshasa)|Africa/Kinshasa\nCD|DR Congo (Lubumbashi)|Africa/Lubumbashi\nEC|Ecuador (Galapagos)|Pacific/Galapagos\nEC|Ecuador (Guayaquil)|America/Guayaquil\nEG|Egypt|Africa/Cairo\nSV|El Salvador|America/El_Salvador\nGQ|Equatorial Guinea|Africa/Malabo\nER|Eritrea|Africa/Asmara\nEE|Estonia|Europe/Tallinn\nSZ|Eswatini|Africa/Mbabane\nET|Ethiopia|Africa/Addis_Ababa\nFK|Falkland Islands|Atlantic/Stanley\nFO|Faroe Islands|Atlantic/Faroe\nFJ|Fiji|Pacific/Fiji\nFI|Finland|Europe/Helsinki\nFR|France|Europe/Paris\nGF|French Guiana|America/Cayenne\nPF|French Polynesia (Gambier)|Pacific/Gambier\nPF|French Polynesia (Marquesas)|Pacific/Marquesas\nPF|French Polynesia (Tahiti)|Pacific/Tahiti\nTF|French S. Terr.|Indian/Kerguelen\nGA|Gabon|Africa/Libreville\nGM|Gambia|Africa/Banjul\nGE|Georgia|Asia/Tbilisi\nDE|Germany|Europe/Berlin\nGH|Ghana|Africa/Accra\nGI|Gibraltar|Europe/Gibraltar\nGR|Greece|Europe/Athens\nGL|Greenland (Danmarkshavn)|America/Danmarkshavn\nGL|Greenland (Nuuk)|America/Nuuk\nGL|Greenland (Thule)|America/Thule\nGD|Grenada|America/Grenada\nGP|Guadeloupe|America/Guadeloupe\nGU|Guam|Pacific/Guam\nGT|Guatemala|America/Guatemala\nGG|Guernsey|Europe/Guernsey\nGN|Guinea|Africa/Conakry\nGW|Guinea-Bissau|Africa/Bissau\nGY|Guyana|America/Guyana\nHT|Haiti|America/Port-au-Prince\nHN|Honduras|America/Tegucigalpa\nHU|Hungary|Europe/Budapest\nIS|Iceland|Atlantic/Reykjavik\nIN|India|Asia/Kolkata\nID|Indonesia (Jakarta)|Asia/Jakarta\nID|Indonesia (Jayapura)|Asia/Jayapura\nID|Indonesia (Makassar)|Asia/Makassar\nIR|Iran|Asia/Tehran\nIQ|Iraq|Asia/Baghdad\nIE|Ireland|Europe/Dublin\nIM|Isle of Man|Europe/Isle_of_Man\nIL|Israel|Asia/Jerusalem\nIT|Italy|Europe/Rome\nCI|Ivory Coast|Africa/Abidjan\nJM|Jamaica|America/Jamaica\nJP|Japan|Asia/Tokyo\nJE|Jersey|Europe/Jersey\nJO|Jordan|Asia/Amman\nKZ|Kazakhstan|Asia/Almaty\nKE|Kenya|Africa/Nairobi\nKI|Kiribati (Kanton)|Pacific/Kanton\nKI|Kiribati (Kiritimati)|Pacific/Kiritimati\nKI|Kiribati (Tarawa)|Pacific/Tarawa\nKW|Kuwait|Asia/Kuwait\nKG|Kyrgyzstan|Asia/Bishkek\nLA|Laos|Asia/Vientiane\nLV|Latvia|Europe/Riga\nLB|Lebanon|Asia/Beirut\nLS|Lesotho|Africa/Maseru\nLR|Liberia|Africa/Monrovia\nLY|Libya|Africa/Tripoli\nLI|Liechtenstein|Europe/Vaduz\nLT|Lithuania|Europe/Vilnius\nLU|Luxembourg|Europe/Luxembourg\nMO|Macau|Asia/Macau\nMG|Madagascar|Indian/Antananarivo\nMW|Malawi|Africa/Blantyre\nMY|Malaysia|Asia/Kuala_Lumpur\nMV|Maldives|Indian/Maldives\nML|Mali|Africa/Bamako\nMT|Malta|Europe/Malta\nMH|Marshall Islands|Pacific/Majuro\nMQ|Martinique|America/Martinique\nMR|Mauritania|Africa/Nouakchott\nMU|Mauritius|Indian/Mauritius\nYT|Mayotte|Indian/Mayotte\nMX|Mexico (Cancun)|America/Cancun\nMX|Mexico (Ciudad Juarez)|America/Ciudad_Juarez\nMX|Mexico (Matamoros)|America/Matamoros\nMX|Mexico (Mazatlan)|America/Mazatlan\nMX|Mexico (Mexico City)|America/Mexico_City\nMX|Mexico (Tijuana)|America/Tijuana\nFM|Micronesia (Chuuk)|Pacific/Chuuk\nFM|Micronesia (Pohnpei)|Pacific/Pohnpei\nMD|Moldova|Europe/Chisinau\nMC|Monaco|Europe/Monaco\nMN|Mongolia (Hovd)|Asia/Hovd\nMN|Mongolia (Ulaanbaatar)|Asia/Ulaanbaatar\nME|Montenegro|Europe/Podgorica\nMS|Montserrat|America/Montserrat\nMA|Morocco|Africa/Casablanca\nMZ|Mozambique|Africa/Maputo\nMM|Myanmar (Burma)|Asia/Yangon\nNA|Namibia|Africa/Windhoek\nNR|Nauru|Pacific/Nauru\nNP|Nepal|Asia/Kathmandu\nNL|Netherlands|Europe/Amsterdam\nNC|New Caledonia|Pacific/Noumea\nNZ|New Zealand (Auckland)|Pacific/Auckland\nNZ|New Zealand (Chatham)|Pacific/Chatham\nNI|Nicaragua|America/Managua\nNE|Niger|Africa/Niamey\nNG|Nigeria|Africa/Lagos\nNU|Niue|Pacific/Niue\nNF|Norfolk Island|Pacific/Norfolk\nKP|North Korea|Asia/Pyongyang\nMK|North Macedonia|Europe/Skopje\nMP|Northern Mariana Islands|Pacific/Saipan\nNO|Norway|Europe/Oslo\nOM|Oman|Asia/Muscat\nPK|Pakistan|Asia/Karachi\nPW|Palau|Pacific/Palau\nPS|Palestine|Asia/Gaza\nPA|Panama|America/Panama\nPG|Papua New Guinea (Bougainville)|Pacific/Bougainville\nPG|Papua New Guinea (Port Moresby)|Pacific/Port_Moresby\nPY|Paraguay|America/Asuncion\nPE|Peru|America/Lima\nPH|Philippines|Asia/Manila\nPN|Pitcairn|Pacific/Pitcairn\nPL|Poland|Europe/Warsaw\nPT|Portugal (Azores)|Atlantic/Azores\nPT|Portugal (Lisbon)|Europe/Lisbon\nPR|Puerto Rico|America/Puerto_Rico\nQA|Qatar|Asia/Qatar\nRE|Réunion|Indian/Reunion\nRO|Romania|Europe/Bucharest\nRU|Russia (Astrakhan)|Europe/Astrakhan\nRU|Russia (Chita)|Asia/Chita\nRU|Russia (Irkutsk)|Asia/Irkutsk\nRU|Russia (Kaliningrad)|Europe/Kaliningrad\nRU|Russia (Kamchatka)|Asia/Kamchatka\nRU|Russia (Magadan)|Asia/Magadan\nRU|Russia (Moscow)|Europe/Moscow\nRU|Russia (Novosibirsk)|Asia/Novosibirsk\nRU|Russia (Omsk)|Asia/Omsk\nRU|Russia (Vladivostok)|Asia/Vladivostok\nRU|Russia (Yekaterinburg)|Asia/Yekaterinburg\nRW|Rwanda|Africa/Kigali\nAS|Samoa (American)|Pacific/Pago_Pago\nWS|Samoa (western)|Pacific/Apia\nSM|San Marino|Europe/San_Marino\nST|Sao Tome & Principe|Africa/Sao_Tome\nSA|Saudi Arabia|Asia/Riyadh\nSN|Senegal|Africa/Dakar\nRS|Serbia|Europe/Belgrade\nSC|Seychelles|Indian/Mahe\nSL|Sierra Leone|Africa/Freetown\nSG|Singapore|Asia/Singapore\nSK|Slovakia|Europe/Bratislava\nSI|Slovenia|Europe/Ljubljana\nSB|Solomon Islands|Pacific/Guadalcanal\nSO|Somalia|Africa/Mogadishu\nZA|South Africa|Africa/Johannesburg\nGS|South Georgia & the South Sandwich Islands|Atlantic/South_Georgia\nKR|South Korea|Asia/Seoul\nSS|South Sudan|Africa/Juba\nES|Spain (Canary)|Atlantic/Canary\nES|Spain (Madrid)|Europe/Madrid\nLK|Sri Lanka|Asia/Colombo\nBL|St Barthelemy|America/St_Barthelemy\nSH|St Helena|Atlantic/St_Helena\nKN|St Kitts & Nevis|America/St_Kitts\nLC|St Lucia|America/St_Lucia\nSX|St Maarten (Dutch)|America/Lower_Princes\nMF|St Martin (French)|America/Marigot\nPM|St Pierre & Miquelon|America/Miquelon\nVC|St Vincent|America/St_Vincent\nSD|Sudan|Africa/Khartoum\nSR|Suriname|America/Paramaribo\nSJ|Svalbard & Jan Mayen|Arctic/Longyearbyen\nSE|Sweden|Europe/Stockholm\nCH|Switzerland|Europe/Zurich\nSY|Syria|Asia/Damascus\nTW|Taiwan|Asia/Taipei\nTJ|Tajikistan|Asia/Dushanbe\nTZ|Tanzania|Africa/Dar_es_Salaam\nTH|Thailand|Asia/Bangkok\nTL|Timor-Leste|Asia/Dili\nTG|Togo|Africa/Lome\nTK|Tokelau|Pacific/Fakaofo\nTO|Tonga|Pacific/Tongatapu\nTT|Trinidad & Tobago|America/Port_of_Spain\nTN|Tunisia|Africa/Tunis\nTR|Turkey|Europe/Istanbul\nTM|Turkmenistan|Asia/Ashgabat\nTC|Turks & Caicos Is|America/Grand_Turk\nTV|Tuvalu|Pacific/Funafuti\nUG|Uganda|Africa/Kampala\nUA|Ukraine (Kyiv)|Europe/Kyiv\nUA|Ukraine (Simferopol)|Europe/Simferopol\nAE|United Arab Emirates|Asia/Dubai\nGB|United Kingdom|Europe/London\nUS|United States (Adak)|America/Adak\nUS|United States (Anchorage)|America/Anchorage\nUS|United States (Chicago)|America/Chicago\nUS|United States (Denver)|America/Denver\nUS|United States (Honolulu)|Pacific/Honolulu\nUS|United States (Los Angeles)|America/Los_Angeles\nUS|United States (New York)|America/New_York\nUS|United States (Phoenix)|America/Phoenix\nUY|Uruguay|America/Montevideo\nUM|US minor outlying islands (Midway)|Pacific/Midway\nUM|US minor outlying islands (Wake)|Pacific/Wake\nUZ|Uzbekistan|Asia/Samarkand\nVU|Vanuatu|Pacific/Efate\nVA|Vatican City|Europe/Vatican\nVE|Venezuela|America/Caracas\nVN|Vietnam|Asia/Ho_Chi_Minh\nVG|Virgin Islands (UK)|America/Tortola\nVI|Virgin Islands (US)|America/St_Thomas\nWF|Wallis & Futuna|Pacific/Wallis\nEH|Western Sahara|Africa/El_Aaiun\nYE|Yemen|Asia/Aden\nZM|Zambia|Africa/Lusaka\nZW|Zimbabwe|Africa/Harare\nUN|UTC|UTC";
const TZ_ABBR = { "Asia/Hong_Kong":"HKT","Asia/Ho_Chi_Minh":"ICT","Asia/Kolkata":"IST","Asia/Jakarta":"WIB","Asia/Makassar":"WITA","Asia/Jayapura":"WIT","Asia/Manila":"PHT","Asia/Bangkok":"ICT","Asia/Kuala_Lumpur":"MYT","Asia/Singapore":"SGT","Asia/Karachi":"PKT","Asia/Dhaka":"BST","Asia/Kathmandu":"NPT","Asia/Yangon":"MMT","Asia/Tokyo":"JST","Asia/Seoul":"KST","Asia/Shanghai":"CST","UTC":"UTC" };
const TZ_LEGACY = { hkt:"Asia/Hong_Kong", ict:"Asia/Ho_Chi_Minh", ist:"Asia/Kolkata", wib:"Asia/Jakarta", wita:"Asia/Makassar", wit:"Asia/Jayapura", pht:"Asia/Manila", tha:"Asia/Bangkok", myt:"Asia/Kuala_Lumpur", sgt:"Asia/Singapore", pkt:"Asia/Karachi", bst:"Asia/Dhaka", npt:"Asia/Kathmandu", mmt:"Asia/Yangon", jst:"Asia/Tokyo", kst:"Asia/Seoul", cst:"Asia/Shanghai", utc:"UTC" };
function tzShort(tz) {
  if (TZ_ABBR[tz]) return TZ_ABBR[tz];
  try {
    const p = new Intl.DateTimeFormat("en", { timeZone: tz, timeZoneName: "shortOffset" }).formatToParts(new Date()).find(x => x.type === "timeZoneName");
    return p ? p.value.replace("GMT", "UTC") : "UTC";
  } catch (e) { return "UTC"; }
}
const COUNTRIES = TZ_DATA.split("\n").map(l => {
  const [cc, name, tz] = l.split("|");
  return { id: tz, name, tz, cc, flag: cc === "UN" ? "🌐" : String.fromCodePoint(...[...cc].map(ch => 127397 + ch.charCodeAt(0))), get short() { return tzShort(this.tz); } };
});
let curTheme = "orange";
try { const st = localStorage.getItem("lh_theme"); if (st && THEMES.some(t => t.id === st)) curTheme = st; } catch (e) {}
let curCountry = "Asia/Hong_Kong";
try {
  let ct = localStorage.getItem("lh_country");
  if (ct && TZ_LEGACY[ct]) ct = TZ_LEGACY[ct];
  if (ct && COUNTRIES.some(c => c.id === ct)) curCountry = ct;
} catch (e) {}
function getCountry() { return COUNTRIES.find(c => c.id === curCountry) || COUNTRIES[0]; }
function getTz() { return getCountry().tz; }
function localNow() { return new Date(new Date().toLocaleString("en-US", { timeZone: getTz() })); }
function fmtTimeInTz(msOrDate, opts) {
  const d = msOrDate instanceof Date ? msOrDate : new Date(msOrDate);
  return d.toLocaleTimeString("en-GB", Object.assign({ hour: "2-digit", minute: "2-digit", hour12: false, timeZone: getTz() }, opts || {}));
}
function fmtDateTimeInTz(msOrDate) {
  const d = msOrDate instanceof Date ? msOrDate : new Date(msOrDate);
  return d.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: getTz() });
}
function applyCountry(id) {
  if (!COUNTRIES.some(c => c.id === id)) return;
  curCountry = id;
  try { localStorage.setItem("lh_country", id); } catch (e) {}
  document.querySelectorAll(".country-row").forEach(r => r.classList.toggle("on", r.dataset.country === id));
  renderClocks();
  // refresh current view so times update
  if (state.view === "board") renderBoard();
  else if (state.view === "weather") renderWeather();
  else if (state.view === "events") renderEvents();
  else if (state.view === "server") renderServer();
}
let rgbRaf = null;
function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = x => Math.round(255 * f(x)).toString(16).padStart(2, "0");
  return [toHex(0), toHex(8), toHex(4)];
}
function stopRgbCycle() {
  if (rgbRaf) { cancelAnimationFrame(rgbRaf); rgbRaf = null; }
  document.documentElement.style.removeProperty("--gold");
  document.documentElement.style.removeProperty("--gold-rgb");
}
function startRgbCycle() {
  const root = document.documentElement;
  const step = (t) => {
    const hue = (t / 40) % 360;
    const [r, g, b] = hslToHex(hue, 78, 58);
    root.style.setProperty("--gold", "#" + r + g + b);
    root.style.setProperty("--gold-rgb", parseInt(r, 16) + "," + parseInt(g, 16) + "," + parseInt(b, 16));
    rgbRaf = requestAnimationFrame(step);
  };
  rgbRaf = requestAnimationFrame(step);
}
function applyTheme(id) {
  curTheme = id;
  stopRgbCycle();
  if (id === "orange" || id === "daily") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", id);
  if (id === "rgb") startRgbCycle();
  try { localStorage.setItem("lh_theme", id); } catch (e) {}
  document.querySelectorAll(".theme-row[data-theme]").forEach(r => r.classList.toggle("on", r.dataset.theme === id));
  const t = THEMES.find(x => x.id === id) || THEMES[0], mon = document.getElementById("abMon");
  if (id === "daily") { applyDaily(true); return; }
  if (mon) mon.src = ART_3D + t.mon + ".png";
}
document.getElementById("themeList").innerHTML = THEMES.map(t => `
  <button class="theme-row" data-theme="${t.id}" type="button">
    <span class="theme-dot${t.animated ? " rgb-dot" : ""}"${t.c ? ` style="background:${t.c}"` : t.daily ? ` style="background:conic-gradient(#f85888,#78c850,#6890f0,#f8d030,#f85888)"` : ""}></span>
    <span class="theme-name">${t.name}${t.daily ? `<span style="display:block;font-family:var(--mono);font-size:0.58rem;color:var(--muted);font-weight:500;margin-top:2px">Changes daily · ${dailyName() || ""}</span>` : ""}</span>
    <svg class="theme-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
  </button>`).join("");
document.querySelectorAll(".theme-row[data-theme]").forEach(r => r.addEventListener("click", () => applyTheme(r.dataset.theme)));
applyTheme(curTheme);
function renderCountryList(q) {
  q = (q || "").trim().toLowerCase();
  const row = c => `
  <button class="theme-row country-row${c.id === curCountry ? " on" : ""}" data-country="${c.id}" type="button">
    <span class="theme-dot" style="background:transparent;font-size:1rem;display:grid;place-items:center;box-shadow:none">${c.flag}</span>
    <span class="theme-name">${c.name} <span style="color:var(--muted);font-weight:500;font-size:0.78rem">(${c.short})</span></span>
    <svg class="theme-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
  </button>`;
  let html = "";
  if (q) {
    const hit = COUNTRIES.filter(c => (c.name + " " + c.tz + " " + c.short).toLowerCase().includes(q));
    html = hit.length ? hit.map(row).join("") : '<div class="ctry-empty">No country found</div>';
  } else {
    html = '<div class="ctry-letter">★ Main timer</div>' + row(COUNTRIES[0]);
    let last = "";
    COUNTRIES.slice(1).forEach(c => {
      const L = c.name.normalize("NFD").charAt(0).toUpperCase();
      if (L !== last) { last = L; html += '<div class="ctry-letter">' + L + "</div>"; }
      html += row(c);
    });
  }
  document.getElementById("countryList").innerHTML = html;
}
renderCountryList("");
document.getElementById("countryList").addEventListener("click", e => {
  const r = e.target.closest(".country-row");
  if (r) applyCountry(r.dataset.country);
});
document.getElementById("countrySearch").addEventListener("input", e => renderCountryList(e.target.value));
applyCountry(curCountry);
/* First-visit coach marks: Pokéball → clock → menu, one at a time */
(function () {
  const KEY = "plh_coach_v1";
  const header = document.querySelector(".header"), sc = document.getElementById("coachScrim");
  const steps = [["tipTheme","btnMenu"],["tipClock","clocksBox"],["tipMenu","btnSide"]]
    .map(([t, g]) => ({ tip: document.getElementById(t), target: document.getElementById(g) }))
    .filter(s => s.tip && s.target);
  const cleanup = () => { steps.forEach(s => s.tip.remove()); if (sc) sc.remove(); };
  /* 1st launch: mandatory (no Skip). Later launches: Skip + "Don't show again" */
  const HIDE = "plh_coach_hide";
  let runs = 0, hide = false;
  try { runs = Number(localStorage.getItem(KEY)) || 0; hide = localStorage.getItem(HIDE) === "1"; } catch (e) {}
  if (hide || !header || !sc || !steps.length) return cleanup();
  const first = runs === 0;
  let dontShow = false;
  steps.forEach(s => {
    if (first) { const sk = s.tip.querySelector(".coach-skip"); if (sk) sk.replaceWith(document.createElement("span")); return; }
    const lb = document.createElement("label"); lb.className = "coach-dont";
    lb.innerHTML = '<input type="checkbox"><span>Don\'t show this again</span>';
    s.tip.querySelector(".coach-foot").before(lb);
  });
  const boxes = steps.map(s => s.tip.querySelector(".coach-dont input")).filter(Boolean);
  boxes.forEach(b => b.addEventListener("change", () => { dontShow = b.checked; boxes.forEach(o => o.checked = dontShow); }));
  const parts = Array.from(header.querySelectorAll(".brand-mark, .brand > div, #clocksBox, .header-right > .icon-btn"));
  let i = -1, active = false;
  const place = s => {
    const hr = header.getBoundingClientRect(), r = s.target.getBoundingClientRect(), w = s.tip.offsetWidth;
    const cx = r.left + r.width / 2 - hr.left;
    const left = Math.max(12, Math.min(cx - w / 2, hr.width - w - 12));
    s.tip.style.left = left + "px";
    s.tip.style.top = (r.bottom - hr.top + 12) + "px";
    s.tip.style.setProperty("--ax", (cx - left - 7) + "px");
  };
  const onResize = () => { if (steps[i]) place(steps[i]); };
  function end() {
    if (!active) return; active = false;
    try { localStorage.setItem(KEY, String(runs + 1)); if (dontShow) localStorage.setItem(HIDE, "1"); } catch (e) {}
    steps.forEach(s => s.tip.classList.remove("show"));
    parts.forEach(p => p.classList.remove("coach-off", "coach-on"));
    sc.classList.remove("on"); document.body.classList.remove("coaching");
    window.removeEventListener("resize", onResize);
    setTimeout(cleanup, 350);
  }
  function go(n) {
    if (steps[i]) steps[i].tip.classList.remove("show");
    i = n; if (i >= steps.length) return end();
    const s = steps[i];
    parts.forEach(p => { p.classList.toggle("coach-on", p === s.target); p.classList.toggle("coach-off", p !== s.target); });
    place(s); s.tip.classList.add("show");
  }
  steps.forEach((s, n) => {
    s.tip.querySelector(".coach-next").addEventListener("click", () => go(n + 1));
    const skip = s.tip.querySelector(".coach-skip"); if (skip) skip.addEventListener("click", end);
    if (!first) s.target.addEventListener("click", () => { if (active) end(); });
  });
  sc.addEventListener("click", () => go(i + 1));
  window.addEventListener("resize", onResize);
  setTimeout(function start() {
    const ann = document.getElementById("annOverlay");
    if (ann && ann.classList.contains("open")) {
      const mo = new MutationObserver(() => { if (!ann.classList.contains("open")) { mo.disconnect(); setTimeout(start, 400); } });
      return mo.observe(ann, { attributes: true, attributeFilter: ["class"] });
    }
    active = true; window.scrollTo(0, 0); document.body.classList.add("coaching"); sc.classList.add("on"); go(0);
  }, 1800);
})();
const drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim");
function setDrawer(on, focus) {
  if (!on) {
    drawer.classList.remove("on", "country-focus");
    scrim.classList.remove("on");
    return;
  }
  const isCountry = focus === "country";
  drawer.classList.toggle("country-focus", isCountry);
  const title = document.getElementById("drawerTitle");
  if (title) title.textContent = isCountry ? "Country time" : "Themes";
  drawer.scrollTop = 0;
  drawer.classList.add("on");
  scrim.classList.add("on");
}
document.getElementById("btnMenu").addEventListener("click", () => setDrawer(true, "theme"));
document.getElementById("clocksBox").addEventListener("click", () => setDrawer(true, "country"));
const shots = Array.from(document.querySelectorAll(".shot-img"));
const lb = document.getElementById("shotLb"), lbImg = document.getElementById("shotLbImg"), lbNav = document.getElementById("shotLbNav");
let lbIdx = 0;
lbNav.innerHTML = shots.map(() => "<i></i>").join("");
function showShot(i) {
  lbIdx = (i + shots.length) % shots.length;
  lbImg.src = shots[lbIdx].src;
  if (typeof resetZoom === "function") resetZoom();
  lbNav.querySelectorAll("i").forEach((d, n) => d.classList.toggle("on", n === lbIdx));
}
function setLb(on, i) { if (on) showShot(i); lb.classList.toggle("on", on); resetZoom(); }
shots.forEach((im, i) => im.addEventListener("click", () => setLb(true, i)));
document.getElementById("shotLbClose").addEventListener("click", () => setLb(false));
lb.addEventListener("click", e => { if (e.target === lb) setLb(false); });
let zScale = 1, zx = 0, zy = 0, pinchBase = 0, dragFrom = null, pts = new Map();
function applyZoom() {
  if (zScale <= 1.01) { zScale = 1; zx = 0; zy = 0; }
  lbImg.classList.toggle("zoomed", zScale > 1.01);
  lbImg.style.transform = "translate(" + zx + "px," + zy + "px) scale(" + zScale + ")";
}
function resetZoom() { zScale = 1; zx = 0; zy = 0; applyZoom(); }
let swipeFrom = null;
lbImg.addEventListener("pointerdown", e => {
  lbImg.setPointerCapture(e.pointerId);
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pts.size === 1 && zScale <= 1.01) swipeFrom = { x: e.clientX, y: e.clientY, t: Date.now() };
  if (pts.size === 2) {
    const [a, b] = [...pts.values()];
    pinchBase = Math.hypot(a.x - b.x, a.y - b.y) / zScale;
  } else if (zScale > 1.01) {
    dragFrom = { x: e.clientX - zx, y: e.clientY - zy };
  }
});
lbImg.addEventListener("pointermove", e => {
  if (!pts.has(e.pointerId)) return;
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pts.size === 2 && pinchBase) {
    const [a, b] = [...pts.values()];
    zScale = Math.min(4, Math.max(1, Math.hypot(a.x - b.x, a.y - b.y) / pinchBase));
    applyZoom();
  } else if (dragFrom) {
    zx = e.clientX - dragFrom.x; zy = e.clientY - dragFrom.y; applyZoom();
  }
});
["pointerup", "pointercancel"].forEach(ev => lbImg.addEventListener(ev, e => {
  pts.delete(e.pointerId);
  if (pts.size < 2) pinchBase = 0;
  if (!pts.size) dragFrom = null;
  if (ev === "pointerup" && swipeFrom && zScale <= 1.01) {
    const dx = e.clientX - swipeFrom.x, dy = e.clientY - swipeFrom.y;
    if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx)) { setLb(false); }
    else if (Math.abs(dx) > 45) { showShot(lbIdx + (dx < 0 ? 1 : -1)); }
  }
  if (!pts.size) swipeFrom = null;
}));
let lastTap = 0, tapTimer = null;
lbImg.addEventListener("click", e => {
  const now = Date.now(), dbl = now - lastTap < 320;
  lastTap = now;
  if (dbl) { clearTimeout(tapTimer); zScale = zScale > 1.01 ? 1 : 2.4; applyZoom(); return; }
  const moved = swipeFrom && (Math.abs(e.clientX - swipeFrom.x) > 12 || Math.abs(e.clientY - swipeFrom.y) > 12);
  if (moved) return;
  tapTimer = setTimeout(() => { if (zScale <= 1.01) setLb(false); }, 330);
});
lbImg.addEventListener("wheel", e => {
  e.preventDefault();
  zScale = Math.min(4, Math.max(1, zScale - e.deltaY * 0.002));
  applyZoom();
}, { passive: false });
document.addEventListener("keydown", e => {
  if (!lb.classList.contains("on")) return;
  if (e.key === "Escape") setLb(false);
  if (e.key === "ArrowRight") showShot(lbIdx + 1);
  if (e.key === "ArrowLeft") showShot(lbIdx - 1);
});
const side = document.getElementById("side"), sideScrim = document.getElementById("sideScrim");
function setSide(on) { side.classList.toggle("on", on); sideScrim.classList.toggle("on", on); }
function openCommunityPoll() {
  const modal = document.getElementById("gamePollModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("poll-modal-open");
  window.dispatchEvent(new Event("communitypoll:open"));
}
document.getElementById("btnSide").addEventListener("click", () => setSide(true));
document.getElementById("btnPollQuick").addEventListener("click", openCommunityPoll);
document.getElementById("btnSideClose").addEventListener("click", () => setSide(false));
sideScrim.addEventListener("click", () => setSide(false));
document.querySelectorAll("[data-side]").forEach(b => b.addEventListener("click", () => {
  setSide(false);
  if (b.dataset.side === "poll") {
    openCommunityPoll();
    const close = document.getElementById("gamePollClose");
    if (close) close.focus();
    return;
  }
  go(b.dataset.side);
}));
document.getElementById("btnClose").addEventListener("click", () => setDrawer(false));
scrim.addEventListener("click", () => setDrawer(false));

document.querySelectorAll(".nav-item").forEach(btn => btn.addEventListener("click", () => go(btn.dataset.view)));
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => go(btn.dataset.go)));
document.getElementById("btnWatch").addEventListener("click", () => {
  const name = document.getElementById("heroName").textContent;
  if (name && name !== "—") toggleFav(name);
});
document.getElementById("btnHeroDetail").addEventListener("click", () => {
  const name = document.getElementById("heroName").textContent;
  if (name && name !== "—") openSheet(name);
});
document.getElementById("statEvent").addEventListener("click", () => go("events"));
document.getElementById("statServer").addEventListener("click", () => go("server"));
document.getElementById("weekStrip").addEventListener("click", e => { const c = e.target.closest("[data-name]"); if (c) openSheet(c.dataset.name); });
document.getElementById("favList").addEventListener("click", e => { const c = e.target.closest("[data-name]"); if (c) openSheet(c.dataset.name); });
document.getElementById("rotSearch").addEventListener("input", e => { state.qs[state.rotTab || "capsule"] = e.target.value; renderRotation(); });
document.getElementById("favFilter").addEventListener("click", () => { state.favOnly = !state.favOnly; renderRotation(); });
document.getElementById("rotPrev").addEventListener("click", () => { if (state.rotOffset <= 0) return; state.rotOffset--; renderRotation(); });
document.getElementById("rotNext").addEventListener("click", () => { state.rotOffset++; renderRotation(); });
document.getElementById("rotBars").addEventListener("click", e => {
  const g = e.target.closest("[data-goday]");
  if (g) { openHappyDay(Number(g.dataset.goday)); return; }
  const r = e.target.closest("[data-hx]");
  if (r) {
    const row = happyRows(r.dataset.hxwith)[Number(r.dataset.hx)];
    if (row) openHappySheet(row, r.dataset.hxwith, Number(r.dataset.hxday));
    return;
  }
  const c = e.target.closest("[data-name]");
  if (c) openSheet(c.dataset.name);
});
document.getElementById("rotTabs").addEventListener("click", e => { const t = e.target.closest("[data-rottab]"); if (t) { state.rotTab = t.dataset.rottab; renderRotation(); } });
document.getElementById("rotFlash").addEventListener("click", e => { const c = e.target.closest("[data-flset]"); if (c) { state.flashSel = Number(c.dataset.flset); renderFlash(); } });
document.getElementById("rotViewSw").addEventListener("click", e => { const b = e.target.closest("[data-rotview]"); if (b) { state.rotView = b.dataset.rotview; renderRotation(); } });
document.getElementById("hxOverlay").addEventListener("click", e => { if (e.target === e.currentTarget) document.getElementById("hxOverlay").classList.remove("open"); });
document.getElementById("hxClose").addEventListener("click", () => document.getElementById("hxOverlay").classList.remove("open"));
document.getElementById("hxDayOverlay").addEventListener("click", e => { if (e.target === e.currentTarget) document.getElementById("hxDayOverlay").classList.remove("open"); });
document.getElementById("hxDayClose").addEventListener("click", () => document.getElementById("hxDayOverlay").classList.remove("open"));
document.getElementById("hxDayList").addEventListener("click", e => {
  const r = e.target.closest("[data-hx]");
  if (!r) return;
  const row = happyRows(r.dataset.hxwith)[Number(r.dataset.hx)];
  if (!row) return;
  document.getElementById("hxDayOverlay").classList.remove("open");
  openHappySheet(row, r.dataset.hxwith, Number(r.dataset.hxday));
});
document.getElementById("rotResults").addEventListener("click", e => {
  const f = e.target.closest("[data-flr]");
  if (f) { state.flashSel = Number(f.dataset.flr); state.qs.flash = ""; renderRotation(); return; }
  const x = e.target.closest("[data-hxr]");
  if (x) { const hit = rotHxHits[Number(x.dataset.hxr)]; if (hit) openHappySheet(hit.r, hit.with, hit.ms); return; }
  const r = e.target.closest("[data-name]"); if (r) openSheet(r.dataset.name);
});
document.getElementById("wxTabs").addEventListener("click", e => { const t = e.target.closest("[data-wxtab]"); if (t) { state.wxTab = t.dataset.wxtab; renderWeather(); } });
document.getElementById("wxTypeChips").addEventListener("click", e => {
  const c = e.target.closest("[data-wtype]");
  if (c) { state.wxType = state.wxType === c.dataset.wtype ? null : c.dataset.wtype; if (state.wxType && wx) wx.loadTypeYear(state.wxType); renderWeather(); }
});
document.getElementById("wxQuery").addEventListener("input", e => { state.wxQuery = e.target.value; renderWeather(); });
document.getElementById("wxMonthRefresh").addEventListener("click", () => {
  if (!wx || wx.monthRefreshing) return;
  wx.refreshMonth(state.wxMonth, state.wxYear); renderWeather();
});
document.getElementById("wxMonthStatus").addEventListener("click", () => {
  if (!wx || wx.monthLoading) return;
  const count = wx.monthTypeCount ? wx.monthTypeCount(state.wxMonth, state.wxYear) : 0;
  if (count < 9) { wx.retryMonth(state.wxMonth, state.wxYear); renderWeather(); }
});
document.getElementById("wxMonthPrev").addEventListener("click", () => {
  const hk = serverNow(), curM = hk.getMonth() + 1, curY = hk.getFullYear();
  if ((state.wxYear || curY) * 12 + state.wxMonth <= curY * 12 + curM) return;
  if (state.wxMonth === 1) { state.wxMonth = 12; state.wxYear = (state.wxYear || new Date().getFullYear()) - 1; }
  else { state.wxMonth = state.wxMonth - 1; }
  state.wxDay = null;
  if (wx) wx.loadMonth(state.wxMonth, state.wxYear); renderWeather();
});
document.getElementById("wxMonthNext").addEventListener("click", () => {
  if (state.wxMonth === 12) { state.wxMonth = 1; state.wxYear = (state.wxYear || new Date().getFullYear()) + 1; }
  else { state.wxMonth = state.wxMonth + 1; }
  state.wxDay = null;
  if (wx) wx.loadMonth(state.wxMonth, state.wxYear); renderWeather();
});
document.getElementById("wxPickedEvents").addEventListener("click", e => {
  const r = e.target.closest("[data-wxcal-retry]");
  if (r) { if (wx && wx.calFail) delete wx.calFail[r.dataset.wxcalRetry]; renderWeather(); return; }
  const b = e.target.closest("[data-wxcal]");
  if (b) { state.wxCalOpen = state.wxCalOpen === b.dataset.wxcal ? null : b.dataset.wxcal; renderWeather(); }
});
document.getElementById("wxCells").addEventListener("click", e => {
  const c = e.target.closest("[data-wxday]");
  if (c) { state.wxDay = Number(c.dataset.wxday); state.wxCalOpen = null; renderWeather(); }
});
document.getElementById("wxDays").addEventListener("click", e => {
  const b = e.target.closest("[data-wx]");
  if (b) {
    const [date, start, vi] = b.dataset.wx.split("|"); state.wxSel = { date, start, vi }; state.wxTab = "now"; renderWeather();
    // Hero + its spawn list sit above the day list — bring them into view
    const hero = document.getElementById("wxHero");
    if (hero) window.scrollTo({ top: Math.max(0, hero.getBoundingClientRect().top + window.scrollY - 80), behavior: "smooth" });
  }
});
document.getElementById("wxHits").addEventListener("click", e => {
  const b = e.target.closest("[data-wx]");
  if (b) { const [date, start, vi] = b.dataset.wx.split("|"); state.wxSel = { date, start, vi }; state.wxTab = "now"; renderWeather(); }
});
document.getElementById("wxRefresh").addEventListener("click", () => { if (wx) wx.load(); });
document.getElementById("wxAlertRows").addEventListener("click", e => {
  const b = e.target.closest("[data-alert]");
  if (b) toggleAlert(b.dataset.alert);
});
const NUDGE_SNOOZE_KEY = "ph_notif_snooze_until";
const MODAL_SEEN_KEY = "ph_notif_modal_seen";

// ---- Platform detection ---------------------------------------------------
function isIOS() {
  const ua = navigator.userAgent || "";
  const iOSDevice = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return iOSDevice;
}
function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}
// Returns one of: "granted" | "unsupported" | "ios-not-installed" | "denied" | "default"
function isOneSignalSubscribed() {
  return !!(window.PWHOneSignal &&
    window.PWHOneSignal.User &&
    window.PWHOneSignal.User.PushSubscription &&
    window.PWHOneSignal.User.PushSubscription.optedIn);
}
async function enableOneSignalPush() {
  const OneSignal = window.PWHOneSignal;
  if (!OneSignal) throw new Error("Push setup is still loading. Please try again in a moment.");
  if (typeof Notification === "undefined") throw new Error("This browser does not support web notifications.");
  if (Notification.permission === "default") {
    await OneSignal.Notifications.requestPermission();
  }
  if (Notification.permission === "granted") {
    await OneSignal.User.PushSubscription.optIn();
  }
  return isOneSignalSubscribed();
}
function notifState() {
  if (typeof Notification === "undefined") {
    if (isIOS() && !isStandalone()) return "ios-not-installed";
    return "unsupported";
  }
  if (isIOS() && !isStandalone()) return "ios-not-installed";
  if (Notification.permission === "denied") return "denied";
  if (Notification.permission === "granted") return "granted";
  return "default";
}

// ---- Banner (persistent reminder) ----------------------------------------
function updateNotifNudge() {
  const box = document.getElementById("notifNudge");
  if (!box) return;
  const s = notifState();
  state.notif = (typeof Notification !== "undefined") ? Notification.permission : "default";
  if (s === "granted" && isOneSignalSubscribed()) { box.style.display = "none"; return; }
  let snoozeUntil = 0;
  try { snoozeUntil = Number(localStorage.getItem(NUDGE_SNOOZE_KEY)) || 0; } catch (e) {}
  if (Date.now() < snoozeUntil) { box.style.display = "none"; return; }
  box.style.display = "flex";
  const title = document.getElementById("notifNudgeTitle");
  const sub = document.getElementById("notifNudgeSub");
  const btn = document.getElementById("notifNudgeBtn");
  if (s === "ios-not-installed") {
    title.textContent = "Get alerts on iPhone";
    sub.textContent = "Add this to your Home Screen first — takes 10 seconds.";
    btn.textContent = "Show me how";
  } else if (s === "denied") {
    title.textContent = isIOS() ? "Notifications are off" : "Notifications are blocked";
    sub.textContent = isIOS()
      ? "Remove this from your Home Screen and add it again to reset."
      : "Turn them on in your phone's Settings → Apps → Pokeland Helper → Notifications.";
    btn.textContent = "Got it";
  } else if (s === "unsupported") {
    title.textContent = "Check Android notifications";
    sub.textContent = "If alerts aren't working in the APK, open Android Settings → Apps → Pokeland Helper → Notifications. This screen can't request native APK permission itself.";
    btn.textContent = "Got it";
  } else if (s === "granted") {
    title.textContent = "Finish enabling alerts";
    sub.textContent = "Allow Pokeland Helper to finish registering this device for push notifications.";
    btn.textContent = "Enable alerts";
  } else {
    title.textContent = "Turn on alerts";
    sub.textContent = "Get a heads-up before rare weather and events start.";
    btn.textContent = "Enable";
  }
}
document.getElementById("notifNudgeBtn").addEventListener("click", async () => {
  const s = notifState();
  if (s === "ios-not-installed") { openNotifModal(); return; }
  if (s === "denied" || s === "unsupported") {
    try { localStorage.setItem(NUDGE_SNOOZE_KEY, String(Date.now() + 3 * 86400000)); } catch (e) {}
    updateNotifNudge();
    return;
  }
  try {
    await enableOneSignalPush();
    state.notif = Notification.permission;
  } catch (error) {
    console.warn("OneSignal push opt-in failed:", error);
    const sub = document.getElementById("notifNudgeSub");
    if (sub) sub.textContent = error.message || "Could not enable notifications. Please try again.";
  }
  updateNotifNudge();
  if (state.view === "weather") renderWeather();
});
document.getElementById("notifNudgeClose").addEventListener("click", () => {
  try { localStorage.setItem(NUDGE_SNOOZE_KEY, String(Date.now() + 3 * 86400000)); } catch (e) {}
  document.getElementById("notifNudge").style.display = "none";
});
document.getElementById("notifBtn").addEventListener("click", async () => {
  const s = notifState();
  if (s === "ios-not-installed") { openNotifModal(); return; }
  if (typeof Notification === "undefined") return;
  try { await enableOneSignalPush(); state.notif = Notification.permission; renderWeather(); }
  catch (error) { console.warn("OneSignal push opt-in failed:", error); }
});

// ---- First-visit modal -----------------------------------------------------
function openNotifModal() {
  const s = notifState();
  // Browser permission is already granted: never show the permission onboarding again.
  // If OneSignal is still syncing, the in-page nudge can offer a safe opt-in retry.
  if (s === "granted" || s === "unsupported") return;
  const overlay = document.getElementById("notifModalOverlay");
  const title = document.getElementById("notifModalTitle");
  const sub = document.getElementById("notifModalSub");
  const steps = document.getElementById("notifModalSteps");
  const cta = document.getElementById("notifModalCta");
  const icon = document.getElementById("notifModalIcon");
  const actions = cta.closest(".notif-modal-actions");

  if (!steps.dataset.orig) steps.dataset.orig = steps.innerHTML;
  if (s === "ios-not-installed") {
    steps.innerHTML = steps.dataset.orig;
    title.textContent = "Get alerts on iPhone";
    sub.textContent = "Safari needs one extra step before it can send alerts. It only takes a moment:";
    steps.style.display = "flex";
    icon.classList.add("compact");
    actions.classList.add("single");
    cta.textContent = "Got it";
    cta.onclick = () => closeNotifModal();
  } else if (s === "denied") {
    title.textContent = "Notifications are off";
    sub.textContent = isIOS()
      ? "Remove this app from your Home Screen and add it again — that resets the permission."
      : "Turn them back on from your phone's Settings → Apps → Pokeland Helper → Notifications.";
    steps.style.display = "none";
    icon.classList.remove("compact");
    actions.classList.add("single");
    cta.textContent = "Got it";
    cta.onclick = () => closeNotifModal();
  } else {
    title.textContent = "Never miss a rare spawn";
    sub.textContent = "Turn on alerts and get a heads-up before rare weather and events go live.";
    steps.style.display = "none";
    icon.classList.remove("compact");
    actions.classList.remove("single");
    cta.textContent = "Turn on alerts";
    cta.onclick = async () => {
      cta.disabled = true;
      cta.textContent = "Enabling…";
      try {
        await enableOneSignalPush();
        state.notif = Notification.permission;
        closeNotifModal();
      } catch (error) {
        console.warn("OneSignal push opt-in failed:", error);
        sub.textContent = error.message || "Could not enable notifications. Please try again.";
        cta.textContent = "Try again";
      } finally {
        cta.disabled = false;
      }
      updateNotifNudge();
      if (state.view === "weather") renderWeather();
    };
  }
  overlay.classList.add("open");
}
function closeNotifModal() {
  document.getElementById("notifModalOverlay").classList.remove("open");
}
document.getElementById("notifModalOverlay").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) closeNotifModal();
});
document.getElementById("notifModalLater").addEventListener("click", () => {
  try { localStorage.setItem(NUDGE_SNOOZE_KEY, String(Date.now() + 3 * 86400000)); } catch (e) {}
  closeNotifModal();
});
// Show the notification onboarding once on the first visit. The browser prompt
// itself is only requested after the user taps the button (required by browsers).
window.addEventListener("onesignal-ready", updateNotifNudge);
try {
  if (localStorage.getItem(MODAL_SEEN_KEY) !== "1") {
    window.setTimeout(() => {
      const permissionState = notifState();
      if (permissionState === "unsupported" || permissionState === "granted") return;
      localStorage.setItem(MODAL_SEEN_KEY, "1");
      openNotifModal();
    }, 1400);
  }
} catch (e) {}
document.getElementById("sheetOverlay").addEventListener("click", e => { if (e.target === e.currentTarget) closeSheet(); });
document.getElementById("sheetFav").addEventListener("click", () => { if (state.sel) { toggleFav(state.sel); openSheet(state.sel); } });

const hash = (location.hash || "").slice(1);
if (["board","rotation","weather","events","server","download","builds","wiki","teams","guide","guide-tickets","about"].includes(hash)) go(hash);
else render();


/* ── Open external links outside AppMint WebView (system browser / native app) ── */
function openExternal(url) {
  if (!url) return;
  try {
    // Cordova / PhoneGap / some wrappers
    if (window.cordova && window.cordova.InAppBrowser) {
      window.cordova.InAppBrowser.open(url, "_system");
      return;
    }
    if (typeof window.open === "function" && window.OpenUrlExternally) {
      window.OpenUrlExternally(url);
      return;
    }
    if (window.Android && typeof window.Android.openExternal === "function") {
      window.Android.openExternal(url);
      return;
    }
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.openUrl) {
      window.webkit.messageHandlers.openUrl.postMessage(url);
      return;
    }
  } catch (e) {}

  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  // Prefer native apps when possible
  try {
    if (/discord\.(gg|com)/i.test(url)) {
      const code = (url.match(/discord\.gg\/([A-Za-z0-9-]+)/) || [])[1]
        || (url.match(/\/invite\/([A-Za-z0-9-]+)/) || [])[1];
      if (code) {
        if (isAndroid) {
          // Open Discord app if installed, else browser
          location.href = "intent://discord.gg/" + code + "#Intent;scheme=https;action=android.intent.action.VIEW;package=com.discord;S.browser_fallback_url=" + encodeURIComponent(url) + ";end";
          return;
        }
        if (isIOS) {
          // Try Discord app, fallback to https shortly after
          location.href = "discord://discord.com/invite/" + code;
          setTimeout(function () { window.open(url, "_blank"); }, 1200);
          return;
        }
      }
    }
    if (/youtube\.com|youtu\.be/i.test(url)) {
      if (isAndroid) {
        const bare = url.replace(/^https?:\/\//i, "");
        location.href = "intent://" + bare + "#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url=" + encodeURIComponent(url) + ";end";
        return;
      }
      if (isIOS) {
        // Channel / watch links → YouTube app when possible
        location.href = url.replace(/^https?:\/\//i, "youtube://");
        setTimeout(function () { window.open(url, "_blank"); }, 1200);
        return;
      }
    }
  } catch (e) {}

  // Android: force system browser via intent (escapes WebView)
  if (isAndroid) {
    try {
      const bare = url.replace(/^https?:\/\//i, "");
      location.href = "intent://" + bare + "#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end";
      return;
    } catch (e) {}
  }

  // Generic fallback
  const w = window.open(url, "_blank", "noopener,noreferrer");
  if (!w) location.href = url;
}

function bindExternalLinks() {
  document.querySelectorAll('a[href*="discord.gg"], a[href*="discord.com"], a[href*="youtube.com"], a[href*="youtu.be"]').forEach(function (a) {
    if (a.dataset.extBound === "1") return;
    a.dataset.extBound = "1";
    a.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      openExternal(a.href);
    }, true);
  });
}

bindExternalLinks();

// Re-check the permission reminder when the app is reopened and when its 3-day snooze expires.
// This only shows an in-page reminder; the browser's permission prompt still requires a user tap.
function refreshNotificationReminder() {
  if (typeof updateNotifNudge === "function") updateNotifNudge();
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshNotificationReminder();
});
window.addEventListener("pageshow", refreshNotificationReminder);
setInterval(refreshNotificationReminder, 60 * 1000);


initWeather();

setInterval(() => {
  renderClocks();
  if (state.view === "board") {
    const sn = serverNow();
    const reset = new Date(sn); reset.setHours(5, 0, 0, 0);
    if (sn >= reset) reset.setDate(reset.getDate() + 1);
    const resetMs = reset - sn;
    document.getElementById("resetIn").textContent = fmtCd(resetMs);
    document.getElementById("resetBar").style.width = (100 - (resetMs / 86400000) * 100).toFixed(1) + "%";
    const evs = DAILY_EVENTS.map(e => Object.assign({}, e, eventStatus(e))).sort((a, b) => (b.live - a.live) || (a.ms - b.ms));
    const top = evs[0];
    document.getElementById("statEvCd").textContent = (top.live ? "ends " : "") + fmtCd(top.ms);
    document.getElementById("statSrvCd").textContent = fmtCd(serverInfo().target - Date.now());
    evs.forEach(e => {
      const cd = document.querySelector('.event-cd[data-ev="' + e.id + '"]');
      if (cd) cd.textContent = fmtCd(e.ms);
      const st = document.querySelector('.event-status[data-evs="' + e.id + '"]');
      if (st) st.textContent = e.live ? "ENDS IN" : "STARTS IN";
      if (cd) cd.closest(".event-item").classList.toggle("live", !!e.live);
    });
  }
  if (state.view === "events") renderEvents();
  if (state.view === "server") renderServer();
  if (state.view === "weather") renderWeather();
  if (wx && state.notif === "granted") wx.checkAlerts(state.alerts, 5);
}, 1000);

// ---- Add to Home Screen ---------------------------------------------------
(function initHomeScreenInstall() {
  const banner = document.getElementById("installNudge");
  const button = document.getElementById("installAppBtn");
  const note = document.getElementById("installNudgeSub");
  if (!banner || !button) return;

  let installPrompt = null;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function isAppInstalled() {
    return isStandalone() ||
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
  }

  function syncInstallBanner() {
    banner.hidden = isAppInstalled();
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    syncInstallBanner();
    if (note) note.textContent = "Install the app on your device for quick access.";
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    banner.hidden = true;
  });

  button.addEventListener("click", async () => {
    if (isAppInstalled()) {
      banner.hidden = true;
      return;
    }

    if (installPrompt) {
      const promptEvent = installPrompt;
      installPrompt = null;
      button.disabled = true;
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === "accepted") {
          if (note) note.textContent = "Installing Pokeland Helper…";
        } else if (note) {
          note.textContent = "You can install it anytime from your browser menu.";
        }
      } catch (error) {
        console.warn("PWA install prompt failed:", error);
        if (note) note.textContent = "Open your browser menu and choose Add to Home Screen.";
      } finally {
        button.disabled = false;
        syncInstallBanner();
      }
      return;
    }

    if (ios) {
      window.alert("To add Pokeland Helper: tap the Share button in Safari, then choose “Add to Home Screen”.");
    } else {
      window.alert("To add Pokeland Helper: open your browser menu (⋮) and choose “Install app” or “Add to Home screen”.");
    }
  });

  syncInstallBanner();
  if (window.matchMedia) {
    const standaloneQuery = window.matchMedia("(display-mode: standalone)");
    if (standaloneQuery.addEventListener) standaloneQuery.addEventListener("change", syncInstallBanner);
    else if (standaloneQuery.addListener) standaloneQuery.addListener(syncInstallBanner);
  }
})();

// PWA: register service worker (enables Install prompt + offline shell)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(registration => registration.update()).catch(() => {});
  });
}
/* ═══ Liquid Glass prototype — behaviour ═══ */
(function () {
  const root = document.documentElement;
  root.classList.add("lg");
  const ua = navigator.userAgent;
  // lg-refract (SVG displacement + blur) is the heaviest effect we ship.
  // Desktop Chrome GPUs handle it fine; phones (Android and iOS alike) do not
  // — it was the main cause of the site feeling heavy/laggy on mobile.
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/.test(ua);
  if (window.chrome && !isMobile) root.classList.add("lg-refract");
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  // glass material on chrome pieces
  $$(".icon-btn, #clocksBox, .nav-inner, .wx-tabs").forEach(el => el.classList.add("lg-g"));

  /* sliding indicator for a row of items (tab bar lens / segmented thumb) */
  function slider(box, itemSel, cls, inset) {
    const ind = document.createElement("span"); ind.className = cls; box.prepend(ind);
    const place = (el, instant) => {
      if (!el || !el.offsetWidth) return;
      if (instant) ind.style.transition = "none";
      ind.style.setProperty("--x", el.offsetLeft + "px");
      ind.style.setProperty("--w", el.offsetWidth + "px");
      if (instant) { ind.offsetWidth; ind.style.transition = ""; }
    };
    const sync = instant => place($(itemSel + ".on", box), instant);
    new MutationObserver(() => sync(false)).observe(box, { subtree: true, attributes: true, attributeFilter: ["class"] });
    new ResizeObserver(() => sync(true)).observe(box);
    sync(true);
    requestAnimationFrame(() => sync(true));
    return { ind, place, sync };
  }

  /* tab bar: lens slides with a spring, magnifies on press, can be dragged across tabs */
  const navBox = $(".nav-inner");
  if (navBox) {
    const s = slider(navBox, ".nav-item", "lg-lens");
    const items = () => $$(".nav-item", navBox);
    let start = null, moved = false, swallow = false;
    navBox.addEventListener("pointerdown", e => {
      start = { x: e.clientX, item: e.target.closest(".nav-item") }; moved = false;
      s.ind.classList.add("press");
      if (start.item) s.place(start.item);
      start.id = e.pointerId;
    });
    navBox.addEventListener("pointermove", e => {
      if (!start) return;
      if (!moved && Math.abs(e.clientX - start.x) > 8) { moved = true; try { navBox.setPointerCapture(start.id); } catch (_) {} }
      if (!moved) return;
      s.ind.classList.add("drag");
      const r = navBox.getBoundingClientRect(), w = s.ind.offsetWidth;
      const x = Math.max(5, Math.min(r.width - w - 5, e.clientX - r.left - w / 2));
      s.ind.style.setProperty("--x", x + "px");
    });
    const end = e => {
      if (!start) return;
      s.ind.classList.remove("press", "drag");
      if (moved) {
        const r = navBox.getBoundingClientRect(), cx = e.clientX - r.left;
        const near = items().reduce((a, b) => Math.abs(b.offsetLeft + b.offsetWidth / 2 - cx) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - cx) ? b : a);
        swallow = true; setTimeout(() => swallow = false, 50);
        near.click();
        s.sync(false);
      } else if (!start.item) s.sync(false);
      start = null;
    };
    navBox.addEventListener("pointerup", end);
    navBox.addEventListener("pointercancel", () => { start = null; s.ind.classList.remove("press", "drag"); s.sync(false); });
    navBox.addEventListener("click", e => { if (swallow && e.isTrusted) { e.stopPropagation(); e.preventDefault(); } }, true);
  }

  /* coach-tip pointer near a corner → square that corner off */
  $$(".coach-tip").forEach(t => new MutationObserver(() => {
    const ax = parseFloat(t.style.getPropertyValue("--ax")) || 20, w = t.offsetWidth || 250;
    t.classList.toggle("lg-near-l", ax < 26);
    t.classList.toggle("lg-near-r", ax > w - 38);
  }).observe(t, { attributes: true, attributeFilter: ["style"] }));

  /* segmented controls */
  $$(".wx-tabs").forEach(box => slider(box, ".wx-tab", "lg-thumb"));
  const vs = $("#rotViewSw");
  if (vs) {
    const mark = () => $$("[data-rotview]", vs).forEach(b => { const on = /gold/.test(b.style.color); if (b.classList.contains("on") !== on) b.classList.toggle("on", on); });
    new MutationObserver(mark).observe(vs, { subtree: true, attributes: true, attributeFilter: ["style"] });
    mark();
    slider(vs, "[data-rotview]", "lg-thumb");
  }

  /* view transitions: fade-up the newly shown section */
  $$("main > section").forEach(sec => new MutationObserver(() => {
    if (!sec.classList.contains("hidden") && !sec.classList.contains("lg-enter")) {
      sec.classList.add("lg-enter"); setTimeout(() => sec.classList.remove("lg-enter"), 750);
    }
  }).observe(sec, { attributes: true, attributeFilter: ["class"] }));

  /* drag-to-dismiss for bottom sheets + drawer (from the handle/header area) */
  function draggable(panel, zoneSel, close) {
    $$(zoneSel, panel).forEach(z => z.classList.add("lg-drag-zone"));
    let y0 = null, t0 = 0, dy = 0;
    panel.addEventListener("pointerdown", e => {
      if (!e.target.closest(zoneSel) || e.target.closest("button:not(.sheet-handle)")) return;
      y0 = e.clientY; t0 = performance.now(); dy = 0;
      panel.setPointerCapture(e.pointerId);
      panel.style.transition = "none";
    });
    panel.addEventListener("pointermove", e => {
      if (y0 == null) return;
      dy = e.clientY - y0;
      const d = dy > 0 ? dy : dy * 0.18; // rubber band upwards
      panel.style.transform = "translateY(" + d + "px)";
    });
    const up = () => {
      if (y0 == null) return;
      const v = dy / Math.max(1, performance.now() - t0);
      y0 = null;
      if (dy > 110 || v > 0.7) {
        panel.style.transition = "transform .28s cubic-bezier(.4,0,1,1)";
        panel.style.transform = "translateY(calc(100% + 40px))";
        setTimeout(() => { close(); panel.style.transition = "none"; panel.style.transform = ""; panel.offsetWidth; panel.style.transition = ""; }, 260);
      } else {
        panel.style.transition = "transform .6s var(--spring)";
        panel.style.transform = "";
        setTimeout(() => panel.style.transition = "", 600);
      }
    };
    panel.addEventListener("pointerup", up);
    panel.addEventListener("pointercancel", up);
  }
  const drawer = $("#drawer");
  if (drawer) draggable(drawer, ".sheet-grab, .drawer-head", () => { const b = $("#btnClose"); b && b.click(); });
  $$(".sheet-overlay").forEach(ov => {
    const sh = $(".sheet", ov); if (!sh) return;
    draggable(sh, ".sheet-handle", () => ov.dispatchEvent(new MouseEvent("click", { bubbles: true })));
  });
})();

/* Legends Revolution registration popup removed; download link now opens the registration page directly. */


// Community poll opens automatically on every fresh page load while the home screen is active.
(function bindGamePollModal() {
  const modal = document.getElementById("gamePollModal");
  const closeButton = document.getElementById("gamePollClose");
  if (!modal || !closeButton) return;
  function closePoll() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("poll-modal-open");
  }
  closeButton.addEventListener("click", closePoll);
  modal.addEventListener("click", event => { if (event.target === modal) closePoll(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) closePoll();
  });
  if (document.getElementById("view-board") && !document.getElementById("view-board").classList.contains("hidden")) {
    window.setTimeout(() => {
      if (modal.classList.contains("open")) return;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("poll-modal-open");
      window.dispatchEvent(new Event("communitypoll:open"));
    }, 900);
  }
})();

// ── Community game poll (Cloudflare Pages Function + D1) ───────────────────
(function initGamePoll() {
  const root = document.getElementById("gamePollOptions");
  const totalEl = document.getElementById("gamePollTotal");
  const statusEl = document.getElementById("gamePollStatus");
  if (!root || !totalEl || !statusEl) return;
  const choices = [
    { id: "pokeland-legends", label: "Pokeland Legends", color: "#ff6548", tint: "rgba(255,101,72,.16)" },
    { id: "pokeland-world", label: "Pokeland World", color: "#36c9ff", tint: "rgba(54,201,255,.16)" },
    { id: "origin-reborn", label: "Origin Reborn", color: "#b18cff", tint: "rgba(177,140,255,.16)" },
    { id: "legends-revolution", label: "Legends Revolution", color: "#a8e65c", tint: "rgba(168,230,92,.16)" },
    { id: "pokeverse", label: "Pokeverse", color: "#ff79bd", tint: "rgba(255,121,189,.16)" }
  ];
  const storageKey = "pokeland_helper_game_poll_v1";
  let busy = false;
  const selected = new Set();

  const submit = document.createElement("button");
  submit.type = "button";
  submit.className = "poll-submit";
  submit.textContent = "Submit vote";
  submit.disabled = true;
  root.after(submit);

  function makeOption(choice) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "poll-option";
    button.dataset.pollOption = choice.id;
    button.style.setProperty("--game-accent", choice.color);
    button.style.setProperty("--game-tint", choice.tint);
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = '<span class="poll-option-head"><span class="poll-option-leading"><span class="poll-option-mark" aria-hidden="true"></span><span class="poll-option-name"></span></span><span class="poll-option-stats"><strong class="poll-option-meta">0%</strong></span></span><span class="poll-track"><span class="poll-fill"></span></span><span class="poll-option-foot"><span class="poll-option-count">0 votes</span><span class="poll-option-pick"></span></span>';
    button.querySelector(".poll-option-name").textContent = choice.label;
    button.addEventListener("click", () => {
      if (voted() || busy) return;
      if (selected.has(choice.id)) selected.delete(choice.id);
      else if (selected.size < 2) selected.add(choice.id);
      renderSelection();
    });
    return button;
  }
  choices.forEach(choice => root.appendChild(makeOption(choice)));
  function voted() { try { return localStorage.getItem(storageKey) === "1"; } catch (e) { return false; } }
  function renderSelection() {
    const hasVoted = voted();
    const modal = document.getElementById("gamePollModal");
    if (modal) modal.classList.toggle("poll-has-voted", hasVoted);
    root.querySelectorAll(".poll-option").forEach(row => {
      const active = selected.has(row.dataset.pollOption);
      row.classList.toggle("poll-selected", active);
      row.setAttribute("aria-pressed", String(active));
      row.disabled = hasVoted || busy || (!active && selected.size >= 2);
      const pick = row.querySelector(".poll-option-pick");
      if (pick) pick.textContent = active ? "Your pick" : "";
    });
    submit.disabled = hasVoted || busy || selected.size === 0;
    submit.hidden = hasVoted;
    statusEl.textContent = hasVoted ? "Vote submitted" : selected.size + "/2 selected · Choose up to two";
  }
  function render(data) {
    const total = Number(data.total) || 0;
    totalEl.textContent = total.toLocaleString() + (total === 1 ? " selection" : " selections");
    choices.forEach(choice => {
      const row = root.querySelector('[data-poll-option="' + choice.id + '"]');
      if (!row) return;
      const count = Number(data.counts && data.counts[choice.id]) || 0;
      const percent = total ? Math.round(count / total * 100) : 0;
      row.querySelector(".poll-option-count").textContent = count.toLocaleString() + (count === 1 ? " vote" : " votes");
      row.querySelector(".poll-fill").style.width = percent + "%";
      row.querySelector(".poll-option-meta").textContent = percent + "%";
    });
    renderSelection();
    if (voted()) submit.textContent = "Vote submitted";
  }
  async function refresh() {
    try {
      const response = await fetch("/api/poll", { cache: "no-store", headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Poll unavailable");
      render(await response.json());
    } catch (error) {
      if (root.querySelector(".poll-loading")) root.innerHTML = '<p class="poll-error">Poll is temporarily unavailable. Please try again.</p>';
      totalEl.textContent = "Results unavailable";
      statusEl.textContent = "Please refresh later";
    }
  }
  submit.addEventListener("click", async () => {
    if (busy || voted() || !selected.size) return;
    busy = true; renderSelection(); statusEl.textContent = "Submitting your vote…";
    try {
      const response = await fetch("/api/poll", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ options: Array.from(selected) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not submit vote");
      try { localStorage.setItem(storageKey, "1"); } catch (e) {}
      render(data);
    } catch (error) {
      statusEl.textContent = error.message || "Vote failed. Try again.";
      busy = false; renderSelection(); return;
    }
    busy = false; renderSelection();
  });
  const modal = document.getElementById("gamePollModal");
  window.addEventListener("communitypoll:open", refresh);
  window.setInterval(() => {
    if (document.visibilityState === "visible" && modal && modal.classList.contains("open")) refresh();
  }, 30000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && modal && modal.classList.contains("open")) refresh();
  });
})();;


// ── Game hub: Download view tabs, bonus-code copy, poll shortcut ─────────────
(function initGameHub() {
  const tabs = Array.from(document.querySelectorAll(".gh-tab"));
  const panels = Array.from(document.querySelectorAll(".gh-panel"));
  if (!tabs.length || !panels.length) return;
  const storageKey = "pokeland_helper_dl_game";
  const ids = tabs.map(t => t.dataset.game);

  function select(id, focus) {
    if (!ids.includes(id)) id = ids[0];
    tabs.forEach(t => {
      const on = t.dataset.game === id;
      t.classList.toggle("on", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    panels.forEach(p => p.classList.toggle("hidden", p.dataset.game !== id));
    try { sessionStorage.setItem(storageKey, id); } catch (e) {}
  }

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t.dataset.game));
    t.addEventListener("keydown", e => {
      let n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = tabs.length - 1;
      if (n === null) return;
      e.preventDefault();
      select(ids[n], true);
    });
  });

  let saved = null;
  try { saved = sessionStorage.getItem(storageKey); } catch (e) {}
  select(saved || ids[0]);

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(new Error("copy failed")); }
      catch (err) { reject(err); }
      finally { document.body.removeChild(ta); }
    });
  }

  document.querySelectorAll("[data-copy]").forEach(btn => {
    const label = btn.querySelector("span");
    const idle = label ? label.textContent : "";
    const target = btn.dataset.copyTarget ? document.getElementById(btn.dataset.copyTarget) : null;
    let timer = null;
    function flash(text, ok) {
      if (label) label.textContent = text;
      btn.classList.toggle("done", ok);
      clearTimeout(timer);
      timer = setTimeout(() => { if (label) label.textContent = idle; btn.classList.remove("done"); }, 1800);
    }
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy).then(
        () => flash("Copied ✓", true),
        () => {
          // Clipboard blocked: select the code so the person can copy it by hand.
          if (target) {
            const range = document.createRange();
            range.selectNodeContents(target);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
          }
          flash("Select & copy", false);
        }
      );
    });
  });

  const pollBtn = document.getElementById("ghPollBtn");
  if (pollBtn) pollBtn.addEventListener("click", () => { if (typeof openCommunityPoll === "function") openCommunityPoll(); });
})();


// ── Universal native sharing for Pokeland Helper ───────────────────────────
(function initUniversalShare() {
  const button = document.getElementById("sharePokelandBtn");
  const status = document.getElementById("sharePokelandStatus");
  if (!button || !status) return;

  const shareData = {
    title: "Pokeland Helper",
    text: "Check out Pokeland Helper — your companion for rotations, events, server timers, builds and guides.",
    url: "https://pokeland-helper-3sm.pages.dev/"
  };
  const idleText = status.textContent;

  async function copyShareLink() {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(shareData.url);
      return;
    }
    const field = document.createElement("textarea");
    field.value = shareData.url;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:-1000px;opacity:0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (!copied) throw new Error("Clipboard copy unavailable");
  }

  button.addEventListener("click", async function () {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }

    try {
      await copyShareLink();
      status.textContent = "Link copied — share it anywhere";
      window.setTimeout(function () {
        status.textContent = idleText;
      }, 2200);
    } catch (error) {
      window.prompt("Copy the Pokeland Helper link:", shareData.url);
    }
  });
})();
