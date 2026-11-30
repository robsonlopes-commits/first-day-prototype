// The two hero videos of the Sesame Street Behind the Science landings (2026-11-25). They are AI MOCKUPS made to evaluate the concept before a real shoot: four key frames made with the
// image model (Nano Banana 2.1, 1K, 16:9, the people of the shot as references so they stay the same), each one animated into a 4 second clip (Gemini Omni 1.2 Flash, 360p, image to video;
// Veo 3.1 Lite was retired from the API) and joined in order (16:9), with the audio dropped (no voices, no songs: Sesame Workshop guidelines). The prompts below are the exact
// ones that were sent; the info button on the video opens them. No Sesame Street character, logo or text is in the video (the library art and the 2D logo are laid on top by the page).
export const MODEL_NOTE = 'AI mockup video to test the concept before a real shoot. Four key frames made with Nano Banana 2.1 (1K, 16:9), each animated into a 4 second clip with Gemini Omni 1.2 Flash (360p, image to video), joined in order (16:9). The audio of the clips was removed. Pending Sesame Workshop approval.';

const STYLE = 'Photorealistic editorial family photography, soft natural window light, warm and bright, airy white and light blue palette with subtle cobalt blue accents, shallow depth of field, candid and dignified, natural realistic faces and hands. 16:9 frame with everything important in the middle third (it will be cropped to a square). No text, no logos, no cartoon characters, no other brand names.';
const STYLE_BOTTLE = STYLE.replace('No text, no logos', 'No other text, no logos');
const MOTION = 'No speech, no music, no text on screen. Natural realistic motion, steady camera, the subject stays centered.';
const BOTTLE = "The bottle is the official product shown in image 2, used exactly as is (do not change its label, shape or colors): a tall cylinder 4.72 inches tall and 2.95 inches wide, clearly taller than wide, about 1.2 times the length of the toddler's hand, with a thin perfectly flat closed lid like in images 3 and 4.";
const ABSTRACT_LOOK = 'no text, no characters, no anatomy. 16:9 with the shapes in the middle third.';

const A = 'a two year old Hispanic boy with short dark hair in a yellow t-shirt and his mother with shoulder-length brown hair, in a bright modern kitchen';
const B = 'a two year old Black girl with curly hair in two puffs wearing a yellow top and her father with a short beard, in a bright modern home';

export const VIDEO_MULTI = {
  src: '/assets/custom/ss-bts-multi.mp4',
  poster: '/assets/custom/ss-bts-multi-poster.jpg',
  title: "Toddlers' Multi video",
  shots: [
    { title: '1 · The plate', image: `${A}. The boy sits at the kitchen table and pushes away a plate of broccoli with a grumpy little face, his mother beside him looks tired but kind. ${STYLE}`, video: `The toddler pushes the plate of broccoli away with both small hands and frowns, then sighs, while his mother leans in gently with a kind tired smile. ${MOTION}` },
    { title: '2 · A playful look at the gaps', image: `Soft bright playful abstract scene, round pastel particles in orange, green, red and blue floating and glowing gently on a clean sky blue gradient background, depth of field, calm and cheerful, ${ABSTRACT_LOOK.replace('shapes', 'particles')}`, video: `The glowing pastel particles drift and swirl slowly and softly, the camera slowly pushes in, calm and cheerful. ${MOTION}` },
    { title: '3 · The Multi', image: `Image 1 shows a boy and his mother at a kitchen table. Make a new photo in the same kitchen with the same boy and mother: a close-up of the table where the toddler's small hand holds out a star-shaped orange gummy next to a bottle standing upright on the table, the boy's smiling face soft in the background. ${BOTTLE} ${STYLE_BOTTLE} (references: shot 1 key frame, the official Multi bottle, two lid photos)`, video: `The toddler smiles and slowly moves the star-shaped gummy in his open hand toward his mouth. The bottle on the table stays perfectly still and unchanged. The camera slowly pushes in. ${MOTION}` },
    { title: '4 · The happy ending', image: `Image 1 shows a boy and his mother at a kitchen table. Make a new photo of the same boy and mother in the same kitchen: now the boy giggles happily and takes a bite of a small broccoli floret held in his hand, the mother laughs warmly next to him, no product visible. ${STYLE_BOTTLE} (reference: shot 1 key frame)`, video: `The boy giggles and chews happily after the bite, then reaches for another floret, his mother laughs warmly beside him. ${MOTION}` },
  ],
};

export const VIDEO_PROBIOTIC = {
  src: '/assets/custom/ss-bts-probiotic.mp4',
  poster: '/assets/custom/ss-bts-probiotic-poster.jpg',
  title: "Toddlers' Probiotic video",
  shots: [
    { title: '1 · The bathroom door', image: `${B}. The girl hops from foot to foot in the hallway by an open bathroom door, a little restless, her father crouches next to her with a patient kind smile. Everyone fully clothed, dignified, nothing graphic. ${STYLE}`, video: `The little girl hops from foot to foot in the hallway, a little restless, while her father crouches beside her and watches with a patient kind smile. ${MOTION}` },
    { title: '2 · Three little helpers', image: `Soft bright playful abstract scene, three friendly smooth round shapes in soft green, orange and blue rolling toward each other on a clean pastel sky blue background and gently meeting in the middle, glow, depth of field, calm and cheerful, ${ABSTRACT_LOOK.replace('no text, no characters', 'no text, no faces, no characters')}`, video: `The three round shapes roll slowly toward each other and gently meet in the middle, glowing softly, the camera slowly pushes in. ${MOTION}` },
    { title: '3 · The Probiotic', image: `Image 1 shows a toddler girl and her father in a home hallway. Make a new photo in the bathroom of the same home with the same girl and father: a close-up of the bathroom shelf where the toddler's small hand holds out a round golden-yellow kiwi colored gummy next to a bottle standing upright on the shelf, the girl's smiling face soft in the background. ${BOTTLE} ${STYLE_BOTTLE} (references: shot 1 key frame, the official Probiotic bottle, two lid photos)`, video: `The toddler smiles and slowly moves the round golden gummy in her small hand toward her mouth. The bottle on the shelf stays perfectly still and unchanged. The camera slowly pushes in. ${MOTION}` },
    { title: '4 · Bath time', image: `Image 1 shows a toddler girl and her father in a home hallway. Make a new photo of the same girl and father in the bright bathroom: the girl, fully clothed in pajamas and a hooded towel, laughs happily and pats a yellow rubber duck that her father holds beside a bathtub, bathtub edge visible, no product visible. ${STYLE_BOTTLE} (reference: shot 1 key frame)`, video: `The girl in the hooded towel laughs happily and pats the yellow rubber duck while her father gently squeaks it and smiles. ${MOTION}` },
  ],
};
