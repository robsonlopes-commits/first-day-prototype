// Design System (Figma "Design System - First Day", Colors page) versus the new brand guidelines palette (Figma "First Day | Brand Guidelines", Color Palette slide), compared on 2026-12-15.
// `uses` is how many times the DS value appears in src/ (hex and rgb, Judge.me embeds left out); a trailing * means the count is shared with another token.
// status: change (value moves), same (identical), keeps (not in the new file, so it stays), new (only in the new file), open (no equivalent, needs a decision).
// Off-Palette rows are simpler: name (unique key), token (the Design System token it should be, or null), from (the value in the code), to (what it becomes in the new palette), uses, note.
// from / to: a hex for solids, or [r, g, b, a] for the helper tints. null means the palette has no such color.
export const GROUPS = [
  {
    key: 'brand', title: 'Brand Primary', rows: [
      { name: 'Noon Blue', from: '#486CED', to: '#485CC7', status: 'change', uses: '~320', note: 'The new Brand Logo & Icon color (PMS 2726 C). Buttons, links and blue bands get deeper and less saturated.' },
      { name: 'Late Noon Blue', from: '#5368C2', to: null, status: 'open', uses: '18*', note: 'No darker blue in the new file. #5368C2 is almost the new Noon Blue, so the two merge. The hover state needs a decision. The 18 uses are shared with Men.' },
      { name: 'Lighter Brand Blue', from: null, to: '#5C88DA', status: 'new', uses: '0', note: 'Bottle Base in the new file, the same color as Hydration.' },
    ],
  },
  {
    key: 'product', title: 'Product', rows: [
      { name: 'Multi', from: '#64DAA1', to: '#48D597', status: 'change', uses: '22' },
      { name: 'Tribiotic', from: '#DE4343', to: '#D6001C', status: 'change', uses: '4' },
      { name: 'Magnesium', from: '#776CB1', to: '#776CB1', status: 'same', uses: '53', note: 'Also our purple accent.' },
      { name: 'Brain', from: '#008780', to: '#008578', status: 'change', uses: '3' },
      { name: 'Protein', from: null, to: '#0077C8', status: 'new', uses: '0' },
      { name: 'Hydration', from: null, to: '#5C88DA', status: 'new', uses: '0' },
    ],
  },
  {
    key: 'segment', title: 'Segment', rows: [
      { name: 'Toddlers', from: '#00847C', to: '#00ACA0', status: 'change', uses: '0', note: 'The old Toddlers teal is now almost exactly the Brain color.' },
      { name: 'Kids', from: '#FFB511', to: '#FFAD00', status: 'change', uses: '25', note: 'Review stars and highlight words use the same yellow with their own tokens.' },
      { name: 'Women', from: '#F78684', to: '#F2827F', status: 'change', uses: '1' },
      { name: 'Teens', from: '#00B4E4', to: '#00B5E2', status: 'change', uses: '4' },
      { name: 'Men', from: '#5368C2', to: '#44499C', status: 'change', uses: '18*', note: 'The notification bar uses this color today.' },
      { name: 'Adults', from: null, to: '#862041', status: 'new', uses: '0' },
    ],
  },
  {
    key: 'surface', title: 'Surface', rows: [
      { name: 'Morning Blue', from: '#F2FBFF', to: '#F2FBFF', status: 'same', uses: '63' },
      { name: 'Late Morning Blue', from: '#E4F5FF', to: '#E4F5FF', status: 'same', uses: '41' },
      { name: 'White', from: '#FFFFFF', to: '#FFFFFF', status: 'same', uses: '422' },
    ],
  },
  {
    key: 'text', title: 'Text', rows: [
      { name: 'On Light Surface 1', from: '#2C3D50', to: '#2C3D50', status: 'keeps', uses: '325', note: 'Not in the new file.' },
      { name: 'On Light Surface 2', from: '#737373', to: '#737373', status: 'keeps', uses: '47', note: 'Not in the new file.' },
      { name: 'On Dark Surface', from: '#FFFFFF', to: '#FFFFFF', status: 'same', uses: '-' },
    ],
  },
  {
    key: 'feedback', title: 'Feedback', rows: [
      { name: 'Error', from: '#D24343', to: '#D24343', status: 'keeps', uses: '6', note: 'Not in the new file.' },
      { name: 'Info', from: '#71767E', to: '#71767E', status: 'keeps', uses: '1', note: 'Not in the new file.' },
      { name: 'Success', from: '#078942', to: '#078942', status: 'keeps', uses: '70', note: 'Not in the new file.' },
      { name: 'Warning', from: '#F7B31A', to: '#F7B31A', status: 'keeps', uses: '4', note: 'Not in the new file.' },
    ],
  },
  {
    key: 'helper', title: 'Helper', rows: [
      { name: 'Outline', from: '#D7EFFA', to: '#D7EFFA', status: 'keeps', uses: '54', note: 'Not in the new file.' },
      { name: 'Black 100, 75, 30, 10, 5 and 2%', from: [0, 0, 0, 0.1], to: [0, 0, 0, 0.1], status: 'same', uses: '-', label: 'rgba(0,0,0,x)' },
      { name: 'White 100, 75, 30, 10 and 5%', from: [255, 255, 255, 0.1], to: [255, 255, 255, 0.1], status: 'same', uses: '-', label: 'rgba(255,255,255,x)' },
      { name: 'Multi 10%', from: [100, 218, 161, 0.1], to: [72, 213, 151, 0.1], status: 'change', uses: '8' },
      { name: 'Tribiotic 10%', from: [222, 67, 67, 0.1], to: [214, 0, 28, 0.1], status: 'change', uses: '0' },
      { name: 'Mag 10%', from: [119, 108, 177, 0.1], to: [119, 108, 177, 0.1], status: 'same', uses: '28' },
      { name: 'Brain 10%', from: [0, 135, 128, 0.1], to: [0, 133, 120, 0.1], status: 'change', uses: '0' },
      { name: 'Toddlers 10%', from: [0, 132, 124, 0.1], to: [0, 172, 160, 0.1], status: 'change', uses: '0' },
      { name: 'Kids 10%', from: [255, 181, 17, 0.1], to: [255, 173, 0, 0.1], status: 'change', uses: '0' },
      { name: 'Women 10%', from: [247, 134, 132, 0.1], to: [242, 130, 127, 0.1], status: 'change', uses: '0' },
      { name: 'Teens 10%', from: [0, 180, 228, 0.1], to: [0, 181, 226, 0.1], status: 'change', uses: '0' },
      { name: 'Men 10%', from: [83, 104, 194, 0.1], to: [68, 73, 156, 0.1], status: 'change', uses: '0' },
    ],
  },
  {
    key: 'off', title: 'Off-Palette Colors in Code', kind: 'off', rows: [
      { name: 'Noon Blue, One Digit Off', token: 'Noon Blue', from: '#476DED', to: '#485CC7', uses: '119', note: '#476DED (118) and #496DEE (1), one digit off Noon Blue.' },
      { name: 'Other Noon Blue Lookalikes', token: 'Noon Blue', from: '#4A6BE0', to: '#485CC7', uses: '13', note: '#4A6BE0 (7) and #4567E7 (6), in the quiz and bundle builder.' },
      { name: 'Text, One Digit Off', token: 'Text', from: '#2C3E50', to: '#2C3D50', uses: '147', note: '#2C3E50 (144) and #2C3B50 (3), one digit off the text color.' },
      { name: 'Multi, One Digit Off', token: 'Multi', from: '#65DAA1', to: '#48D597', uses: '26', note: 'One digit off Multi.' },
      { name: 'Morning Blue, One Digit Off', token: 'Morning Blue', from: '#F2FBFE', to: '#F2FBFF', uses: '31', note: 'One digit off Morning Blue, which stays.' },
      { name: 'Old Men Blue', token: 'Men', from: '#474DA4', to: '#44499C', uses: '7', note: 'Old Men blue, from before the Design System.' },
      { name: 'Kids Yellow, One Digit Off', token: 'Kids', from: '#FFB512', to: '#FFAD00', uses: '2', note: 'One digit off Kids.' },
      { name: 'Pale Tints Without a Token', token: null, from: '#EFF4FF', to: null, uses: '174', note: '47 pale tints (#FAFAFA, #F2F2F2, #EEF1F6 and more). Fold into one token.' },
    ],
  },
];

export const DECISIONS = [
  { title: 'Hover of Buttons and Links', text: 'Today it is Late Noon Blue, a darker blue. The new palette has no darker blue, only the lighter #5C88DA. Options: a darkened #485CC7 outside the palette, a different hover effect such as opacity, or the lighter blue.' },
  { title: 'Men and Late Noon Blue Share 18 Uses', text: 'Men moves to #44499C (the notification bar uses it). Late Noon Blue merges into the new Noon Blue. The 18 places have to be sorted one by one.' },
  { title: 'Kids Yellow and the Review Stars', text: 'Stars and highlight words use the same #FFB511 as Kids, with their own tokens. Only the Kids segment moves to #FFAD00, or the stars as well?' },
];
