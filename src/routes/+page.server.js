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
      content: "I'm a software engineer with 18 months of professional experience at CACI, where I built custom data visualizations and data flows for a web app serving multiple customers. My work connected SQL and graph databases to the interfaces people used, including planning and research visualizations for the Department of Defense. I earned my web development certification from V School in 2022, and I'm now pursuing a bachelor's in computer science at OSU-Cascades, expected in 2028. My recent projects include a multi-user chat server in Rust and a Python app that brings together four microservices, one built by me and three by a teammate.",
      link: `${base}/resume.html`,
      color: "yellow",
      colorTheme: 'blue',
      desktopImg: `${base}/images/desktop/about-1.avif`,
      id: 1
    },
    {
      title: "Leadership Under Pressure",
      content: "When your signature decides whether an aircraft is ready to fly, you learn to get the details right. For six years in the Air Force, I led maintenance teams, supervised training and safety programs, and gave final sign-off on grounding conditions. I carried those habits into project management, supervising shipping and receiving, and production work, where I've met or exceeded daily quotas. I set clear expectations, help people learn the job and take responsibility for the result. Software teams need the same things.",
      link: 'https://www.linkedin.com/in/yulerik-sorensen',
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
        "I build responsive interfaces with JavaScript, HTML and CSS, using React, Svelte, SvelteKit and Tailwind. At CACI, I built custom data visualizations and maintained user interfaces backed by microservices and APIs. My projects include React apps with routing, logins and live API data, a Pokedex built with Deno and Fresh, and a browser chat client written in Rust with Leptos. I choose the framework that suits the project, and I use plain HTML and CSS when that's all it needs.",
      colorTheme: "green",
      desktopImg: `${base}/images/desktop/services-1.avif`,
      technologies: ['JavaScript', 'HTML', 'CSS', 'React', 'Svelte', 'JQuery', 'Websockets'],
      id: 1
    },
    {
      title: "Back End",
      content:
        "I build APIs and services with Node.js, Express, Python and Rust. I've worked with SQL and graph databases professionally at CACI, and with MongoDB and Mongoose in my own full-stack apps. My networking experience includes REST APIs, HTTP microservices, WebSockets and TCP. For my Rust chat server, I used a custom message protocol over TCP, secured connections with TLS, and deployed it on Google Cloud behind a Caddy reverse proxy.",
      colorTheme: "green",
      desktopImg: `${base}/images/desktop/services-2.avif`,
      technologies: ['Node.js', 'Express.js', 'Python', 'SQL', 'MongoDB', 'Docker', 'Rust'],
      id: 2
    },
  ];

  // url is the live demo and source is the code. A project can have either or both.
  const projects = [
    {
      image: `${base}/images/what-to-wear.png`,
      source: 'https://github.com/forrest-s/what-to-wear',
      content:
        "A Python terminal app that suggests outfits from a live forecast or weather you enter yourself. It uses four HTTP microservices: I built Unit Conversion, and my teammate Daniel built the other three. Each service sits behind its own client, so the app keeps working when one is down.",
      title: "What To Wear",
      technologies: ['Python', 'Microservices'],
      id: 8
    },
    {
      image: `${base}/images/rust-chat.png`,
      source: 'https://github.com/forrest-s/chat',
      content:
        "A multi-user chat server written in Rust, with terminal and browser clients, deployed on Google Cloud. It has chat rooms, private messages, accounts created by invite code, and TLS encryption.",
      title: "Rust Chat Server",
      technologies: ['Rust', 'Tokio', 'Leptos', 'Google Cloud'],
      id: 9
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
      id: 2
    },
    {
      image: `${base}/images/books-weve-read.png`,
      url: 'https://books-weve-read.onrender.com/',
      source: 'https://github.com/yulerik/books-weve-read',
      content:
        "This web application serves as a book database, allowing users to add books along with their respective authors and genres. Users can either add a new book or explore existing books, genres, and authors. The front-end of the application is built using the React library, with react-router facilitating the routing of different views. The back-end is powered by the Express/Node.js framework, with MongoDB as the database for book storage. The Mongoose library is used for schema creation and object-document mapping. The application is hosted on Render.",
      title: "Books We've Read Database",
      technologies: ['React', 'Express.js', 'Node.js', 'MongoDB', 'Render'],
      id: 3
    },
    {
      image: `${base}/images/exercise-tracker.png`,
      url: 'https://exercise-tracker-vbmc.onrender.com/',
      source: 'https://github.com/yulerik/exercise-tracker',
      content:
        "The Exercise Tracker application incorporates authentication and login features to enable users to securely track their workouts and participate in the forum. The front-end of the application is built with React, utilizing react-router for effective routing, while the back-end is powered by Node.js and Express. MongoDB serves as the database, with Mongoose supporting schema creation and object-document mapping. The app ensures security through token-based authentication and encryption. Additionally, the application is hosted on Render.",
      title: "Exercise Tracker/Forum",
      technologies: ['React', 'Express.js', 'Node.js', 'MongoDB', 'Render'],
      id: 4
    },
    {
      image: `${base}/images/pokemon.png`,
      source: 'https://github.com/forrest-s/pokemonFresh',
      content:
        'This pokemon viewing website is created using newer web technologies, deno and fresh. The pokemon site has a pokedex for viewing your favorite pokemon and their stats/moves. This site also gathers the pokemon information from a third party api call.',
      title: "Pokedex",
      technologies: ['Deno', 'Fresh'],
      id: 5
    },
    {
      image: `${base}/images/lotrSvelte.png`,
      url: 'https://lotr-svelte.vercel.app',
      source: 'https://github.com/forrest-s/lotrSvelte',
      content:
        'This is another lord of the rings character viewing website. Instead, I tried different technologies and improved on the design. This lotr character site uses svelte as a compiler and sveltekit as a metaframework deployed on  vercel.',
      title: "Lotr Characters",
      technologies: ['Svelte', 'Sveltekit', 'Vercel'],
      id: 6
    },
    {
      image: `${base}/images/memory-game.png`,
      url: 'https://basicmemorycardgame.surge.sh/',
      source: 'https://github.com/forrest-s/memory',
      content: 'Back to the basics with this memory card game. 1-4 players can play a matching memory card game created with JavaScript, HTML, and CSS. Deployed using surge.sh.',
      title: 'Memory Card Game',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      id: 7
    }
  ];

  const gallery = [
    {
      desktopImagePath: 'https://images.unsplash.com/photo-1673766791276-5f46fd720021?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=885&q=80',
      mobileImagePath: 'https://images.unsplash.com/photo-1673766791276-5f46fd720021?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=885&q=80',
      alt: 'Autumn trees reflected in a still lake',
      id: 1
    },
    {
      desktopImagePath: 'https://images.unsplash.com/photo-1673560199041-21c35ef9dac1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      mobileImagePath: 'https://images.unsplash.com/photo-1673560199041-21c35ef9dac1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      alt: 'Snowy field in front of a winter forest',
      id: 2
    },
    {
      desktopImagePath: 'https://images.unsplash.com/photo-1673412425052-054cac55e735?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHx0b3BpYy1mZWVkfDY1fDZzTVZqVExTa2VRfHxlbnwwfHx8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
      mobileImagePath: 'https://images.unsplash.com/photo-1673412425052-054cac55e735?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHx0b3BpYy1mZWVkfDY1fDZzTVZqVExTa2VRfHxlbnwwfHx8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
      alt: 'Snow-capped mountains beyond an evergreen forest under dark clouds',
      id: 3
    },
    {
      desktopImagePath: 'https://images.unsplash.com/photo-1672738575910-821e3289f334?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
      mobileImagePath: 'https://images.unsplash.com/photo-1672738575910-821e3289f334?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80g',
      alt: 'Golden trees lit by the sun on a dark hillside',
      id: 4
    },
  ];

  return {
    photos,
    about,
    knowledges,
    projects,
    gallery,
    hero
  };
}
