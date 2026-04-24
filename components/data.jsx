// Sample content used across STAUG mockups. English.

const SAMPLE_SONGS = [
  { id: 1, title: 'Great Is Thy Faithfulness', author: 'Thomas O. Chisholm', key: 'D', tempo: 84, time: '3/4', tags: ['hymn', 'praise'], ccli: '18723' },
  { id: 2, title: 'Come Thou Fount', author: 'Robert Robinson', key: 'G', tempo: 96, time: '4/4', tags: ['hymn', 'communion'], ccli: '108389' },
  { id: 3, title: 'How Deep The Father\u2019s Love', author: 'Stuart Townend', key: 'E', tempo: 68, time: '3/4', tags: ['modern', 'communion'], ccli: '1558110' },
  { id: 4, title: 'Holy, Holy, Holy', author: 'Reginald Heber', key: 'D', tempo: 88, time: '4/4', tags: ['hymn', 'trinity'], ccli: '1156' },
  { id: 5, title: 'In Christ Alone', author: 'Townend / Getty', key: 'D', tempo: 74, time: '4/4', tags: ['modern', 'easter'], ccli: '3350395' },
  { id: 6, title: 'Be Thou My Vision', author: 'Traditional Irish', key: 'Eb', tempo: 76, time: '3/4', tags: ['hymn', 'prayer'], ccli: '30639' },
  { id: 7, title: 'Amazing Grace', author: 'John Newton', key: 'G', tempo: 72, time: '3/4', tags: ['hymn', 'grace'], ccli: '22025' },
  { id: 8, title: 'The Lord\u2019s Prayer', author: 'Arr. Hillsong', key: 'C', tempo: 70, time: '4/4', tags: ['modern', 'prayer'], ccli: '7118795' },
  { id: 9, title: 'Build My Life', author: 'Pat Barrett', key: 'E', tempo: 68, time: '4/4', tags: ['modern', 'worship'], ccli: '7070345' },
  { id: 10, title: 'Goodness Of God', author: 'Jenn Johnson', key: 'A', tempo: 63, time: '6/8', tags: ['modern', 'testimony'], ccli: '7117726' },
  { id: 11, title: 'O Come All Ye Faithful', author: 'J.F. Wade', key: 'G', tempo: 92, time: '4/4', tags: ['hymn', 'advent'], ccli: '31054' },
  { id: 12, title: 'Nothing But The Blood', author: 'Robert Lowry', key: 'G', tempo: 90, time: '4/4', tags: ['hymn', 'communion'], ccli: '21453' },
];

// Amazing Grace with inline chords (ChordPro-rendered as monospace chord-over-lyric).
// Each slide has a label and an array of {chords, lyrics} lines.
const AMAZING_GRACE = {
  title: 'Amazing Grace',
  author: 'John Newton',
  originalKey: 'G',
  tempo: 72,
  time: '3/4',
  ccli: '22025',
  slides: [
    {
      label: 'Verse 1',
      lines: [
        { c: 'G       G/B   C      G', l: 'Amazing grace, how sweet the sound' },
        { c: '              Em    D', l: 'That saved a wretch like me' },
        { c: 'G       G/B      C     G', l: 'I once was lost, but now am found' },
        { c: '        Em      D    G', l: 'Was blind, but now I see' },
      ],
    },
    {
      label: 'Verse 2',
      lines: [
        { c: 'G       G/B       C        G', l: '\u2019Twas grace that taught my heart to fear' },
        { c: '                Em    D', l: 'And grace my fears relieved' },
        { c: 'G       G/B      C        G', l: 'How precious did that grace appear' },
        { c: '        Em       D    G', l: 'The hour I first believed' },
      ],
    },
    {
      label: 'Verse 3',
      lines: [
        { c: 'G        G/B     C    G', l: 'Through many dangers, toils and snares' },
        { c: '              Em   D', l: 'I have already come' },
        { c: 'G        G/B       C     G', l: '\u2019Tis grace hath brought me safe thus far' },
        { c: '         Em       D    G', l: 'And grace will lead me home' },
      ],
    },
    {
      label: 'Verse 4',
      lines: [
        { c: 'G       G/B       C        G', l: 'When we\u2019ve been there ten thousand years' },
        { c: '                Em    D', l: 'Bright shining as the sun' },
        { c: 'G       G/B       C       G', l: 'We\u2019ve no less days to sing God\u2019s praise' },
        { c: '        Em       D    G', l: 'Than when we\u2019d first begun' },
      ],
    },
  ],
};

const SAMPLE_PLAYLISTS = [
  { id: 1, name: 'Sunday Service \u2014 April 27', date: 'Apr 27, 2026', songs: 6, tags: ['mass', 'worship'], owner: 'Marie R.' },
  { id: 2, name: 'Easter Vigil', date: 'Apr 19, 2026', songs: 9, tags: ['mass', 'easter'], owner: 'Marie R.' },
  { id: 3, name: 'Youth Night \u2014 Tuesday', date: 'Apr 22, 2026', songs: 5, tags: ['youth', 'outdoors'], owner: 'Jonah P.' },
  { id: 4, name: 'Wednesday Prayer', date: 'Apr 23, 2026', songs: 4, tags: ['prayer'], owner: 'Marie R.' },
  { id: 5, name: 'Communion Set', date: 'Apr 20, 2026', songs: 3, tags: ['communion'], owner: 'Marie R.' },
];

const SUNDAY_PLAYLIST = [
  { pos: 1, title: 'Great Is Thy Faithfulness', key: 'D', orig: 'D', tempo: 84, note: 'Choir intro 4 bars' },
  { pos: 2, title: 'Come Thou Fount', key: 'A', orig: 'G', tempo: 96, note: 'Transpose up \u2014 easier for Rose' },
  { pos: 3, title: 'Holy, Holy, Holy', key: 'D', orig: 'D', tempo: 88, note: '' },
  { pos: 4, title: 'How Deep The Father\u2019s Love', key: 'D', orig: 'E', tempo: 68, note: 'Soft \u2014 communion' },
  { pos: 5, title: 'In Christ Alone', key: 'D', orig: 'D', tempo: 74, note: 'Final chorus a cappella' },
  { pos: 6, title: 'Amazing Grace', key: 'G', orig: 'G', tempo: 72, note: 'Closing \u2014 congregation' },
];

Object.assign(window, { SAMPLE_SONGS, AMAZING_GRACE, SAMPLE_PLAYLISTS, SUNDAY_PLAYLIST });
