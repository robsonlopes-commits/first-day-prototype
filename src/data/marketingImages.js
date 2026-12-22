// The lifestyle photos of the Sesame Street editions, sent by Marketing on 2026-12-07 and improved by them on 2026-12-09 (public/assets/marketing/; all replaced except kids-sky, kitchen-veg and bathroom, which came back identical). They REPLACE every lifestyle picture we had generated here (ss-kitchen, ss-bath, ss-essentials,
// ss-berries, ss-boy, ss-lifestyle in the page body, ssm-banner, ssm-lifestyle in the page body).
// The park and street scroll scenes (ParkScroll, StreetScroll) use their own pictures at the end, sent by the team on 2026-12-22 (public/assets/custom/, desktop 2400x1018 and phone 1045x1400 WebP):
// ss-scene-multi (Toddlers' Multi PDP and its landing), ss-scene-pack (Starter Pack), ss-scene-probiotic (Probiotic PDP and its landing). They replace the AI mockups (ss-park-inside, ssm-house-inside,
// ssp-house-inside), which stay in the folder but are not used.
// NOT replaced (the owner will send other pictures for them): the gallery of the buy box and the product list components (ss-card-*). The infographics (comparison tables, "Nutrition Never Tasted
// So Good", "Developed with Harvard and Yale", the symptoms wheel) are not lifestyle pictures and stay.
// Where there was no matching picture the same photo is used again. Multi bottle (Elmo): kids, girl, kitchen, tote. Probiotic bottle (Cookie Monster): all the others.
const D = '/assets/marketing/';
export const MK = {
  // The MAIN image of the gallery of the buy box (2000 x 2000, "Limited Edition" art with the official bottle), sent by Marketing on 2026-12-07. Only the first slide of each gallery changes.
  galleryMulti: { src: `${D}mk-gallery-multi-limited-edition.webp`, alt: 'First Day Toddlers The Multi, Sesame Street edition, with Elmo on the label, in front of a Sesame Street scene with the words Limited Edition.' },
  galleryBundle: { src: `${D}mk-gallery-bundle-limited-edition.webp`, alt: "First Day Toddlers' Starter Pack, Sesame Street edition: The Multi with Elmo on the label and the Pre + Post Probiotic with Cookie Monster on the label, side by side in front of a Sesame Street sky and skyline." },
  galleryProbiotic: { src: `${D}mk-gallery-probiotic-limited-edition.webp`, alt: 'First Day Toddlers Pre + Post Probiotic, Sesame Street edition, with Cookie Monster on the label, in front of a park scene with the words Limited Edition.' },
  // Toddlers' Multi
  multiKidsSky: { src: `${D}mk-multi-kids-sky.jpg`, alt: 'Two children laugh at the camera against a blue sky, each holding The Multi bottle.' },
  multiGirlSoup: { src: `${D}mk-multi-girl-soup.jpg`, alt: 'A girl eats a bowl of chicken noodle soup at a table seen from above, with nuggets, carrot sticks, an apple, blueberries and The Multi bottle beside her.' },
  multiKitchen: { src: `${D}mk-multi-kitchen-berries.webp`, alt: 'The Multi bottle on a wooden board in a bright kitchen, with strawberries, blueberries and bananas.' },
  // New on 2026-12-09, no slot on a page yet: the same breakfast scene as the Probiotic boy eating, with The Multi bottle.
  multiBoyEating: { src: `${D}mk-multi-boy-eating.jpg`, alt: 'A boy in a red striped shirt laughs and eats a nugget, holding The Multi bottle, with nuggets, mac and cheese and a fried egg on the table.' },
  multiTote: { src: `${D}mk-multi-tote-bag.jpg`, alt: 'A parent packs a tote bag on a picnic blanket with a bunny, a sippy cup, toys and The Multi bottle.' },
  // Toddlers' Pre + Post Probiotic
  probioticBathroom: { src: `${D}mk-probiotic-bathroom-shelf.jpg`, alt: 'The Pre + Post Probiotic bottle on a bathroom shelf beside folded towels, a rubber duck, a succulent and two toothbrushes.' },
  probioticBoyEating: { src: `${D}mk-probiotic-boy-eating.jpg`, alt: 'A toddler boy laughs and eats a gummy, holding the Pre + Post Probiotic bottle, with nuggets, mac and cheese and a fried egg on the table.' },
  probioticDadToddler: { src: `${D}mk-probiotic-dad-toddler.jpg`, alt: 'A father and his toddler daughter laugh together at a table, with the Pre + Post Probiotic bottle, blocks, books and a teddy bear.' },
  probioticBoyBerries: { src: `${D}mk-probiotic-boy-berries.jpg`, alt: 'A toddler boy laughs and eats a blueberry from a bowl of berries, with the Pre + Post Probiotic bottle on the kitchen table.' },
  probioticPicnic: { src: `${D}mk-probiotic-picnic.jpg`, alt: 'Two toddlers play with picture cards on a picnic blanket in a park, with the Pre + Post Probiotic bottle, grapes, popcorn and sandwiches.' },
  probioticKitchen: { src: `${D}mk-probiotic-kitchen-veg.jpg`, alt: 'The Pre + Post Probiotic bottle on a wooden board in a sunny kitchen, with broccoli, carrots, red pepper, spinach, blueberries, an apple and an orange.' },
  probioticDuffel: { src: `${D}mk-probiotic-duffel-bag.jpg`, alt: 'The Pre + Post Probiotic bottle in an open yellow sports bag with soccer shoes, a jersey, a water bottle and a towel.' },
  // Real photos (UGC) sent by the team on 2026-12-21 to replace the AI images on the two Sesame PDPs (Multi and Probiotic), see the de/para in Figma "temporary - SS photo replacement".
  // Cropped square (1:1, heads and faces kept whole; the kitchen one comes from a 9:16 video frame), 1200 px wide, WebP. Only the two PDPs use them; the landing pages still use the Marketing images above.
  ugcMultiBottles: { src: `${D}ugc-multi-bottles.webp`, alt: 'A woman in a cream knit set holds The Multi and the Pre + Post Probiotic bottles at her waist.' },
  ugcProbioticKitchen: { src: `${D}ugc-probiotic-kitchen.webp`, alt: 'A mother smiles at her toddler daughter, who sits on the kitchen counter and laughs.' },
  ugcProbioticDoor: { src: `${D}ugc-probiotic-door.webp`, alt: 'A young woman holds a toddler on her hip and offers him a small snack in the kitchen.' },
  ugcProbioticBottles: { src: `${D}ugc-probiotic-bottles.webp`, alt: 'Two hands hold The Multi and the Pre + Post Probiotic bottles in front of green leaves.' },
  ugcProbioticToddlerEating: { src: `${D}ugc-probiotic-toddler-eating.webp`, alt: 'A toddler girl in a white top sits on a patio chair and puts a small snack in her mouth.' },
  ugcProbioticHandBottle: { src: `${D}ugc-probiotic-hand-bottle.webp`, alt: 'A hand holds The Multi bottle up against a blue sky in a sunny backyard.' },
};
