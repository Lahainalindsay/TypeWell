export const readingAidUpdated = "2026-12-14";

// These are editorial reading aids, not endorsements by a fluent reviewer.
// Keep each Hawaiian entry paired with the exact source used by the test.
export const hawaiianReadingAids = [
  { source: "Aloha kākou. He lā maikaʻi kēia. E hele kākou i kahakai i kēia kakahiaka. E lawe mai i ka wai a me ka pāpale.", english: "Hello, everyone. This is a beautiful day. Let us go to the beach this morning. Bring water and a hat." },
  { source: "Aia ka ʻohana ma ka hale. Ke hoʻomākaukau nei ka makuahine i ka ʻaina kakahiaka. Ke heluhelu nei ke keiki i ka puke.", english: "The family is at home. The mother is preparing breakfast. The child is reading a book." },
  { source: "He nani nā pua ma ka māla. Ke hīmeni nei nā manu ma luna o nā lāʻau. He mālie ka makani i kēia ahiahi.", english: "The flowers in the garden are beautiful. The birds are singing up in the trees. The wind is gentle this evening." },
  { source: "E mālama i ka ʻāina a me ke kai. E ʻohi i ka ʻōpala ma ke kahakai. He waiwai ka wai. E mālama pono kākou i ka wai.", english: "Care for the land and the sea. Pick up rubbish on the beach. Water is valuable. Let us take good care of water." },
  { source: "Aia ke kumu ma ke kula. Ke aʻo nei nā haumāna i ka ʻōlelo Hawaiʻi. E hoʻolohe pono a e kākau i nā huaʻōlelo.", english: "The teacher is at school. The students are learning Hawaiian. Listen carefully and write the words." },
  { source: "Makemake au e hele i ka hale waihona puke. Nui nā puke ma laila. E heluhelu pū kāua i kekahi moʻolelo pōkole. E kūkākūkā kāua no ka moʻolelo.", english: "I would like to go to the library. There are many books there. Let us, you and I, read a short story together. Let us discuss the story." },
  { source: "Aia ka mahina ma luna o ke kuahiwi. Ke ʻālohilohi nei nā hōkū i ka lani. He pō mālie kēia ma Maui.", english: "The moon is above the mountain. The stars are shining in the sky. This is a peaceful night on Maui." },
  { source: "E hele mai i ka hale i ka lā ʻapōpō. E ʻai pū kākou a e kamaʻilio. Mahalo nui no kou kōkua.", english: "Come to the house tomorrow. Let us eat together and talk. Thank you very much for your help." },
] as const;

export const soraniReadingAid = {
  source: "تایبەت بە دەرچوانی زانکۆ بۆ داواکردنی بڕوانامە و بەدواداچوونی داواکارییەکان",
  english: "For university graduates to request certificates and follow up on their applications.",
  sourceUrl: "https://certificate.soran.edu.iq/",
} as const;
