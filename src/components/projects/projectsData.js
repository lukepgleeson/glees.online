import gleesonlinePng from '../../assets/gleesonlinethumbnail.png';
import batnoti from '../../assets/bat-noti.png';
import scrimbaPng from '../../assets/scrimba.png';
import springBootPng from '../../assets/spring-boot.png';
import zombiePng from '../../assets/zombie.png';
import claigPng from '../../assets/claig.png';
import cargaiPng from '../../assets/cargai.png';

export default [
  {
    id: 1,
    title: 'glees.online',
    description:
      'This portfolio site — an ocean-themed interactive map built with React and Vite. Each island links to a different section: articles, projects, experience, and more.',
    image: gleesonlinePng,
    placeholderColor: '#639bff',
    link: 'https://github.com/lukepgleeson/glees.online',
  },
  {
    id: 2,
    title: 'Zombie Apocalypse',
    description:
      'A Java simulation of a viral zombie outbreak on an N×N grid. Features toroidal grid wrapping, complex infection chains, and an efficient queue-based spread architecture.',
    image: zombiePng,
    placeholderColor: '#4a7c59',
    link: 'https://github.com/lukepgleeson/zombie-apocalypse',
  },
  {
    id: 3,
    title: 'Bat-Noti',
    description:
      'A Bash script for i3 that fires separate low-battery notifications per battery, flashes keyboard LEDs, and supports configurable alert thresholds. MIT licensed.',
    image: batnoti,
    placeholderColor: '#b07d2e',
    link: 'https://github.com/lukepgleeson/bat-noti',
  },
  {
    id: 4,
    title: 'Scrimba Exercises',
    description:
      'Exercises from the Scrimba React course, covering React fundamentals, hooks, state management, and component patterns.',
    image: scrimbaPng,
    placeholderColor: '#4a90c4',
    link: 'https://github.com/lukepgleeson/scrimba-exercises',
  },
  {
    id: 5,
    title: 'Base Project',
    description:
      'A Spring Boot starter template providing a clean Maven project structure as a foundation for new Java web applications.',
    image: springBootPng,
    placeholderColor: '#6d4c41',
    link: 'https://github.com/lukepgleeson/base-project',
  },
  {
    id: 6,
    title: 'claig',
    description:
      'A Chrome extension on the Chrome Web Store that scrapes the job ad on the current page and writes a tailored cover letter with Claude. Node/Express backend with credit limits, Stripe payments and Docker deploys.',
    image: claigPng,
    placeholderColor: '#7e3ff2',
    link: 'https://claig.app',
  },
  {
    id: 7,
    title: 'cargai',
    description:
      'A Chrome extension on the Chrome Web Store for used car shopping. It reads any listing, fills in the details, estimates market value from comparable listings, and gives a direct verdict on which saved car to buy. React + FastAPI, with Stripe credits.',
    image: cargaiPng,
    placeholderColor: '#1f3a5f',
    link: 'https://cargai.app',
  },
];
