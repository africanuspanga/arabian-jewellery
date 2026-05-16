export interface Testimonial {
  id: string;
  name: string;
  stars: number;
  product: string;
  text: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Khadija Mohamed",
    stars: 5,
    product: "Bridal Set",
    initials: "KM",
    text: "My wedding was made absolutely perfect by the stunning bridal set from Arabian Gems. From the moment I walked into the showroom, the team listened to exactly what I envisioned. The 22kt gold necklace and matching earrings were beyond anything I could have imagined — every guest commented on how radiant I looked. I will treasure these pieces forever.",
  },
  {
    id: "2",
    name: "Latifa Hassan",
    stars: 5,
    product: "Gold Bangles",
    initials: "LH",
    text: "I purchased a set of six gold bangles as a gift to myself and the craftsmanship is truly exceptional. You can feel the weight and quality the moment you hold them — this is real 22kt gold, not the hollow pieces you find elsewhere. The filigree detailing is incredibly fine and precise. Arabian Gems maintains the highest standards I have encountered in Dar es Salaam.",
  },
  {
    id: "3",
    name: "Ally Shaibu",
    stars: 5,
    product: "Diamond Ring",
    initials: "AS",
    text: "I came to Arabian Gems looking for the perfect engagement ring and the team helped me find something far more beautiful than I had in mind. The diamond is brilliant, the setting is flawless, and the ring fits perfectly. My fiancée cried when she saw it. Three months later she still says it is the most beautiful thing she has ever owned. Thank you for making such a special moment unforgettable.",
  },
  {
    id: "4",
    name: "Alexander Johannes",
    stars: 5,
    product: "Necklace Set",
    initials: "AJ",
    text: "I wanted something truly special for my wife's 15th anniversary gift and Arabian Gems delivered beyond all expectations. The necklace set I chose is elegant, weighty, and beautifully finished. My wife was speechless — she told me it was the best gift I have ever given her. The packaging and presentation were also impeccable. I will not go anywhere else for fine jewellery.",
  },
  {
    id: "5",
    name: "Salehe Bin Salum",
    stars: 5,
    product: "Custom Design",
    initials: "SB",
    text: "I brought a sketch of a design that has been in my family for three generations and asked Arabian Gems to recreate it in 22kt gold. The result is a masterpiece that honours the original while achieving a quality that far surpasses the old piece. The team was patient, communicative, and extraordinarily skilled. If you want custom jewellery in Dar es Salaam, there is only one place to go.",
  },
];
