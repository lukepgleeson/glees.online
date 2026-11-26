import batNoti from './articles/bat-noti.md?raw';
import mockoon from './articles/mockoon.md?raw';
import hypeEngine from './articles/hype-engine.md?raw';
import claig from './articles/claig.md?raw';
import cargai from './articles/cargai.md?raw';

// slot: position of this snippet on the newspaper image (percentages of image dimensions)
const SLOTS = [
  { top: '5%',  left: '22%', width: '26%', height: '33%' }, // left page, upper-right (beside Smoke Bomb ad)
  { top: '43%', left: '3%',  width: '22%', height: '45%' }, // left page, lower-left
  { top: '43%', left: '26%', width: '22%', height: '45%' }, // left page, lower-right
  { top: '24%', left: '53%', width: '43%', height: '12%' }, // right page, above Coffry ad
  { top: '37%', left: '66%', width: '30%', height: '46%' }, // right page, right of Coffry ad
];

export default [
  {
    id: 1,
    title: 'Bat-Noti: Battery Alerts for i3',
    snippet: 'My Lenovo T480 has two batteries and kept dying on me. So I wrote a bash script that fires a separate notification per battery and flashes the keyboard LEDs.',
    content: batNoti,
    slot: SLOTS[0],
  },
  {
    id: 2,
    title: 'Easy API Testing with Mockoon & Docker',
    snippet: 'A handy one-liner using Mockoon CLI and an OpenAPI spec to spin up a fully mocked API in seconds — no backend setup required.',
    content: mockoon,
    slot: SLOTS[1],
  },
  {
    id: 3,
    title: 'Hype Engine: A Hackathon Win',
    snippet: 'A communal Hype bar, a live KICK overlay, and KICK Signal: a Claude-powered coach that reads the room for streamers. Built in a day, and it won Challenge 1.',
    content: hypeEngine,
    slot: SLOTS[2],
  },
  {
    id: 4,
    title: 'claig: AI Cover Letters in One Click',
    snippet: 'A Chrome extension that reads the job ad you have open and drafts a tailored cover letter with Claude, from scraping and prompt injection to Stripe payments.',
    content: claig,
    slot: SLOTS[3],
  },
  {
    id: 5,
    title: 'cargai: A Second Opinion on Car Listings',
    snippet: 'A Chrome extension that reads any used car listing, estimates its market value and tells you straight which saved car to buy.',
    content: cargai,
    slot: SLOTS[4],
  },
];
