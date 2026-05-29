export const defaultQuizzes = [
  {
    id: 'web-dev-react',
    title: 'Web Dev & React Masters',
    description: 'Test your knowledge on React Hooks, DOM rendering, components, and state lifecycles!',
    category: 'Technology',
    difficulty: 'Intermediate',
    icon: 'Terminal',
    timePerQuestion: 15,
    questions: [
      {
        question: 'Which Hook is best suited for executing side effects in React function components?',
        options: ['useSideEffect', 'useState', 'useEffect', 'useMemo'],
        answerIndex: 2,
        explanation: 'useEffect is the standard Hook for performing side effects (data fetching, subscriptions, DOM updates) in React.'
      },
      {
        question: 'What is the purpose of React Virtual DOM?',
        options: [
          'To directly manipulate the browser\'s CSS styles',
          'To bypass the browser and compile directly to assembly',
          'To keep a lightweight representation of the UI in memory and sync it via reconciliation',
          'To store persistent user data in local storage'
        ],
        answerIndex: 2,
        explanation: 'The Virtual DOM keeps a virtual representation of the UI in memory, syncing it with the real DOM through a process called reconciliation, which makes DOM rendering highly efficient.'
      },
      {
        question: 'In React, what is "lifting state up"?',
        options: [
          'Moving state to a parent component so multiple child components can share it',
          'Increasing the memory allocated to the state variable',
          'Importing state variables from external NPM packages',
          'Converting local component state into global context state automatically'
        ],
        answerIndex: 0,
        explanation: 'Lifting state up involves moving shared state to the closest common ancestor of the components that need it.'
      },
      {
        question: 'Which Hook is used to subscribe to React Context?',
        options: ['useContext', 'useProvider', 'useSubscription', 'useReducer'],
        answerIndex: 0,
        explanation: 'useContext accepts a context object and returns the current context value for that context, allowing functional components to consume global contexts.'
      },
      {
        question: 'Why is it recommended to pass a function to a state setter, e.g. setCount(c => c + 1)?',
        options: [
          'To ensure we update based on the most current state value synchronously',
          'To compile the state update to a background worker thread',
          'To bypass the virtual DOM comparison layer',
          'To automatically log state transitions to the console'
        ],
        answerIndex: 0,
        explanation: 'Passing a function (functional update) ensures React resolves the state calculation using the latest pending state rather than a stale closure value.'
      },
      {
        question: 'What is the role of StrictMode in React?',
        options: [
          'To compile the app to WebAssembly',
          'To run double-renders in development to detect unintended side effects',
          'To block all console warnings and errors',
          'To force CSS files to use strict sizing rules'
        ],
        answerIndex: 1,
        explanation: 'StrictMode activates additional checks and warnings in development mode, including double-invoking lifecycle methods and effect cleanups to locate leaks.'
      },
      {
        question: 'Which Hook should you use to memoize a computed value between renders?',
        options: ['useCallback', 'useMemo', 'useRef', 'useEffect'],
        answerIndex: 1,
        explanation: 'useMemo caches the result of an expensive calculation. It only recalculates the value when one of its dependencies changes.'
      },
      {
        question: 'Which Hook returns a mutable ref object whose .current property persists across renders?',
        options: ['useState', 'useRef', 'useMemo', 'useCallback'],
        answerIndex: 1,
        explanation: 'useRef creates an object that persists for the lifetime of the component. Mutating .current does not trigger a re-render.'
      },
      {
        question: 'What happens when a component\'s state or props change?',
        options: [
          'The browser completely reloads the HTML file from the server',
          'React schedules a re-render of that component and its descendants',
          'The React virtual DOM is deleted and rebuilt from scratch',
          'The compiler automatically re-optimizes the bundle size'
        ],
        answerIndex: 1,
        explanation: 'React reacts to changes in state or props by scheduling a re-render of that component, comparing the virtual DOM tree, and patching the changed elements in the real DOM.'
      },
      {
        question: 'In custom React hooks, what naming convention must be followed?',
        options: [
          'The name must start with the prefix "use"',
          'The name must be written in ALL_CAPS',
          'The hook must be exported as default',
          'The name must end with "Hook"'
        ],
        answerIndex: 0,
        explanation: 'Custom Hooks must follow the Rules of Hooks, and their names must start with "use" so that static analysis tools can detect rules violations.'
      }
    ]
  },
  {
    id: 'modern-javascript',
    title: 'JavaScript & Modern ES6+',
    description: 'Test your expertise in Lexical closures, Promises, asynchronous generators, and scoping rules!',
    category: 'Technology',
    difficulty: 'Advanced',
    icon: 'Braces',
    timePerQuestion: 18,
    questions: [
      {
        question: 'What is the difference between let and var declaration scoping?',
        options: [
          'let is block-scoped, while var is function-scoped',
          'let is function-scoped, while var is block-scoped',
          'let variables cannot be reassigned, while var can',
          'var variables are stored in the database, let are in RAM'
        ],
        answerIndex: 0,
        explanation: 'Variables declared with let are scoped to the nearest block {}, whereas var variables are hoisted and scoped to the nearest enclosing function.'
      },
      {
        question: 'What is a "closure" in JavaScript?',
        options: [
          'The method used to close a browser tab programmatically',
          'A function combined with references to its surrounding state (lexical environment)',
          'An error that occurs when an import path is incorrect',
          'A method of encrypting JavaScript files before deployment'
        ],
        answerIndex: 1,
        explanation: 'A closure gives a function access to its outer scope variables even after the outer function has finished executing.'
      },
      {
        question: 'What are the three possible states of a JavaScript Promise?',
        options: [
          'pending, fulfilled, rejected',
          'waiting, processing, done',
          'starting, running, halted',
          'active, inactive, standby'
        ],
        answerIndex: 0,
        explanation: 'A Promise is always in one of three states: pending (initial state), fulfilled (operation completed successfully), or rejected (operation failed).'
      },
      {
        question: 'What is "event bubbling" in the DOM event flow?',
        options: [
          'Events start at the parent and bubble down to the clicked element',
          'Events start at the target element and bubble up through its ancestors',
          'Events trigger duplicate instances across multiple tabs',
          'An optimization technique to group similar events together'
        ],
        answerIndex: 1,
        explanation: 'Event bubbling flows from the target element that received the event up to the outer parent/document nodes.'
      },
      {
        question: 'What is the output of typeof null in JavaScript?',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        answerIndex: 2,
        explanation: 'This is a historical bug in JavaScript. typeof null evaluates to "object" because values in early implementations were represented as type tags, and object type tag was 0.'
      },
      {
        question: 'Which keyword is used to yield values inside a generator function?',
        options: ['return', 'yield', 'emit', 'await'],
        answerIndex: 1,
        explanation: 'The yield keyword is used to pause and resume a generator function, returning a value to the caller during each iteration.'
      },
      {
        question: 'What is the key difference between strict equality === and loose equality ==?',
        options: [
          '=== compares values without type coercion, while == performs type coercion first',
          '=== is faster because it only works for numbers',
          '== is strict, === is loose',
          '=== compares memory references, while == compares values'
        ],
        answerIndex: 0,
        explanation: 'Strict equality (===) checks that both value and type match, whereas loose equality (==) coerces both operands to a common type before comparison.'
      },
      {
        question: 'Which array method should you use to accumulate all array elements into a single value?',
        options: ['map', 'filter', 'reduce', 'forEach'],
        answerIndex: 2,
        explanation: 'reduce executes a reducer callback function on each element of the array, resulting in a single accumulated output value.'
      },
      {
        question: 'What type of value does the JavaScript primitive Symbol represent?',
        options: [
          'A graphic character or icon',
          'A unique and immutable identifier key',
          'A pointer address in memory',
          'A special string format for equations'
        ],
        answerIndex: 1,
        explanation: 'Symbol is a unique and immutable primitive data type introduced in ES6, primarily used to create unique property keys on objects.'
      },
      {
        question: 'What does the this keyword refer to inside a regular method of an object?',
        options: [
          'The global window object',
          'The object that owns or is executing the method',
          'The parent class constructor',
          'The function itself'
        ],
        answerIndex: 1,
        explanation: 'In a regular method call, this resolves dynamically to the object context upon which the method was called.'
      }
    ]
  },
  {
    id: 'html-css-design',
    title: 'HTML5 & CSS3 Artistry',
    description: 'Demonstrate your skills in CSS layouts, responsive design, margins, and HTML5 syntax!',
    category: 'Design',
    difficulty: 'Intermediate',
    icon: 'Palette',
    timePerQuestion: 15,
    questions: [
      {
        question: 'Which HTML5 semantic element is best suited for content that is tangentially related to the main article?',
        options: ['<aside>', '<section>', '<div>', '<article>'],
        answerIndex: 0,
        explanation: '<aside> represents a section of a page that consists of content that is tangentially related to the content around it (e.g. sidebars or callouts).'
      },
      {
        question: 'What is a key layout difference between CSS Grid and Flexbox?',
        options: [
          'Grid is for 2D layouts (rows + columns), Flexbox is primarily for 1D layouts',
          'Grid is only for mobile, Flexbox is only for desktop',
          'Flexbox is faster to compile than CSS Grid',
          'Grid does not support gap properties, but Flexbox does'
        ],
        answerIndex: 0,
        explanation: 'CSS Grid is designed for two-dimensional layout controls (manipulating rows AND columns), while Flexbox is built for one-dimensional layouts (a single row OR column).'
      },
      {
        question: 'Which CSS selector has the highest cascade specificity?',
        options: [
          'An inline style attribute',
          'An ID selector (#header)',
          'A class selector (.header)',
          'A type/tag selector (div)'
        ],
        answerIndex: 0,
        explanation: 'Inline styles in the HTML document override style declarations in an external stylesheet because they have the highest specificity (specificity weight: 1,0,0,0).'
      },
      {
        question: 'What is "margin collapsing" in CSS?',
        options: [
          'When margins overflow the boundaries of their parent container',
          'When the top and bottom margins of adjacent block boxes are combined into a single margin',
          'When absolute positioning disables margin spacing completely',
          'When margins are scaled down dynamically on smaller screen sizes'
        ],
        answerIndex: 1,
        explanation: 'Margin collapsing occurs when the vertical margins of two adjacent block-level boxes combine into a single margin, taking the size of the largest individual margin.'
      },
      {
        question: 'What is the difference between display: none and visibility: hidden?',
        options: [
          'display: none removes the element from layout; visibility: hidden hides it but retains its layout space',
          'display: none is temporary, while visibility: hidden is permanent',
          'visibility: hidden is for mobile devices only',
          'display: none is faster to render than visibility: hidden'
        ],
        answerIndex: 0,
        explanation: 'display: none removes the element from the layout flow (as if it does not exist), whereas visibility: hidden makes the element invisible but retains its original layout box space.'
      },
      {
        question: 'When an element has position: absolute, it is positioned relative to:',
        options: [
          'The viewport boundary',
          'Its nearest positioned (non-static) ancestor',
          'Its immediate parent element',
          'The center of the body tag'
        ],
        answerIndex: 1,
        explanation: 'An absolutely positioned element is positioned relative to its nearest ancestor that has a position property other than static (e.g. relative, absolute, fixed).'
      },
      {
        question: 'Which CSS flexbox property distributes spacing between items along the main axis?',
        options: ['align-items', 'justify-content', 'flex-direction', 'align-content'],
        answerIndex: 1,
        explanation: 'justify-content defines the alignment of items along the main axis of a flex container (e.g. space-between, center, flex-start).'
      },
      {
        question: 'Which HTML5 tag is used to embed video content natively?',
        options: ['<media>', '<embed>', '<video>', '<object>'],
        answerIndex: 2,
        explanation: 'The HTML5 <video> tag is the standard way to embed self-hosted video players without requiring external plug-ins.'
      },
      {
        question: 'In CSS, what does the \'a\' stand for in rgba()?',
        options: ['Accuracy', 'Alpha (transparency level)', 'Access', 'Adjustment'],
        answerIndex: 1,
        explanation: 'The \'a\' stands for Alpha, which defines the opacity of a color on a scale from 0.0 (completely transparent) to 1.0 (fully opaque).'
      },
      {
        question: 'What character encoding meta tag should be placed at the top of an HTML document?',
        options: [
          '<meta charset="UTF-8" />',
          '<meta encoding="ASCII" />',
          '<meta format="HTML5" />',
          '<meta text="Unicode" />'
        ],
        answerIndex: 0,
        explanation: 'Using <meta charset="UTF-8" /> ensures that the browser uses the UTF-8 unicode standard to decode character sets, avoiding strange character renderings.'
      }
    ]
  },
  {
    id: 'space-cosmos',
    title: 'Cosmos & Space Frontiers',
    description: 'Embark on a journey through the stars, planets, gravity wells, and quantum astronomy!',
    category: 'Science',
    difficulty: 'Advanced',
    icon: 'Orbit',
    timePerQuestion: 20,
    questions: [
      {
        question: 'What is the approximate age of the universe?',
        options: ['4.5 Billion Years', '13.8 Billion Years', '9.2 Billion Years', '20 Trillion Years'],
        answerIndex: 1,
        explanation: 'Based on cosmic microwave background radiation data from Planck and other satellites, the universe is estimated to be approximately 13.8 billion years old.'
      },
      {
        question: 'Which planet in our solar system has the most moons?',
        options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
        answerIndex: 1,
        explanation: 'As of current astronomical surveys, Saturn holds the record with over 140 confirmed moons, surpassing Jupiter.'
      },
      {
        question: 'What boundary around a black hole is the point of no return, where gravity prevents even light from escaping?',
        options: ['Singularity Core', 'Event Horizon', 'Accretion Disk', 'Schwarzschild Radius'],
        answerIndex: 1,
        explanation: 'The Event Horizon is the theoretical boundary around a black hole beyond which no matter or radiation can escape.'
      },
      {
        question: 'Which space telescope, launched in Dec 2021, is designed to see deep into the infrared spectrum?',
        options: ['Hubble Space Telescope', 'James Webb Space Telescope (JWST)', 'Kepler Space Observatory', 'Chandra X-ray Observatory'],
        answerIndex: 1,
        explanation: 'The James Webb Space Telescope (JWST) is a state-of-the-art infrared observatory launched in late 2021 to view the earliest stars and galaxies.'
      },
      {
        question: 'What is the closest star system to our Solar System?',
        options: ['Sirius', 'Alpha Centauri', 'Vega', 'Betelgeuse'],
        answerIndex: 1,
        explanation: 'Alpha Centauri is a triple star system located approximately 4.37 light-years from Earth, making it the closest star system to us.'
      },
      {
        question: 'What is "dark matter" in astronomy?',
        options: [
          'Black holes that have collapsed completely',
          'A hypothetical form of matter that does not interact with light but exerts gravitational pull',
          'Dust clouds that block light in the Milky Way',
          'Planets that do not reflect solar light'
        ],
        answerIndex: 1,
        explanation: 'Dark matter accounts for about 85% of the matter in the universe. It is invisible to electromagnetic sensors but can be detected through its gravitational effects on visible matter.'
      },
      {
        question: 'What is the hottest planet in our solar system?',
        options: ['Mercury', 'Venus', 'Mars', 'Jupiter'],
        answerIndex: 1,
        explanation: 'Venus is the hottest planet in our solar system, with surface temperatures reaching 462°C (864°F) due to a runaway greenhouse effect driven by a thick carbon dioxide atmosphere.'
      },
      {
        question: 'Which planet in our solar system rotates nearly on its side, with an axial tilt of 98 degrees?',
        options: ['Uranus', 'Neptune', 'Saturn', 'Mars'],
        answerIndex: 0,
        explanation: 'Uranus is unique for its extreme axial tilt of 98 degrees, making it rotate virtually on its side, likely caused by a massive impact in its early history.'
      },
      {
        question: 'What is the name of Saturn\'s largest moon, which has a dense atmosphere and liquid methane lakes?',
        options: ['Titan', 'Europa', 'Ganymede', 'Callisto'],
        answerIndex: 0,
        explanation: 'Titan is Saturn\'s largest moon. It is the only moon in our solar system known to have a dense atmosphere and stable bodies of liquid surface methane.'
      },
      {
        question: 'Kepler\'s First Law states that planets move in orbits that have what geometric shape?',
        options: ['Perfect Circle', 'Ellipse', 'Parabola', 'Spiral'],
        answerIndex: 1,
        explanation: 'Kepler\'s First Law of Planetary Motion states that all planets move in elliptical orbits with the Sun located at one of the two foci.'
      }
    ]
  },
  {
    id: 'general-science',
    title: 'General Science & Biology',
    description: 'Test your understanding of cellular structures, elements, physics constants, and biochemistry!',
    category: 'Science',
    difficulty: 'Intermediate',
    icon: 'Dna',
    timePerQuestion: 15,
    questions: [
      {
        question: 'What is known as the "powerhouse of the cell"?',
        options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'],
        answerIndex: 2,
        explanation: 'Mitochondria generate most of the chemical energy needed to power the cell\'s biochemical reactions, stored in adenosine triphosphate (ATP).'
      },
      {
        question: 'What is the shape of a DNA molecule?',
        options: ['Single Strand', 'Double Helix', 'Triple Helix', 'Circular Loop'],
        answerIndex: 1,
        explanation: 'DNA (Deoxyribonucleic acid) is shaped like a double helix, resembling a twisted ladder, which was discovered by Watson, Crick, and Franklin.'
      },
      {
        question: 'Which chemical element has the symbol \'Fe\'?',
        options: ['Fluorine', 'Iron', 'Fermium', 'Lead'],
        answerIndex: 1,
        explanation: '\'Fe\' stands for Ferrum, the Latin word for Iron. It is a critical component in hemoglobin, which transports oxygen in blood.'
      },
      {
        question: 'Through which medium does sound travel the fastest?',
        options: ['Vacuum', 'Air', 'Water', 'Solids'],
        answerIndex: 3,
        explanation: 'Sound is a mechanical wave that requires a physical medium. It travels fastest in solids because the particles are packed tightly together, allowing the wave to propagate quickly.'
      },
      {
        question: 'Which gas do plants absorb from the atmosphere for photosynthesis?',
        options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
        answerIndex: 2,
        explanation: 'Plants consume Carbon Dioxide (CO2) along with water and sunlight to synthesize sugars and release oxygen as a byproduct.'
      },
      {
        question: 'How many chromosomes are found in a normal human somatic cell?',
        options: ['23', '46', '48', '50'],
        answerIndex: 1,
        explanation: 'Normal human somatic cells contain 46 chromosomes (23 pairs), which carry the genetic code. Sex cells (gametes) contain only 23.'
      },
      {
        question: 'What is the speed of light in a vacuum?',
        options: ['~150,000 km/s', '~300,000 km/s', '~500,000 km/s', '~1,000,000 km/s'],
        answerIndex: 1,
        explanation: 'The speed of light in a vacuum is a universal physical constant, approximately 299,792 kilometers per second (or 186,282 miles per second).'
      },
      {
        question: 'Which metal is liquid at room temperature?',
        options: ['Mercury', 'Gallium', 'Lead', 'Sodium'],
        answerIndex: 0,
        explanation: 'Mercury has a very low melting point (-38.83°C) and exists as a shiny liquid at room temperature. It was historically used in thermometers.'
      },
      {
        question: 'What is the pH value of pure water at room temperature?',
        options: ['5.0', '7.0', '9.0', '14.0'],
        answerIndex: 1,
        explanation: 'Pure water is neutral on the pH scale, having a value of 7.0, meaning it is neither acidic (pH < 7) nor basic (pH > 7).'
      },
      {
        question: 'What is the most abundant gas in Earth\'s atmosphere?',
        options: ['Oxygen', 'Carbon Dioxide', 'Argon', 'Nitrogen'],
        answerIndex: 3,
        explanation: 'Nitrogen (N2) is the most abundant gas, composing roughly 78% of Earth\'s atmosphere. Oxygen makes up about 21%, followed by argon and traces of other gases.'
      }
    ]
  },
  {
    id: 'world-geography',
    title: 'World Geography & Earth Trivia',
    description: 'Explore the tallest waterfalls, deepest ocean trenches, capitals, and unique zones!',
    category: 'Geography',
    difficulty: 'Easy',
    icon: 'MapPin',
    timePerQuestion: 15,
    questions: [
      {
        question: 'What is the capital city of Australia?',
        options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
        answerIndex: 2,
        explanation: 'Canberra was chosen as the capital in 1908 as a compromise between rival cities Sydney and Melbourne.'
      },
      {
        question: 'What is the longest river in the world?',
        options: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'],
        answerIndex: 1,
        explanation: 'The Nile is historically recognized as the longest river in the world, spanning about 6,650 kilometers (4,132 miles) through northeast Africa.'
      },
      {
        question: 'What is the largest desert on Earth?',
        options: ['Sahara Desert', 'Gobi Desert', 'Antarctic Desert', 'Arabian Desert'],
        answerIndex: 2,
        explanation: 'A desert is classified by low precipitation. The Antarctic Desert is the largest overall, covering 14.2 million square kilometers of freezing terrain.'
      },
      {
        question: 'What is the deepest known point in the Earth\'s oceans?',
        options: ['Puerto Rico Trench', 'Java Trench', 'Mariana Trench (Challenger Deep)', 'Sunda Trench'],
        answerIndex: 2,
        explanation: 'Challenger Deep, located in the Mariana Trench in the western Pacific Ocean, is the deepest known point, reaching roughly 10,994 meters (36,070 feet) deep.'
      },
      {
        question: 'Which country has the most islands in the world?',
        options: ['Indonesia', 'Philippines', 'Sweden', 'Canada'],
        answerIndex: 2,
        explanation: 'Sweden is estimated to contain over 267,500 islands, though only a small fraction are inhabited. This is more than any other nation.'
      },
      {
        question: 'Which country spans the most time zones?',
        options: ['Russia', 'United States', 'China', 'France'],
        answerIndex: 3,
        explanation: 'France, including its overseas territories, covers 12 distinct time zones. Russia and the United States follow with 11 each.'
      },
      {
        question: 'What is the tallest waterfall in the world?',
        options: ['Niagara Falls', 'Angel Falls', 'Victoria Falls', 'Yosemite Falls'],
        answerIndex: 1,
        explanation: 'Angel Falls in Venezuela is the world\'s tallest uninterrupted waterfall, with a height of 979 meters (3,212 feet) and a plunge of 807 meters.'
      },
      {
        question: 'Which is the smallest independent country in the world?',
        options: ['Monaco', 'San Marino', 'Liechtenstein', 'Vatican City'],
        answerIndex: 3,
        explanation: 'Vatican City is the smallest country in both area (0.49 sq km) and population (around 800 citizens), completely enclaved within Rome, Italy.'
      },
      {
        question: 'Which body of water separates Europe from Africa?',
        options: ['Red Sea', 'Mediterranean Sea', 'Black Sea', 'Baltic Sea'],
        answerIndex: 1,
        explanation: 'The Mediterranean Sea connects to the Atlantic Ocean and separates Southern Europe from Northern Africa.'
      },
      {
        question: 'Which European volcano erupted in 79 AD, burying the city of Pompeii?',
        options: ['Mount Etna', 'Mount Vesuvius', 'Stromboli', 'Santorini'],
        answerIndex: 1,
        explanation: 'Mount Vesuvius, located on the Gulf of Naples, erupted in 79 AD, burying the Roman cities of Pompeii and Herculaneum under tons of volcanic ash.'
      }
    ]
  },
  {
    id: 'ancient-history',
    title: 'Ancient History & Civilizations',
    description: 'Delve into the history of Babylonian codes, Alexander the Great, empires, and printing presses!',
    category: 'History',
    difficulty: 'Advanced',
    icon: 'Hourglass',
    timePerQuestion: 20,
    questions: [
      {
        question: 'What ancient Babylonian code is famous for the phrase "an eye for an eye"?',
        options: ['Code of Hammurabi', 'Edicts of Ashoka', 'Twelve Tables', 'Justinian Code'],
        answerIndex: 0,
        explanation: 'The Code of Hammurabi is one of the earliest and best-preserved written legal codes from ancient Mesopotamia, created around 1754 BC.'
      },
      {
        question: 'Which Egyptian Pharaoh ordered the construction of the Great Pyramid of Giza?',
        options: ['Tutankhamun', 'Ramesses II', 'Khufu', 'Akhenaten'],
        answerIndex: 2,
        explanation: 'The Great Pyramid of Giza, one of the Seven Wonders of the Ancient World, was built as a monumental tomb for the Pharaoh Khufu (Cheops) around 2560 BC.'
      },
      {
        question: 'Which Roman general crossed the Rubicon River in 49 BC, triggering a civil war?',
        options: ['Mark Antony', 'Julius Caesar', 'Pompey the Great', 'Augustus'],
        answerIndex: 1,
        explanation: 'Julius Caesar\'s crossing of the Rubicon was a direct violation of Roman law, prompting a civil war that ultimately led to the fall of the Roman Republic.'
      },
      {
        question: 'Who was the tutor of Alexander the Great in ancient Greece?',
        options: ['Socrates', 'Plato', 'Aristotle', 'Pythagoras'],
        answerIndex: 2,
        explanation: 'Aristotle was hired by Philip II of Macedon to tutor his young son Alexander, teaching him philosophy, science, and literature.'
      },
      {
        question: 'Who was the first emperor of a unified China, known for his terracotta army?',
        options: ['Emperor Wu', 'Qin Shi Huang', 'Emperor Taizong', 'Kublai Khan'],
        answerIndex: 1,
        explanation: 'Qin Shi Huang unified China in 221 BC, initiating the construction of the Great Wall and ordering the creation of the massive Terracotta Army to guard his tomb.'
      },
      {
        question: 'In which year was the Magna Carta signed by King John of England?',
        options: ['1066', '1215', '1492', '1588'],
        answerIndex: 1,
        explanation: 'The Magna Carta (Great Charter) was signed at Runnymede in 1215, establishing the principle that everyone, including the king, is subject to the law.'
      },
      {
        question: 'In which century did the devastating bubonic plague (Black Death) sweep Europe?',
        options: ['12th Century', '13th Century', '14th Century', '15th Century'],
        answerIndex: 2,
        explanation: 'The Black Death peaked in Europe between 1347 and 1351 (the 14th century), killing an estimated 30% to 60% of the European population.'
      },
      {
        question: 'Which pre-Columbian empire ruled Peru and the Andean region before Spanish conquest?',
        options: ['Aztec Empire', 'Maya Empire', 'Inca Empire', 'Olmec Empire'],
        answerIndex: 2,
        explanation: 'The Inca Empire was the largest empire in pre-Columbian America, centered in Cusco, Peru, until it was conquered by Francisco Pizarro in the 1530s.'
      },
      {
        question: 'Which city-state was the main militaristic rival of Athens in the Peloponnesian War?',
        options: ['Thebes', 'Corinth', 'Sparta', 'Troy'],
        answerIndex: 2,
        explanation: 'Sparta led the Peloponnesian League to victory against the Athenian Empire in the Peloponnesian War (431–404 BC), establishing Spartan hegemony.'
      },
      {
        question: 'Who is credited with the invention of the movable-type printing press in Europe?',
        options: ['Leonardo da Vinci', 'Johannes Gutenberg', 'Galileo Galilei', 'Isaac Newton'],
        answerIndex: 1,
        explanation: 'Johannes Gutenberg invented the movable-type printing press around 1440 in Germany, sparking the Printing Revolution and accelerating the spread of knowledge.'
      }
    ]
  },
  {
    id: 'gaming-history',
    title: 'Gaming & Pop Culture',
    description: 'Show off your trivia skills regarding legendary video games, controllers, and iconic console eras!',
    category: 'Entertainment',
    difficulty: 'Easy',
    icon: 'Gamepad2',
    timePerQuestion: 15,
    questions: [
      {
        question: 'Which video game holds the title of the best-selling video game of all time?',
        options: ['Grand Theft Auto V', 'Tetris', 'Minecraft', 'Wii Sports'],
        answerIndex: 2,
        explanation: 'Minecraft has sold over 300 million copies across all platforms, making it the best-selling video game of all time.'
      },
      {
        question: 'In the original arcade classic PAC-MAN, what is the name of the red ghost?',
        options: ['Blinky', 'Pinky', 'Inky', 'Clyde'],
        answerIndex: 0,
        explanation: 'The red ghost is named Blinky (often called Shadow). Pinky is pink, Inky is cyan, and Clyde is orange.'
      },
      {
        question: 'Which science-fiction video game franchise features the protagonist "Master Chief"?',
        options: ['Mass Effect', 'Halo', 'Gears of War', 'Doom'],
        answerIndex: 1,
        explanation: 'Master Chief John-117 is a Spartan supersoldier and the primary protagonist of the Halo franchise created by Bungie.'
      },
      {
        question: 'What was the first commercially successful home video game console?',
        options: ['Atari 2600', 'Magnavox Odyssey', 'ColecoVision', 'Nintendo Entertainment System'],
        answerIndex: 1,
        explanation: 'Released in 1972, the Magnavox Odyssey was the first commercial home console, preceding Atari\'s Pong consoles.'
      },
      {
        question: 'Who designed the iconic characters Mario and Donkey Kong for Nintendo?',
        options: ['Hideo Kojima', 'Shigeru Miyamoto', 'Satoshi Tajiri', 'Yu Suzuki'],
        answerIndex: 1,
        explanation: 'Shigeru Miyamoto is the legendary game designer who created Mario, Donkey Kong, Link, and Zelda for Nintendo.'
      },
      {
        question: 'What is the name of the main hero protagonist whom you control in The Legend of Zelda?',
        options: ['Zelda', 'Link', 'Ganon', 'Epona'],
        answerIndex: 1,
        explanation: 'You control Link, the green-clad hero who rescues Princess Zelda and defends the kingdom of Hyrule.'
      },
      {
        question: 'In what year was the Nintendo Entertainment System (NES) released in North America?',
        options: ['1980', '1983', '1985', '1989'],
        answerIndex: 2,
        explanation: 'Following the 1983 video game crash, Nintendo released the NES in North America in late 1985, revitalizing the gaming industry.'
      },
      {
        question: 'Which RPG series features the monster slayer Geralt of Rivia?',
        options: ['The Elder Scrolls', 'Dragon Age', 'The Witcher', 'Final Fantasy'],
        answerIndex: 2,
        explanation: 'Geralt of Rivia is a genetically mutated monster hunter, the protagonist of CD Projekt Red\'s The Witcher trilogy based on Andrzej Sapkowski\'s books.'
      },
      {
        question: 'What is the name of the passive-aggressive AI computer system in Portal?',
        options: ['HAL 9000', 'SHODAN', 'GLaDOS', 'Cortana'],
        answerIndex: 2,
        explanation: 'GLaDOS (Genetic Lifeform and Disk Operating System) is the primary antagonist and robotic guide in Valve\'s Portal.'
      },
      {
        question: 'Which handheld console is the best-selling of all time?',
        options: ['Game Boy', 'Nintendo DS', 'PlayStation Portable', 'Nintendo Switch'],
        answerIndex: 1,
        explanation: 'The Nintendo DS has sold over 154 million units globally, making it the best-selling handheld and second best-selling overall console of all time.'
      }
    ]
  },
  {
    id: 'cinema-trivia',
    title: 'Cinema & Movies',
    description: 'Identify classic movie quotes, famous directors, and historical Oscar winners!',
    category: 'Entertainment',
    difficulty: 'Easy',
    icon: 'Film',
    timePerQuestion: 15,
    questions: [
      {
        question: 'Who directed the 2010 mind-bending sci-fi thriller movie "Inception"?',
        options: ['Steven Spielberg', 'Christopher Nolan', 'Quentin Tarantino', 'Denis Villeneuve'],
        answerIndex: 1,
        explanation: 'Christopher Nolan wrote and directed "Inception," which stars Leonardo DiCaprio and deals with dream infiltration.'
      },
      {
        question: 'Which fantasy novel series by J.R.R. Tolkien features the rings of power and Mount Doom?',
        options: ['The Chronicles of Narnia', 'A Song of Ice and Fire', 'The Lord of the Rings', 'The Witcher'],
        answerIndex: 2,
        explanation: 'The Lord of the Rings is the epic high-fantasy masterpiece written by J.R.R. Tolkien, adapted into a film trilogy by Peter Jackson.'
      },
      {
        question: 'What was the first feature-length animated movie ever released?',
        options: ['Pinocchio', 'Snow White and the Seven Dwarfs', 'Fantasia', 'Dumbo'],
        answerIndex: 1,
        explanation: 'Released by Walt Disney in 1937, Snow White and the Seven Dwarfs was the first full-length cell-animated film.'
      },
      {
        question: 'Which actor played the character Jack Dawson in the 1997 blockbuster movie Titanic?',
        options: ['Brad Pitt', 'Johnny Depp', 'Leonardo DiCaprio', 'Matt Damon'],
        answerIndex: 2,
        explanation: 'Leonardo DiCaprio starred alongside Kate Winslet in James Cameron\'s historical epic Titanic, catapulting him to global super-stardom.'
      },
      {
        question: 'Who directed the classic 1993 dinosaur adventure film Jurassic Park?',
        options: ['James Cameron', 'Steven Spielberg', 'George Lucas', 'Ridley Scott'],
        answerIndex: 1,
        explanation: 'Steven Spielberg directed Jurassic Park, which revolutionized CGI and animatronic technology in Hollywood.'
      },
      {
        question: 'Which film holds the record for the highest-grossing movie of all time (unadjusted for inflation)?',
        options: ['Titanic', 'Avengers: Endgame', 'Avatar', 'Star Wars: The Force Awakens'],
        answerIndex: 2,
        explanation: 'James Cameron\'s Avatar (2009) remains the highest-grossing film of all time, with a worldwide gross of over $2.9 billion.'
      },
      {
        question: 'In which iconic 1942 classic film does Humphrey Bogart say "Here\'s looking at you, kid"?',
        options: ['Casablanca', 'Citizen Kane', 'Gone with the Wind', 'The Maltese Falcon'],
        answerIndex: 0,
        explanation: 'Humphrey Bogart delivers this famous line to Ingrid Bergman in Casablanca, a legendary romantic drama set during World War II.'
      },
      {
        question: 'Which actor played Iron Man (Tony Stark) in the Marvel Cinematic Universe starting in 2008?',
        options: ['Chris Evans', 'Robert Downey Jr.', 'Mark Ruffalo', 'Chris Hemsworth'],
        answerIndex: 1,
        explanation: 'Robert Downey Jr. launched the MCU with his portrayal of Tony Stark in Iron Man (2008), repeating the role until Avengers: Endgame.'
      },
      {
        question: 'What was the first film to win the Academy Award for Best Picture (at the first Oscars in 1929)?',
        options: ['Wings', 'Sunrise', 'Metropolis', 'The Jazz Singer'],
        answerIndex: 0,
        explanation: 'Wings, a silent war drama about World War I fighter pilots, won the first-ever Academy Award for Outstanding Picture in 1929.'
      },
      {
        question: 'What is the name of the fictional continent where the events of Game of Thrones mostly take place?',
        options: ['Tamriel', 'Westeros', 'Middle-Earth', 'Azeroth'],
        answerIndex: 1,
        explanation: 'The majority of the plot in Game of Thrones takes place in Westeros, alongside the neighboring continent Essos.'
      }
    ]
  },
  {
    id: 'data-structures',
    title: 'Data Structures & Algorithms',
    description: 'Solve questions on asymptotic complexities, queues, stacks, trees, and paths!',
    category: 'Technology',
    difficulty: 'Advanced',
    icon: 'Binary',
    timePerQuestion: 20,
    questions: [
      {
        question: 'What is the worst-case time complexity of searching in a balanced Binary Search Tree?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answerIndex: 1,
        explanation: 'A balanced BST (like an AVL tree) divides the search space in half during each step, resulting in a logarithmic O(log n) time complexity.'
      },
      {
        question: 'Which data structure operates on a Last-In, First-Out (LIFO) access pattern?',
        options: ['Queue', 'Stack', 'Linked List', 'Heap'],
        answerIndex: 1,
        explanation: 'A Stack stores elements sequentially, where the last item added (push) is the first item removed (pop), demonstrating LIFO behavior.'
      },
      {
        question: 'Which sorting algorithm selects a \'pivot\' element and partitions the array?',
        options: ['Bubble Sort', 'Insertion Sort', 'Quicksort', 'Merge Sort'],
        answerIndex: 2,
        explanation: 'Quicksort is a divide-and-conquer algorithm that selects a pivot, partitions the elements around it, and recursively sorts the sub-arrays.'
      },
      {
        question: 'In graph theory, which search algorithm uses a Queue to explore nodes layer by layer?',
        options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Dijkstra\'s Algorithm', 'Kruskal\'s Algorithm'],
        answerIndex: 1,
        explanation: 'Breadth-First Search (BFS) uses a queue (First-In, First-Out) to visit all neighbors of a node before moving deeper into the graph.'
      },
      {
        question: 'Which data structure associates keys with values using a hashing function?',
        options: ['Array', 'Stack', 'Hash Table', 'Binary Tree'],
        answerIndex: 2,
        explanation: 'A Hash Table (or hash map) computes an index in an array using a hash function, allowing for average O(1) lookup, insertion, and deletion.'
      },
      {
        question: 'In a binary tree, what is the maximum number of children any node can have?',
        options: ['1', '2', '3', 'Unlimited'],
        answerIndex: 1,
        explanation: 'By definition, a binary tree restricts each node to a maximum of two children (typically referred to as left and right children).'
      },
      {
        question: 'What is the primary purpose of Dijkstra\'s algorithm?',
        options: [
          'To find the minimum spanning tree in a graph',
          'To find the shortest path from a source node to all other nodes in a weighted graph',
          'To sort elements in linear time',
          'To detect cycles in a directed graph'
        ],
        answerIndex: 1,
        explanation: 'Dijkstra\'s algorithm calculates the shortest path from a single source node to all other vertices in a weighted graph with non-negative edge weights.'
      },
      {
        question: 'Which of the following is a self-balancing binary search tree?',
        options: ['Heap', 'AVL Tree', 'Trie', 'Queue'],
        answerIndex: 1,
        explanation: 'An AVL tree is a self-balancing binary search tree where the heights of the two child subtrees of any node differ by at most one.'
      },
      {
        question: 'What is the worst-case time complexity of the Bubble Sort algorithm?',
        options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(2^n)'],
        answerIndex: 2,
        explanation: 'Bubble Sort repeatedly compares and swaps adjacent elements. In the worst-case (reverse sorted array), it makes roughly n^2 / 2 comparisons, resulting in O(n^2).'
      },
      {
        question: 'Which design paradigm solves problems by breaking them into overlapping subproblems and caching results?',
        options: ['Divide and Conquer', 'Greedy Method', 'Dynamic Programming', 'Backtracking'],
        answerIndex: 2,
        explanation: 'Dynamic Programming breaks a complex problem into simpler overlapping subproblems, solving each subproblem once and storing the answers (memoization/tabulation) to avoid redundant computation.'
      }
    ]
  }
];
