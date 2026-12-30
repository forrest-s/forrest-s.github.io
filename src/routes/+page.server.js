import { base } from '$app/paths'

export function load() {
  const photos = {
    test: ''
  }

  const hero = {
    title: "Software Engineer",
    subTitle: "Web Developer",
    content: "I bring ideas to life through the art of coding.",
    desktopImg: `${base}/images/desktop/bg-1.avif`,
    id: 1
  }

  const about = [
    {
      title: "Software Engineer",
      content: "I'm a software engineer with 18 months of professional experience at CACI, where I built custom data visualizations and data flows for a web app serving multiple customers. My work connected SQL and graph databases to the interfaces people used, including planning and research visualizations for the Department of Defense. I earned my web development certification from V School in 2022, and I'm now pursuing a bachelor's in computer science at OSU-Cascades, expected in 2028. My recent projects include a multi-user chat server in Rust, a game site with online play backed by Node.js and PostgreSQL, and a Python app that brings together four microservices, one built by me and three by a teammate.",
      link: `${base}/resume.html`,
      linkText: 'View my resume',
      color: "yellow",
      colorTheme: 'blue',
      desktopImg: `${base}/images/desktop/about-1.avif`,
      id: 1
    },
    {
      title: "Leadership Under Pressure",
      content: "When your signature decides whether an aircraft is ready to fly, you learn to get the details right. For six years in the Air Force, I led maintenance teams, supervised training and safety programs, and gave final sign-off on grounding conditions. I carried those habits into project management, supervising shipping and receiving, and production work, where I've met or exceeded daily quotas. I set clear expectations, help people learn the job and take responsibility for the result. Software teams need the same things.",
      link: 'https://www.linkedin.com/in/yulerik-sorensen',
      linkText: 'See my LinkedIn',
      color: "red",
      colorTheme: 'blue',
      desktopImg: `${base}/images/desktop/about-2.avif`,
      id: 2
    },
  ];

  const knowledges = [
    {
      title: "Front End",
      content:
        "I build responsive interfaces with JavaScript, HTML and CSS, using React, Svelte, SvelteKit and Tailwind. At CACI, I built custom data visualizations and maintained user interfaces backed by microservices and APIs. My projects include React apps with routing, logins and live API data, a Pokédex in plain JavaScript with automated tests, and a browser chat client written in Rust with Leptos. I choose the framework that suits the project, and I use plain HTML and CSS when that's all it needs.",
      colorTheme: "green",
      desktopImg: `${base}/images/desktop/services-1.avif`,
      technologies: ['JavaScript', 'HTML', 'CSS', 'React', 'Svelte', 'JQuery', 'Websockets'],
      id: 1
    },
    {
      title: "Back End",
      content:
        "I build APIs and services with Node.js, TypeScript, Express, Python and Rust. I've worked with SQL and graph databases professionally at CACI, and with PostgreSQL and MongoDB in my own full-stack apps. My networking experience includes REST APIs, HTTP microservices, WebSockets and TCP. For my Rust chat server, I used a custom message protocol over TCP, secured connections with TLS, and deployed it on Google Cloud behind a Caddy reverse proxy.",
      colorTheme: "green",
      desktopImg: `${base}/images/desktop/services-2.avif`,
      technologies: ['Node.js', 'TypeScript', 'Express.js', 'Python', 'PostgreSQL', 'MongoDB', 'Docker', 'Rust'],
      id: 2
    },
  ];

  // url is the live demo and source is the code. A project can have either or both.
  // Featured projects always show. The rest are behind the "See more projects" button.
  const projects = [
    {
      image: `${base}/images/rust-chat.png`,
      url: 'https://chat.modestmightweb.com',
      source: 'https://github.com/forrest-s/chat',
      content:
        "A multi-user chat server written in Rust, with terminal and browser clients, deployed on Google Cloud. It has chat rooms, private messages, accounts created by invite code, and TLS encryption.",
      title: "Rust Chat Server",
      technologies: ['Rust', 'Tokio', 'Leptos', 'Google Cloud'],
      note: 'Choose "join as guest" to try the demo.',
      featured: true,
      id: 9
    },
    {
      image: `${base}/images/just-games.jpg`,
      url: 'https://forrest-s.github.io/just-games/',
      source: 'https://github.com/forrest-s/just-games',
      content:
        "21 card, dice, board and puzzle games, three of them playable online against a friend. The site is plain JavaScript, backed by an API I built with Node.js, TypeScript and PostgreSQL. The server checks every online move and keeps each player's ships hidden. Signed-in players can pick up a game on another device, and games still work when the server is down.",
      title: 'Just Games',
      technologies: ['TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'WebSockets', 'JavaScript', 'Google Cloud'],
      note: 'No account needed. To try an online game, open the invite link in a second browser.',
      featured: true,
      id: 7
    },
    {
      image: `${base}/images/exercise-tracker.jpg`,
      url: 'https://exercise-tracker-vbmc.onrender.com/',
      source: 'https://github.com/forrest-s/exercise-tracker',
      content:
        "A full-stack workout logbook that shows what you lifted last time as you log each set. It has progress charts, personal records, templates and a community for sharing workouts, and it opens offline. The front end is React, with a Node.js, Express and MongoDB back end. Tests run on every pull request.",
      title: "Exercise Tracker",
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'GitHub Actions'],
      note: 'Choose "Try the demo" to look around without an account. It may take a minute to start.',
      featured: true,
      id: 4
    },
    {
      image: `${base}/images/lotr-library.jpg`,
      url: 'https://lotr-svelte.vercel.app',
      source: 'https://github.com/forrest-s/lotrSvelte',
      content:
        "Browse over 900 Lord of the Rings characters as books on a library shelf. Search by name, filter by race or first letter, explore the map, and open a book to read about its character. Every page is built ahead of time with data from The One API, so visitors never wait on it. It has unit and browser tests.",
      title: "The Library of Middle-earth",
      technologies: ['Svelte', 'SvelteKit', 'Playwright', 'Vitest', 'Vercel'],
      featured: true,
      id: 6
    },
    {
      image: `${base}/images/what-to-wear.png`,
      source: 'https://github.com/forrest-s/what-to-wear',
      content:
        "A Python terminal app that suggests outfits from a live forecast or weather you enter yourself. It uses four HTTP microservices: I built Unit Conversion, and my teammate Daniel built the other three. Each service sits behind its own client, so the app keeps working when one is down.",
      title: "What To Wear",
      technologies: ['Python', 'Microservices'],
      featured: true,
      id: 8
    },
    {
      image: `${base}/images/pokemon.png`,
      url: 'https://forrest-s.github.io/pokedex/',
      source: 'https://github.com/forrest-s/pokedex',
      content:
        "Look up any Pokémon in a working Pokédex, with search suggestions and filters by letter and generation. It's plain JavaScript, HTML and CSS using live data from PokéAPI. Unit and browser tests run on every push, and the site only publishes if they pass.",
      title: "Pokédex",
      technologies: ['JavaScript', 'HTML', 'CSS', 'Playwright', 'GitHub Actions'],
      featured: true,
      id: 5
    },
    {
      image: `${base}/images/modest-might-web.jpg`,
      url: 'https://modestmightweb.com',
      content:
        "The website for my web business, designed for phones first and scoring 100/100 on PageSpeed. I built its newsletter system with Supabase, Mailgun and Vercel serverless functions, so visitors can subscribe and unsubscribe on their own.",
      title: "Modest Might Web",
      technologies: ['JavaScript', 'Supabase', 'Mailgun', 'Vercel'],
      id: 10
    },
    {
      image: `${base}/images/lotr-app.png`,
      url: 'https://charactersoflordoftherings.surge.sh/',
      source: 'https://github.com/yulerik/lotr-characters',
      content:
        "This application connects to The-One-API to retrieve character information from the Lord of the Rings franchise. Each card displays detailed character information and, if available, famous movie quotes. It is built using React and calls the API directly from the browser.",
      title: "Characters of the Lord of the Rings",
      technologies: ['React', 'Surge'],
      id: 1
    },
    {
      image: `${base}/images/bounty-hunter-app.png`,
      url: 'https://bounty-hunter-db.onrender.com/',
      source: 'https://github.com/yulerik/bounty-hunter-db',
      content:
        "This is a full-stack application that utilizes a database for storing bounties. Users can add bounties to the database and track their progress. The front-end is built using React, while the back-end is powered by Node.js and Express. The database is managed using MongoDB and Mongoose, which facilitates schema creation.",
      title: "Bounty Hunter",
      technologies: ['React', 'Express.js', 'Node.js', 'MongoDB', 'Render'],
      note: 'The demo may take a minute to start.',
      id: 2
    },
    {
      image: `${base}/images/books-weve-read.png`,
      url: 'https://books-weve-read.onrender.com/',
      source: 'https://github.com/yulerik/books-weve-read',
      content:
        "A shared book database where users add books with their authors and genres, or browse what others have added. The front end uses React with React Router, and the back end uses Node.js and Express with MongoDB and Mongoose.",
      title: "Books We've Read Database",
      technologies: ['React', 'Express.js', 'Node.js', 'MongoDB', 'Render'],
      note: 'The demo may take a minute to start.',
      id: 3
    }
  ];

  return {
    photos,
    about,
    knowledges,
    projects,
    hero
  };
}
