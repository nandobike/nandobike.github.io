// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Journal articles, book chapters, patents and software, newest first. Also on Google Scholar and ORCID.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Interactive tools and data from my research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Short CV. The full list of publications is on the publications page. References available on request.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Materials for courses.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-collaborators",
          title: "collaborators",
          description: "People I have learned from and worked with. The shared papers are on the publications page.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/collaborators/";
          },
        },{id: "nav-bookshelf",
          title: "bookshelf",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/books/";
          },
        },{id: "nav-code",
          title: "code",
          description: "Open-source code from my research. Most of my work lives in private repositories; the interactive tools are on the projects page.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "books-nube-de-noviembre",
          title: 'Nube de Noviembre',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/nube-de-noviembre/";
            },},{id: "books-the-afghan",
          title: 'The Afghan',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-afghan/";
            },},{id: "books-heroes-of-the-valley",
          title: 'Heroes of the Valley',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/heroes-of-the-valley/";
            },},{id: "books-beatrice-and-virgil",
          title: 'Beatrice and Virgil',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/beatrice-and-virgil/";
            },},{id: "books-on-the-origin-of-species-large-print-edition",
          title: 'On the Origin of Species (Large Print Edition)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/on-the-origin-of-species-large-print-edition/";
            },},{id: "books-for-the-love-of-physics-from-the-end-of-the-rainbow-to-the-edge-of-time-a-journey-through-the-wonders-of-physics",
          title: 'For the Love of Physics: From the End of the Rainbow to the...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/for-the-love-of-physics/";
            },},{id: "books-the-golden-section-nature-s-greatest-secret",
          title: 'The Golden Section: Nature’s Greatest Secret',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-golden-section/";
            },},{id: "books-the-neverending-story",
          title: 'The Neverending Story',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-neverending-story/";
            },},{id: "books-the-ring-of-solomon-bartimaeus-0-5",
          title: 'The Ring of Solomon (Bartimaeus, #0.5)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-ring-of-solomon-bartimaeus-05/";
            },},{id: "books-what-is-chemistry-a-very-short-introduction",
          title: 'What is Chemistry?: A Very Short Introduction',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/what-is-chemistry/";
            },},{id: "books-einstein-his-life-and-universe",
          title: 'Einstein: His Life and Universe',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/einstein-his-life-and-universe/";
            },},{id: "books-les-aventures-d-39-alice-au-pays-des-merveilles",
          title: 'Les Aventures d&amp;#39;Alice au pays des merveilles',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/les-aventures-dalice-au-pays-des-merveilles/";
            },},{id: "books-the-double-helix",
          title: 'The Double Helix',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-double-helix/";
            },},{id: "books-the-jungle-book-mowgli-39-s-story",
          title: 'The Jungle Book: Mowgli&amp;#39;s Story',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-jungle-book/";
            },},{id: "books-the-time-keeper",
          title: 'The Time Keeper',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-time-keeper/";
            },},{id: "books-the-wild-things",
          title: 'The Wild Things',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-wild-things/";
            },},{id: "books-the-wonderful-wizard-of-oz-oz-1",
          title: 'The Wonderful Wizard of Oz (Oz, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-wonderful-wizard-of-oz-oz-1/";
            },},{id: "books-what-the-dog-saw-and-other-adventures",
          title: 'What the Dog Saw and Other Adventures',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/what-the-dog-saw-and-other-adventures/";
            },},{id: "books-where-the-wild-things-are",
          title: 'Where the Wild Things Are',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/where-the-wild-things-are/";
            },},{id: "books-wuthering-heights",
          title: 'Wuthering Heights',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/wuthering-heights/";
            },},{id: "books-angels-amp-demons-robert-langdon-1",
          title: 'Angels &amp;amp; Demons (Robert Langdon, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/angels-demons-robert-langdon-1/";
            },},{id: "books-the-da-vinci-code-robert-langdon-2",
          title: 'The Da Vinci Code (Robert Langdon, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-da-vinci-code-robert-langdon-2/";
            },},{id: "books-the-devil-39-s-alternative",
          title: 'The Devil&amp;#39;s Alternative',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-devils-alternative/";
            },},{id: "books-the-hunt-for-red-october-jack-ryan-3",
          title: 'The Hunt for Red October (Jack Ryan, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-hunt-for-red-october-jack-ryan-3/";
            },},{id: "books-the-negotiator",
          title: 'The Negotiator',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-negotiator/";
            },},{id: "books-the-testament",
          title: 'The Testament',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-testament/";
            },},{id: "books-treasure-island",
          title: 'Treasure Island',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/treasure-island/";
            },},{id: "books-a-painted-house",
          title: 'A Painted House',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-painted-house/";
            },},{id: "books-by-way-of-deception-the-making-of-a-mossad-officer",
          title: 'By Way of Deception: The Making of a Mossad Officer',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/by-way-of-deception/";
            },},{id: "books-clear-and-present-danger-jack-ryan-5-jack-ryan-universe-6",
          title: 'Clear and Present Danger (Jack Ryan, #5; Jack Ryan Universe, #6)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/clear-and-present-danger-jack-ryan-5-jack/";
            },},{id: "books-code-to-zero",
          title: 'Code to Zero',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/code-to-zero/";
            },},{id: "books-dna-the-secret-of-life",
          title: 'DNA : The Secret of Life',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/dna-the-secret-of-life/";
            },},{id: "books-el-inocente",
          title: 'El Inocente',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/el-inocente/";
            },},{id: "books-freakonomics-a-rogue-economist-explores-the-hidden-side-of-everything",
          title: 'Freakonomics: A Rogue Economist Explores the Hidden Side of Everything',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/freakonomics-a-rogue-economist-explores-the-hidden-side/";
            },},{id: "books-games-of-state-tom-clancy-39-s-op-center-3",
          title: 'Games of State (Tom Clancy&amp;#39;s Op-Center, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/games-of-state-tom-clancys-op-center-3/";
            },},{id: "books-gideon-39-s-spies-the-secret-history-of-the-mossad",
          title: 'Gideon&amp;#39;s Spies: The Secret History of the Mossad',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/gideons-spies-the-secret-history-of-the-mossad/";
            },},{id: "books-la-25e-heure",
          title: 'La 25e heure',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/la-25e-heure/";
            },},{id: "books-la-ciudad-de-las-bestias",
          title: 'La ciudad de las bestias',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/la-ciudad-de-las-bestias/";
            },},{id: "books-las-matemáticas-y-la-mona-lisa",
          title: 'Las matemáticas y la Mona Lisa',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/las-matemticas-y-la-mona-lisa/";
            },},{id: "books-mi-país-inventado-un-paseo-nostálgico-por-chile",
          title: 'Mi país inventado: Un paseo nostálgico por Chile',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mi-pas-inventado/";
            },},{id: "books-mozart-39-s-journey-to-prague",
          title: 'Mozart&amp;#39;s Journey to Prague',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mozarts-journey-to-prague/";
            },},{id: "books-of-love-and-shadows",
          title: 'Of Love and Shadows',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/of-love-and-shadows/";
            },},{id: "books-politika-tom-clancy-39-s-power-plays-1",
          title: 'Politika (Tom Clancy&amp;#39;s Power Plays, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/politika-tom-clancys-power-plays-1/";
            },},{id: "books-prince-caspian-chronicles-of-narnia-2",
          title: 'Prince Caspian (Chronicles of Narnia, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/prince-caspian-chronicles-of-narnia-2/";
            },},{id: "books-prince-caspian-chronicles-of-narnia-3",
          title: 'Prince Caspian (Chronicles of Narnia, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/prince-caspian-chronicles-of-narnia-3/";
            },},{id: "books-ptolemy-39-s-gate-bartimaeus-3",
          title: 'Ptolemy&amp;#39;s Gate (Bartimaeus, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/ptolemys-gate-bartimaeus-3/";
            },},{id: "books-red-rabbit-jack-ryan-2",
          title: 'Red Rabbit (Jack Ryan, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/red-rabbit-jack-ryan-2/";
            },},{id: "books-submarine-a-guided-tour-inside-a-nuclear-warship-guided-tour",
          title: 'Submarine: A Guided Tour Inside a Nuclear Warship (Guided Tour)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/submarine-a-guided-tour-inside-a-nuclear-warship/";
            },},{id: "books-the-adventures-of-huckleberry-finn-adventures-of-tom-and-huck-2",
          title: 'The Adventures of Huckleberry Finn (Adventures of Tom and Huck, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-adventures-of-huckleberry-finn-adventures-of-tom/";
            },},{id: "books-the-amulet-of-samarkand-bartimaeus-1",
          title: 'The Amulet of Samarkand (Bartimaeus, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-amulet-of-samarkand-bartimaeus-1/";
            },},{id: "books-the-appeal",
          title: 'The Appeal',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-appeal/";
            },},{id: "books-the-blind-watchmaker-why-the-evidence-of-evolution-reveals-a-universe-without-design",
          title: 'The Blind Watchmaker: Why the Evidence of Evolution Reveals a Universe Without Design...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-blind-watchmaker/";
            },},{id: "books-the-cardinal-of-the-kremlin-jack-ryan-4",
          title: 'The Cardinal of the Kremlin (Jack Ryan, #4)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-cardinal-of-the-kremlin-jack-ryan-4/";
            },},{id: "books-the-cold-war",
          title: 'The Cold War',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-cold-war/";
            },},{id: "books-the-fellowship-of-the-ring-the-lord-of-the-rings-1",
          title: 'The Fellowship of the Ring (The Lord of the Rings, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-fellowship-of-the-ring-the-lord-of/";
            },},{id: "books-the-goldilocks-enigma-why-is-the-universe-just-right-for-life",
          title: 'The Goldilocks Enigma: Why Is the Universe Just Right for Life?',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-goldilocks-enigma/";
            },},{id: "books-the-golem-39-s-eye-bartimaeus-2",
          title: 'The Golem&amp;#39;s Eye (Bartimaeus, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-golems-eye-bartimaeus-2/";
            },},{id: "books-the-hobbit-or-there-and-back-again",
          title: 'The Hobbit, or There and Back Again',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-hobbit-or-there-and-back-again/";
            },},{id: "books-the-king-of-torts",
          title: 'The King of Torts',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-king-of-torts/";
            },},{id: "books-the-little-prince",
          title: 'The Little Prince',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-little-prince/";
            },},{id: "books-the-pleasure-of-finding-things-out-the-best-short-works-of-richard-p-feynman",
          title: 'The Pleasure of Finding Things Out: The Best Short Works of Richard P....',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-pleasure-of-finding-things-out/";
            },},{id: "books-the-red-defector",
          title: 'The Red Defector',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-red-defector/";
            },},{id: "books-the-return-of-the-king-the-lord-of-the-rings-3",
          title: 'The Return of the King (The Lord of the Rings, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-return-of-the-king-the-lord-of/";
            },},{id: "books-the-street-lawyer",
          title: 'The Street Lawyer',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-street-lawyer/";
            },},{id: "books-the-two-towers-the-lord-of-the-rings-2",
          title: 'The Two Towers (The Lord of the Rings, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-two-towers-the-lord-of-the-rings/";
            },},{id: "books-una-muerte-sospechosa-sean-king-amp-michelle-maxwell-3",
          title: 'Una muerte sospechosa (Sean King &amp;amp; Michelle Maxwell, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/una-muerte-sospechosa-sean-king-michelle-maxwell/";
            },},{id: "books-white-fang",
          title: 'White Fang',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/white-fang/";
            },},{id: "books-the-particle-at-the-end-of-the-universe-how-the-hunt-for-the-higgs-boson-leads-us-to-the-edge-of-a-new-world",
          title: 'The Particle at the End of the Universe: How the Hunt for the...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-particle-at-the-end-of-the-universe/";
            },},{id: "books-metamorphosis-and-other-stories",
          title: 'Metamorphosis and Other Stories',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/metamorphosis-and-other-stories/";
            },},{id: "books-adsorption-surface-area-amp-porosity",
          title: 'Adsorption, Surface Area &amp;amp; Porosity',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/adsorption-surface-area-porosity/";
            },},{id: "books-reading-the-race-bike-racing-from-inside-the-peloton",
          title: 'Reading the Race: Bike Racing from Inside the Peloton',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/reading-the-race/";
            },},{id: "books-the-complete-book-of-road-cycling-amp-racing",
          title: 'The Complete Book of Road Cycling &amp;amp; Racing',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-complete-book-of-road-cycling-racing/";
            },},{id: "books-flatland",
          title: 'Flatland',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/flatland/";
            },},{id: "books-the-theoretical-minimum-what-you-need-to-know-to-start-doing-physics-theoretical-minimum-1",
          title: 'The Theoretical Minimum: What You Need to Know to Start Doing Physics (Theoretical...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-theoretical-minimum/";
            },},{id: "books-gliding-for-gold-the-physics-of-winter-sports",
          title: 'Gliding for Gold: The Physics of Winter Sports',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/gliding-for-gold/";
            },},{id: "books-fahrenheit-451",
          title: 'Fahrenheit 451',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/fahrenheit-451/";
            },},{id: "books-the-magic-of-reality-how-we-know-what-39-s-really-true",
          title: 'The Magic of Reality: How We Know What&amp;#39;s Really True',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-magic-of-reality/";
            },},{id: "books-los-cuatro-acuerdos",
          title: 'Los Cuatro Acuerdos',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/los-cuatro-acuerdos/";
            },},{id: "books-galveston",
          title: 'Galveston',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/galveston/";
            },},{id: "books-the-old-man-and-the-sea",
          title: 'The Old Man and the Sea',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-old-man-and-the-sea/";
            },},{id: "books-the-drunkard-39-s-walk-how-randomness-rules-our-lives",
          title: 'The Drunkard&amp;#39;s Walk: How Randomness Rules Our Lives',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-drunkards-walk/";
            },},{id: "books-fear-of-physics-a-guide-for-the-perplexed",
          title: 'Fear of Physics: A Guide for the Perplexed',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/fear-of-physics/";
            },},{id: "books-good-omens",
          title: 'Good Omens',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/good-omens/";
            },},{id: "books-les-derniers-jours-de-nos-pères",
          title: 'Les derniers jours de nos pères',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/les-derniers-jours-de-nos-pres/";
            },},{id: "books-what-if-serious-scientific-answers-to-absurd-hypothetical-questions",
          title: 'What If?: Serious Scientific Answers to Absurd Hypothetical Questions',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/what-if-serious-scientific-answers-to-absurd-hypothetical/";
            },},{id: "books-entropy-and-the-second-law-interpretation-and-misss-interpretationsss",
          title: 'Entropy And The Second Law: Interpretation And Misss-Interpretationsss',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/entropy-and-the-second-law/";
            },},{id: "books-xkcd-volume-0",
          title: 'xkcd: volume 0',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/xkcd-volume-0/";
            },},{id: "books-the-greatest-show-on-earth-the-evidence-for-evolution",
          title: 'The Greatest Show on Earth: The Evidence for Evolution',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-greatest-show-on-earth/";
            },},{id: "books-the-character-of-physical-law",
          title: 'The Character of Physical Law',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-character-of-physical-law/";
            },},{id: "books-meaning-of-it-all-the",
          title: 'Meaning Of It All, The',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/meaning-of-it-all-the/";
            },},{id: "books-the-god-delusion",
          title: 'The God Delusion',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-god-delusion/";
            },},{id: "books-cosmos",
          title: 'Cosmos',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/cosmos/";
            },},{id: "books-the-demon-haunted-world-science-as-a-candle-in-the-dark",
          title: 'The Demon-Haunted World: Science as a Candle in the Dark',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-demon-haunted-world/";
            },},{id: "books-the-book-of-awesome",
          title: 'The Book of Awesome',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-book-of-awesome/";
            },},{id: "books-molecular-modelling-for-beginners",
          title: 'Molecular Modelling for Beginners',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/molecular-modelling-for-beginners/";
            },},{id: "books-thinking-fast-and-slow",
          title: 'Thinking, Fast and Slow',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/thinking-fast-and-slow/";
            },},{id: "books-red-storm-rising",
          title: 'Red Storm Rising',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/red-storm-rising/";
            },},{id: "books-how-to-solve-it-a-new-aspect-of-mathematical-method",
          title: 'How to Solve It : A New Aspect of Mathematical Method',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/how-to-solve-it/";
            },},{id: "books-the-shining-the-shining-1",
          title: 'The Shining (The Shining, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-shining-the-shining-1/";
            },},{id: "books-how-to-lie-with-statistics",
          title: 'How to Lie with Statistics',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/how-to-lie-with-statistics/";
            },},{id: "books-the-hitchhiker-s-guide-to-the-galaxy-hitchhiker-39-s-guide-to-the-galaxy-1",
          title: 'The Hitchhiker’s Guide to the Galaxy (Hitchhiker&amp;#39;s Guide to the Galaxy, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-hitchhikers-guide-to-the-galaxy-hitchhikers-guide/";
            },},{id: "books-the-squire-39-s-tale-the-squire-39-s-tales-1",
          title: 'The Squire&amp;#39;s Tale (The Squire&amp;#39;s Tales, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-squires-tale-the-squires-tales-1/";
            },},{id: "books-the-squire-his-knight-and-his-lady-the-squire-39-s-tales-2",
          title: 'The Squire, His Knight, and His Lady (The Squire&amp;#39;s Tales, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-squire-his-knight-and-his-lady-the/";
            },},{id: "books-the-restaurant-at-the-end-of-the-universe-hitchhiker-39-s-guide-2",
          title: 'The Restaurant at the End of the Universe (Hitchhiker&amp;#39;s Guide, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-restaurant-at-the-end-of-the-universe/";
            },},{id: "books-life-the-universe-and-everything-the-hitchhiker-39-s-guide-to-the-galaxy-3",
          title: 'Life, the Universe and Everything (The Hitchhiker&amp;#39;s Guide to the Galaxy, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/life-the-universe-and-everything-the-hitchhikers-guide/";
            },},{id: "books-so-long-and-thanks-for-all-the-fish-hitchhiker-39-s-guide-to-the-galaxy-4",
          title: 'So Long, and Thanks for All the Fish (Hitchhiker&amp;#39;s Guide to the Galaxy,...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/so-long-and-thanks-for-all-the-fish/";
            },},{id: "books-the-savage-damsel-and-the-dwarf-squire-39-s-tales-3",
          title: 'The Savage Damsel and the Dwarf (Squire&amp;#39;s Tales, 3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-savage-damsel-and-the-dwarf-squires-tales/";
            },},{id: "books-parsifal-39-s-page-the-squire-39-s-tales-4",
          title: 'Parsifal&amp;#39;s Page (The Squire&amp;#39;s Tales, #4)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/parsifals-page-the-squires-tales-4/";
            },},{id: "books-a-chemical-history-of-a-candle",
          title: 'A Chemical History of a Candle',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-chemical-history-of-a-candle/";
            },},{id: "books-materials-a-very-short-introduction",
          title: 'Materials: A Very Short Introduction',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/materials-a-very-short-introduction/";
            },},{id: "books-the-ballad-of-sir-dinadan-the-squire-39-s-tales-5",
          title: 'The Ballad of Sir Dinadan (The Squire&amp;#39;s Tales, #5)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-ballad-of-sir-dinadan-the-squires-tales/";
            },},{id: "books-the-princess-the-crone-and-the-dung-cart-knight-the-squire-39-s-tales-6",
          title: 'The Princess, the Crone, and the Dung-Cart Knight (The Squire&amp;#39;s Tales, #6)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-princess-the-crone-and-the-dung-cart-knight/";
            },},{id: "books-the-lioness-and-her-knight-the-squire-39-s-tales-7",
          title: 'The Lioness and Her Knight (The Squire&amp;#39;s Tales, #7)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-lioness-and-her-knight-the-squires-tales/";
            },},{id: "books-mostly-harmless-hitchhiker-39-s-guide-to-the-galaxy-5",
          title: 'Mostly Harmless (Hitchhiker&amp;#39;s Guide to the Galaxy, #5)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mostly-harmless-hitchhikers-guide-to-the-galaxy-5/";
            },},{id: "books-surely-you-39-re-joking-mr-feynman",
          title: 'Surely You&amp;#39;re Joking, Mr. Feynman!',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/surely-youre-joking-mr-feynman/";
            },},{id: "books-the-quest-of-the-fair-unknown-the-squire-39-s-tales-8",
          title: 'The Quest of the Fair Unknown (The Squire&amp;#39;s Tales, #8)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-quest-of-the-fair-unknown-the-squires/";
            },},{id: "books-twenty-thousand-leagues-under-the-sea",
          title: 'Twenty Thousand Leagues Under the Sea',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/twenty-thousand-leagues-under-the-sea/";
            },},{id: "books-the-squire-39-s-quest-the-squire-39-s-tales-9",
          title: 'The Squire&amp;#39;s Quest (The Squire&amp;#39;s Tales, #9)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-squires-quest-the-squires-tales-9/";
            },},{id: "books-the-legend-of-the-king-the-squire-39-s-tales-10",
          title: 'The Legend of the King (The Squire&amp;#39;s Tales, #10)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-legend-of-the-king-the-squires-tales/";
            },},{id: "books-the-adventures-of-tom-sawyer",
          title: 'The Adventures of Tom Sawyer',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-adventures-of-tom-sawyer/";
            },},{id: "books-the-buried-giant",
          title: 'The Buried Giant',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-buried-giant/";
            },},{id: "books-an-appetite-for-wonder-the-making-of-a-scientist",
          title: 'An Appetite for Wonder: The Making of a Scientist',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/an-appetite-for-wonder/";
            },},{id: "books-la-razón-de-estar-contigo-1-la-razón-de-estar-contigo-la-novela-en-la-que-se-basó-la-película-tu-mejor-amigo-spanish-edition",
          title: 'La razón de estar contigo 1 - La razón de estar contigo: La...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/la-razn-de-estar-contigo-1-la/";
            },},{id: "books-the-illustrated-man",
          title: 'The Illustrated Man',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-illustrated-man/";
            },},{id: "books-barrio-bravo-por-qué-amamos-la-pelota-spanish-edition",
          title: 'Barrio Bravo: ¿Por qué amamos la pelota? (Spanish Edition)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/barrio-bravo-por-qu-amamos-la-pelota-spanish/";
            },},{id: "books-el-valle-de-los-leones",
          title: 'El valle de los leones',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/el-valle-de-los-leones/";
            },},{id: "books-rainbow-six-john-clark-2-jack-ryan-universe-10",
          title: 'Rainbow Six (John Clark, #2; Jack Ryan Universe, #10)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/rainbow-six-john-clark-2-jack-ryan-universe/";
            },},{id: "books-make-electronics-learning-by-discovery",
          title: 'Make: Electronics (Learning by Discovery)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/make-electronics-learning-by-discovery/";
            },},{id: "books-astrophysics-for-people-in-a-hurry",
          title: 'Astrophysics for People in a Hurry',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/astrophysics-for-people-in-a-hurry/";
            },},{id: "books-hubble-15-years-of-discovery",
          title: 'Hubble: 15 Years of Discovery',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/hubble-15-years-of-discovery/";
            },},{id: "books-sky-amp-telescope-39-s-pocket-sky-atlas-jumbo-edition",
          title: 'Sky &amp;amp; Telescope&amp;#39;s Pocket Sky Atlas Jumbo Edition',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/sky-telescopes-pocket-sky-atlas-jumbo-edition/";
            },},{id: "books-contact",
          title: 'Contact',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/contact/";
            },},{id: "books-somos-polvo-de-estrellas",
          title: 'Somos polvo de estrellas',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/somos-polvo-de-estrellas/";
            },},{id: "books-memory-man-memory-man-series-book-1",
          title: 'Memory Man (Memory Man Series Book 1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/memory-man-memory-man-series-book-1/";
            },},{id: "books-hijos-de-las-estrellas-un-maravilloso-recorrido-sobre-los-orígenes-del-universo-y-del-ser-humano",
          title: 'Hijos de las estrellas. Un maravilloso recorrido sobre los orígenes del universo y...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/hijos-de-las-estrellas-un-maravilloso-recorrido-sobre/";
            },},{id: "books-the-last-mile",
          title: 'The Last Mile',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-last-mile/";
            },},{id: "books-the-fix-amos-decker-3",
          title: 'The Fix (Amos Decker, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-fix-amos-decker-3/";
            },},{id: "books-mirror-image-tom-clancy-39-s-op-center-2",
          title: 'Mirror Image (Tom Clancy&amp;#39;s Op-Center, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mirror-image-tom-clancys-op-center-2/";
            },},{id: "books-a-short-history-of-nearly-everything",
          title: 'A Short History of Nearly Everything',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-short-history-of-nearly-everything/";
            },},{id: "books-leipzig-einstein-diffusion",
          title: 'Leipzig, Einstein, Diffusion',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/leipzig-einstein-diffusion/";
            },},{id: "books-the-backyard-astronomer-39-s-guide",
          title: 'The Backyard Astronomer&amp;#39;s Guide',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-backyard-astronomers-guide/";
            },},{id: "books-the-story-of-doctor-dolittle-doctor-dolittle-1",
          title: 'The Story of Doctor Dolittle (Doctor Dolittle, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-story-of-doctor-dolittle-doctor-dolittle-1/";
            },},{id: "books-world-without-end-kingsbridge-2",
          title: 'World Without End (Kingsbridge, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/world-without-end-kingsbridge-2/";
            },},{id: "books-of-mice-and-men",
          title: 'Of Mice and Men',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/of-mice-and-men/";
            },},{id: "books-the-winner",
          title: 'The Winner',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-winner/";
            },},{id: "books-expecting-better-why-the-conventional-pregnancy-wisdom-is-wrong-and-what-you-really-need-to-know",
          title: 'Expecting Better: Why the Conventional Pregnancy Wisdom is Wrong and What You Really...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/expecting-better-why-the-conventional-pregnancy-wisdom-is/";
            },},{id: "books-one-two-three-infinity-facts-amp-speculations-of-science",
          title: 'One Two Three...Infinity: Facts &amp;amp; Speculations of Science',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/one-two-threeinfinity/";
            },},{id: "books-a-student-39-s-guide-to-python-for-physical-modeling",
          title: 'A Student&amp;#39;s Guide to Python for Physical Modeling',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-students-guide-to-python-for-physical-modeling/";
            },},{id: "books-the-diary-of-a-young-girl",
          title: 'The Diary of a Young Girl',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-diary-of-a-young-girl/";
            },},{id: "books-no-man-39-s-land-john-puller-4",
          title: 'No Man&amp;#39;s Land (John Puller, #4)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/no-mans-land-john-puller-4/";
            },},{id: "books-qed-the-strange-theory-of-light-and-matter",
          title: 'QED: The Strange Theory of Light and Matter',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/qed-the-strange-theory-of-light-and-matter/";
            },},{id: "books-gwendy-39-s-button-box-the-button-box-1",
          title: 'Gwendy&amp;#39;s Button Box (The Button Box, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/gwendys-button-box-the-button-box-1/";
            },},{id: "books-true-faith-and-allegiance-jack-ryan-universe-22",
          title: 'True Faith and Allegiance (Jack Ryan Universe, #22)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/true-faith-and-allegiance-jack-ryan-universe-22/";
            },},{id: "books-duty-and-honor-jack-ryan-jr-9-jack-ryan-universe-21",
          title: 'Duty and Honor (Jack Ryan Jr, #9; Jack Ryan Universe, #21)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/duty-and-honor-jack-ryan-jr-9-jack/";
            },},{id: "books-breakfast-with-einstein-the-exotic-physics-of-everyday-objects",
          title: 'Breakfast with Einstein: The Exotic Physics of Everyday Objects',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/breakfast-with-einstein/";
            },},{id: "books-learning-unix-for-os-x-going-deep-with-the-terminal-and-shell",
          title: 'Learning Unix for OS X: Going Deep With the Terminal and Shell',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/learning-unix-for-os-x/";
            },},{id: "books-the-first-time-manager",
          title: 'The First-Time Manager',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-first-time-manager/";
            },},{id: "books-the-one-minute-manager",
          title: 'The One Minute Manager',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-one-minute-manager/";
            },},{id: "books-nasa-space-shuttle-manual-an-insight-into-the-design-construction-and-operation-of-the-nasa-space-shuttle-owners-39-workshop-manual",
          title: 'NASA Space Shuttle Manual: An Insight into the Design, Construction and Operation of...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/nasa-space-shuttle-manual/";
            },},{id: "books-cockpit-confidential-everything-you-need-to-know-about-air-travel-questions-answers-amp-reflections",
          title: 'Cockpit Confidential: Everything You Need to Know About Air Travel: Questions, Answers &amp;amp;...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/cockpit-confidential-everything-you-need-to-know-about/";
            },},{id: "books-the-fallen-amos-decker-4",
          title: 'The Fallen (Amos Decker, #4)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-fallen-amos-decker-4/";
            },},{id: "books-long-road-to-mercy-atlee-pine-1",
          title: 'Long Road to Mercy (Atlee Pine, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/long-road-to-mercy-atlee-pine-1/";
            },},{id: "books-odessa-sea-dirk-pitt-24",
          title: 'Odessa Sea (Dirk Pitt, #24)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/odessa-sea-dirk-pitt-24/";
            },},{id: "books-do-nothing-how-to-stop-overmanaging-and-become-a-great-leader",
          title: 'Do Nothing!: How to Stop Overmanaging and Become a Great Leader',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/do-nothing-how-to-stop-overmanaging-and-become/";
            },},{id: "books-winnie-the-pooh-on-management-in-which-a-very-important-bear-and-his-friends-are-introduced-to-a-very",
          title: 'Winnie-the-Pooh on Management: In which a Very Important Bear and his friends are...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/winnie-the-pooh-on-management/";
            },},{id: "books-hands-on-introduction-to-labview-for-scientists-and-engineers",
          title: 'Hands-On Introduction to LabVIEW for Scientists and Engineers',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/hands-on-introduction-to-labview-for-scientists-and-engineers/";
            },},{id: "books-the-amazing-story-of-quantum-mechanics-a-math-free-exploration-of-the-science-that-made-our-world",
          title: 'The Amazing Story of Quantum Mechanics: A Math-Free Exploration of the Science that...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-amazing-story-of-quantum-mechanics/";
            },},{id: "books-power-and-empire-jack-ryan-universe-24",
          title: 'Power and Empire (Jack Ryan Universe, #24)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/power-and-empire-jack-ryan-universe-24/";
            },},{id: "books-redemption-amos-decker-5",
          title: 'Redemption (Amos Decker, #5)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/redemption-amos-decker-5/";
            },},{id: "books-spy-the-lie-former-cia-officers-teach-you-how-to-detect-deception",
          title: 'Spy the Lie: Former CIA Officers Teach You How to Detect Deception',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/spy-the-lie/";
            },},{id: "books-the-truth-about-lies-in-the-workplace-how-to-spot-liars-and-what-to-do-about-them",
          title: 'The Truth about Lies in the Workplace: How to Spot Liars and What...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-truth-about-lies-in-the-workplace/";
            },},{id: "books-a-legacy-of-spies-george-smiley-9",
          title: 'A Legacy of Spies (George Smiley, #9)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-legacy-of-spies-george-smiley-9/";
            },},{id: "books-support-and-defend-jack-ryan-jr-6",
          title: 'Support and Defend (Jack Ryan Jr, #6)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/support-and-defend-jack-ryan-jr-6/";
            },},{id: "books-the-five-dysfunctions-of-a-team",
          title: 'The Five Dysfunctions of a Team',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-five-dysfunctions-of-a-team/";
            },},{id: "books-dead-or-alive-jack-ryan-jr-2-jack-ryan-universe-13",
          title: 'Dead or Alive (Jack Ryan Jr, #2; Jack Ryan Universe, #13)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/dead-or-alive-jack-ryan-jr-2-jack/";
            },},{id: "books-locked-on-jack-ryan-jr-3-jack-ryan-universe-14",
          title: 'Locked On (Jack Ryan Jr, #3; Jack Ryan Universe, #14)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/locked-on-jack-ryan-jr-3-jack-ryan/";
            },},{id: "books-splinter-cell-tom-clancy-39-s-splinter-cell-1",
          title: 'Splinter Cell (Tom Clancy&amp;#39;s Splinter Cell, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/splinter-cell-tom-clancys-splinter-cell-1/";
            },},{id: "books-the-subtle-art-of-not-giving-a-f-ck-a-counterintuitive-approach-to-living-a-good-life",
          title: 'The Subtle Art of Not Giving a F*ck: A Counterintuitive Approach to Living...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-subtle-art-of-not-giving-a-fck/";
            },},{id: "books-operation-barracuda-tom-clancy-39-s-splinter-cell-2",
          title: 'Operation Barracuda (Tom Clancy&amp;#39;s Splinter Cell, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/operation-barracuda-tom-clancys-splinter-cell-2/";
            },},{id: "books-checkmate-tom-clancy-39-s-splinter-cell-3",
          title: 'Checkmate (Tom Clancy&amp;#39;s Splinter Cell, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/checkmate-tom-clancys-splinter-cell-3/";
            },},{id: "books-walk-the-wire-amos-decker-6",
          title: 'Walk the Wire (Amos Decker, #6)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/walk-the-wire-amos-decker-6/";
            },},{id: "books-never",
          title: 'Never',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/never/";
            },},{id: "books-a-minute-to-midnight-atlee-pine-2",
          title: 'A Minute to Midnight (Atlee Pine, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-minute-to-midnight-atlee-pine-2/";
            },},{id: "books-daylight-atlee-pine-3",
          title: 'Daylight (Atlee Pine, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/daylight-atlee-pine-3/";
            },},{id: "books-mercy-atlee-pine-4",
          title: 'Mercy (Atlee Pine, #4)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mercy-atlee-pine-4/";
            },},{id: "books-numbers-don-39-t-lie-71-stories-to-help-us-understand-the-modern-world",
          title: 'Numbers Don&amp;#39;t Lie: 71 Stories to Help Us Understand the Modern World',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/numbers-dont-lie/";
            },},{id: "books-the-courage-to-be-disliked-how-to-free-yourself-change-your-life-and-achieve-real-happiness",
          title: 'The Courage to Be Disliked: How to Free Yourself, Change Your Life and...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-courage-to-be-disliked/";
            },},{id: "books-fallout-tom-clancy-39-s-splinter-cell-4",
          title: 'Fallout (Tom Clancy&amp;#39;s Splinter Cell, #4)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/fallout-tom-clancys-splinter-cell-4/";
            },},{id: "books-the-guardians",
          title: 'The Guardians',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-guardians/";
            },},{id: "books-the-innocent-will-robie-1",
          title: 'The Innocent (Will Robie, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-innocent-will-robie-1/";
            },},{id: "books-sapiens-a-brief-history-of-humankind",
          title: 'Sapiens: A Brief History of Humankind',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/sapiens-a-brief-history-of-humankind/";
            },},{id: "books-the-guilty-will-robie-4",
          title: 'The Guilty (Will Robie, #4)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-guilty-will-robie-4/";
            },},{id: "books-whiteout",
          title: 'Whiteout',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/whiteout/";
            },},{id: "books-ten-days-in-a-mad-house",
          title: 'Ten Days in a Mad-House',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/ten-days-in-a-mad-house/";
            },},{id: "books-the-camel-club-the-camel-club-1",
          title: 'The Camel Club (The Camel Club, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-camel-club-the-camel-club-1/";
            },},{id: "books-the-collectors-the-camel-club-2",
          title: 'The Collectors (The Camel Club, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-collectors-the-camel-club-2/";
            },},{id: "books-stone-cold-the-camel-club-3",
          title: 'Stone Cold (The Camel Club, #3)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/stone-cold-the-camel-club-3/";
            },},{id: "books-divine-justice-the-camel-club-4",
          title: 'Divine Justice (The Camel Club, #4)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/divine-justice-the-camel-club-4/";
            },},{id: "books-hell-39-s-corner-the-camel-club-5",
          title: 'Hell&amp;#39;s Corner (The Camel Club, #5)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/hells-corner-the-camel-club-5/";
            },},{id: "books-a-gambling-man-archer-2",
          title: 'A Gambling Man (Archer #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-gambling-man-archer-2/";
            },},{id: "books-outliers-the-story-of-success",
          title: 'Outliers: The Story of Success',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/outliers-the-story-of-success/";
            },},{id: "books-the-cobra",
          title: 'The Cobra',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-cobra/";
            },},{id: "books-humble-pi-when-math-goes-wrong-in-the-real-world",
          title: 'Humble Pi: When Math Goes Wrong in the Real World',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/humble-pi-when-math-goes-wrong-in-the/";
            },},{id: "books-make-me-jack-reacher-20",
          title: 'Make Me (Jack Reacher, #20)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/make-me-jack-reacher-20/";
            },},{id: "books-the-midnight-line-jack-reacher-22",
          title: 'The Midnight Line (Jack Reacher, #22)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-midnight-line-jack-reacher-22/";
            },},{id: "books-silos-politics-and-turf-wars-a-leadership-fable-about-destroying-the-barriers-that-turn-colleagues-into-competitors-j-b-lencioni-series",
          title: 'Silos, Politics and Turf Wars: A Leadership Fable About Destroying the Barriers That...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/silos-politics-and-turf-wars/";
            },},{id: "books-the-evolution-of-physics-from-early-concepts-to-relativity-and-quanta",
          title: 'The Evolution of Physics: From Early Concepts to Relativity and Quanta',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-evolution-of-physics/";
            },},{id: "books-envisioning-information",
          title: 'Envisioning Information',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/envisioning-information/";
            },},{id: "books-worth-dying-for-jack-reacher-15",
          title: 'Worth Dying For (Jack Reacher, #15)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/worth-dying-for-jack-reacher-15/";
            },},{id: "books-high-heat-jack-reacher-17-5",
          title: 'High Heat (Jack Reacher, #17.5)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/high-heat-jack-reacher-175/";
            },},{id: "books-never-go-back-jack-reacher-18",
          title: 'Never Go Back (Jack Reacher, #18)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/never-go-back-jack-reacher-18/";
            },},{id: "books-project-hail-mary",
          title: 'Project Hail Mary',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/project-hail-mary/";
            },},{id: "books-the-dilbert-principle-a-cubicle-39-s-eye-view-of-bosses-meetings-management-fads-amp-other-workplace-afflictions",
          title: 'The Dilbert Principle: A Cubicle&amp;#39;s-Eye View of Bosses, Meetings, Management Fads &amp;amp; Other...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-dilbert-principle/";
            },},{id: "books-end-game-will-robie-5",
          title: 'End Game (Will Robie, #5)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/end-game-will-robie-5/";
            },},{id: "books-the-signal-and-the-noise-why-so-many-predictions-fail-but-some-don-39-t",
          title: 'The Signal and the Noise: Why So Many Predictions Fail—But Some Don&amp;#39;t',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-signal-and-the-noise/";
            },},{id: "books-hands-on-hacking-become-an-expert-at-next-gen-penetration-testing-and-purple-teaming",
          title: 'Hands on Hacking: Become an Expert at Next Gen Penetration Testing and Purple...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/hands-on-hacking/";
            },},{id: "books-sandworm-a-new-era-of-cyberwar-and-the-hunt-for-the-kremlin-39-s-most-dangerous-hackers",
          title: 'Sandworm: A New Era of Cyberwar and the Hunt for the Kremlin&amp;#39;s Most...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/sandworm-a-new-era-of-cyberwar-and-the/";
            },},{id: "books-dune-dune-1",
          title: 'Dune (Dune, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/dune-dune-1/";
            },},{id: "books-shadows-reel-joe-pickett-22",
          title: 'Shadows Reel (Joe Pickett #22)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/shadows-reel-joe-pickett-22/";
            },},{id: "books-go-set-a-watchman",
          title: 'Go Set a Watchman',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/go-set-a-watchman/";
            },},{id: "books-the-match",
          title: 'The Match',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-match/";
            },},{id: "books-learning-git-a-hands-on-and-visual-guide-to-the-basics-of-git",
          title: 'Learning Git: A Hands-On and Visual Guide to the Basics of Git',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/learning-git-a-hands-on-and-visual-guide-to/";
            },},{id: "books-worm-the-first-digital-world-war",
          title: 'Worm: The First Digital World War',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/worm-the-first-digital-world-war/";
            },},{id: "books-una-especie-de-zumbido-en-la-cabeza-bibilioteca-eric-goles-spanish-edition",
          title: 'Una especie de zumbido en la cabeza (Bibilioteca Eric Goles) (Spanish Edition)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/una-especie-de-zumbido-en-la-cabeza-bibilioteca/";
            },},{id: "books-rainbow-six-book-1-john-clark-2-part-1",
          title: 'Rainbow Six, Book 1 (John Clark, #2 part 1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/rainbow-six-book-1-john-clark-2-part/";
            },},{id: "books-the-bear-and-the-dragon-john-clark-3-jack-ryan-universe-11",
          title: 'The Bear and the Dragon  (John Clark, #3; Jack Ryan Universe, #11)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-bear-and-the-dragon-john-clark-3/";
            },},{id: "books-without-remorse-john-clark-1-jack-ryan-universe-publication-order-6",
          title: 'Without Remorse (John Clark, #1; Jack Ryan Universe Publication Order, #6)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/without-remorse-john-clark-1-jack-ryan-universe/";
            },},{id: "books-the-edge-the-6-20-man-2",
          title: 'The Edge (The 6:20 Man, #2)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-edge-the-6/";
            },},{id: "books-when-the-scientific-secrets-of-perfect-timing",
          title: 'When: The Scientific Secrets of Perfect Timing',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/when-the-scientific-secrets-of-perfect-timing/";
            },},{id: "books-the-body-a-guide-for-occupants",
          title: 'The Body: A Guide for Occupants',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-body-a-guide-for-occupants/";
            },},{id: "books-the-theory-and-practice-of-gamesmanship",
          title: 'The Theory and Practice of Gamesmanship',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-theory-and-practice-of-gamesmanship/";
            },},{id: "books-four-laws-that-drive-the-universe",
          title: 'Four Laws That Drive the Universe',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/four-laws-that-drive-the-universe/";
            },},{id: "books-the-inn-bill-robinson-1",
          title: 'The Inn (Bill Robinson, #1)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-inn-bill-robinson-1/";
            },},{id: "books-to-kill-a-mockingbird",
          title: 'To Kill a Mockingbird',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/to-kill-a-mockingbird/";
            },},{id: "books-the-skeptics-39-guide-to-the-universe-how-to-know-what-39-s-really-real-in-a-world-increasingly-full-of-fake",
          title: 'The Skeptics&amp;#39; Guide to the Universe: How to Know What&amp;#39;s Really Real in...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-skeptics-guide-to-the-universe/";
            },},{id: "books-the-code-book-the-science-of-secrecy-from-ancient-egypt-to-quantum-cryptography",
          title: 'The Code Book: The Science of Secrecy from Ancient Egypt to Quantum Cryptography...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-code-book/";
            },},{id: "books-command-authority-jack-ryan-jr-5-jack-ryan-9",
          title: 'Command Authority (Jack Ryan Jr, #5; Jack Ryan, #9)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/command-authority-jack-ryan-jr-5-jack-ryan/";
            },},{id: "books-code-the-hidden-language-of-computer-hardware-and-software",
          title: 'Code: The Hidden Language of Computer Hardware and Software',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/code-the-hidden-language-of-computer-hardware-and/";
            },},{id: "books-the-ten-most-beautiful-experiments",
          title: 'The Ten Most Beautiful Experiments',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-ten-most-beautiful-experiments/";
            },},{id: "books-energy-from-heaven-and-earth",
          title: 'Energy from Heaven and Earth',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/energy-from-heaven-and-earth/";
            },},{id: "books-the-boys-from-biloxi",
          title: 'The Boys from Biloxi',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-boys-from-biloxi/";
            },},{id: "books-seven-brief-lessons-on-physics",
          title: 'Seven Brief Lessons on Physics',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/seven-brief-lessons-on-physics/";
            },},{id: "books-linux-basics-for-hackers-getting-started-with-networking-scripting-and-security-in-kali",
          title: 'Linux Basics for Hackers: Getting Started with Networking, Scripting, and Security in Kali...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/linux-basics-for-hackers/";
            },},{id: "books-breaking-and-entering-the-extraordinary-story-of-a-hacker-called-quot-alien-quot-a-woman-39-s-thrilling-career-journey-from-mit-through-spycraft-and-cybersecurity",
          title: 'Breaking And Entering: The Extraordinary Story of a Hacker Called &amp;quot;Alien&amp;quot; – A...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/breaking-and-entering/";
            },},{id: "books-the-art-of-cyberwarfare-an-investigator-39-s-guide-to-espionage-ransomware-and-organized-cybercrime",
          title: 'The Art of Cyberwarfare: An Investigator&amp;#39;s Guide to Espionage, Ransomware, and Organized Cybercrime...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-art-of-cyberwarfare/";
            },},{id: "books-schneier-on-security",
          title: 'Schneier on Security',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/schneier-on-security/";
            },},{id: "books-the-culture-solution-a-practical-guide-to-building-a-dynamic-culture-so-people-love-coming-to-work-and-accomplishing-great-things-together",
          title: 'The Culture Solution: A Practical Guide to Building a Dynamic Culture so People...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-culture-solution/";
            },},{id: "books-the-elements-of-investing",
          title: 'The Elements of Investing',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-elements-of-investing/";
            },},{id: "books-elon-musk",
          title: 'Elon Musk',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/elon-musk/";
            },},{id: "books-cybersecurity-for-small-networks-a-no-nonsense-guide-for-the-reasonably-paranoid",
          title: 'Cybersecurity for Small Networks: A No-Nonsense Guide for the Reasonably Paranoid',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/cybersecurity-for-small-networks/";
            },},{id: "books-a-random-walk-down-wall-street-the-time-tested-strategy-for-successful-investing",
          title: 'A Random Walk Down Wall Street: The Time-Tested Strategy for Successful Investing',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-random-walk-down-wall-street/";
            },},{id: "books-all-about-rockets-and-jets",
          title: 'All About Rockets and Jets',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/all-about-rockets-and-jets/";
            },},{id: "books-no-plan-b-jack-reacher-27",
          title: 'No Plan B (Jack Reacher, #27)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/no-plan-b-jack-reacher-27/";
            },},{id: "books-penguin-random-house-python-crash-course",
          title: 'Penguin Random House Python Crash Course',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/penguin-random-house-python-crash-course/";
            },},{id: "books-the-adsorption-of-gases-and-vapors-vol-i-physical-adsorption",
          title: 'The Adsorption of Gases and Vapors Vol I - Physical Adsorption',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-adsorption-of-gases-and-vapors-vol-i/";
            },},{id: "books-the-illustrated-on-the-shoulders-of-giants-the-great-works-of-physics-and-astronomy",
          title: 'The Illustrated On the Shoulders of Giants: The Great Works of Physics and...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-illustrated-on-the-shoulders-of-giants/";
            },},{id: "books-the-art-of-statistics-how-to-learn-from-data",
          title: 'The Art of Statistics: How to Learn from Data',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-art-of-statistics/";
            },},{id: "books-what-if-2-additional-serious-scientific-answers-to-absurd-hypothetical-questions-what-if-2",
          title: 'What If? 2: Additional Serious Scientific Answers to Absurd Hypothetical Questions (What If?,...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/what-if-2/";
            },},{id: "books-los-inocentes-al-poder-crónica-de-una-generación",
          title: 'Los inocentes al poder: Crónica de una generación',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/los-inocentes-al-poder/";
            },},{id: "books-long-shadows-amos-decker-7",
          title: 'Long Shadows (Amos Decker, #7)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/long-shadows-amos-decker-7/";
            },},{id: "books-chaos-making-a-new-science",
          title: 'Chaos: Making a New Science',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/chaos-making-a-new-science/";
            },},{id: "books-12-rules-for-life-an-antidote-to-chaos",
          title: '12 Rules for Life: An Antidote to Chaos',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/12-rules-for-life/";
            },},{id: "books-how-to-win-friends-and-influence-people-updated-for-the-next-generation-of-leaders-dale-carnegie-books",
          title: 'How to Win Friends and Influence People: Updated For the Next Generation of...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/how-to-win-friends-and-influence-people/";
            },},{id: "books-enemy-contact-jack-ryan-universe-27",
          title: 'Enemy Contact (Jack Ryan Universe, #27)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/enemy-contact-jack-ryan-universe-27/";
            },},{id: "books-a-man-called-ove",
          title: 'A Man Called Ove',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a-man-called-ove/";
            },},{id: "news-get-ready-for-world-carbon-conference-2026-sparkles-smile",
          title: 'Get ready for World Carbon Conference 2026! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-website-migration-to-github-pages-with-cloudflare",
          title: 'Website Migration to GitHub Pages with Cloudflare',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "projects-nanowindow-landscapes",
          title: 'Nanowindow landscapes',
          description: "Interactive energy landscapes for Lennard-Jones particle permeation through graphene nanowindows",
          section: "Projects",handler: () => {
              window.location.href = "/projects/0_nanowindow_landscapes/";
            },},{id: "projects-porous-carbon-structures",
          title: 'Porous carbon structures',
          description: "16 computer-generated porous carbons, each shown in 14 ways from atoms to simulated HRTEM, with the density and annealing temperature that made each one",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_carbon_structures/";
            },},{id: "projects-live-hrtem-tempura",
          title: 'Live HRTEM (TEMPURA)',
          description: "TEMPURA is an app for live TEM: simulated HRTEM of carbons and other materials, computed in real time in your browser (WebGPU multislice)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_livetem/";
            },},{id: "projects-birds-at-our-feeder",
          title: 'Birds at our feeder',
          description: "A family bird study: we photograph the visitors at our window feeder, image classifiers name them, and over time we will learn who comes when, and for which seeds",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_birds/";
            },},{id: "projects-3d-vis",
          title: '3D-VIS',
          description: "Our flagship method: fit a gas adsorption isotherm with a kernel of realistic 3D carbon models to get pore size distribution, surface area and plausible 3D nanostructures (Carbon, 2023)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_3dvis/";
            },},{id: "projects-isotherm-analysis",
          title: 'Isotherm analysis',
          description: "Basic analysis of gas adsorption isotherms in your browser: load an isotherm, run BET with the Rouquerol criterion, and get surface area with the subtracting pore effect (SPE) method (Carbon, 2021)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_isotherm/";
            },},{id: "projects-roastcast",
          title: 'RoastCast',
          description: "A meat probe, an ESP32 and a heating model that predicts when to pull the roast",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_roast/";
            },},{id: "projects-wine-cellar",
          title: 'Wine Cellar',
          description: "A home web app that knows what is in my 64-bottle cellar, where each bottle is, and where the next one should go",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_cellar/";
            },},{id: "teaching-applied-research",
          title: 'Applied Research',
          description: "Graduate course on applying research in industry and transition from academia",
          section: "Teaching",handler: () => {
              window.location.href = "/teaching/applied_research_2026/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%66%76%62@%76%61%6C%6C%65%6A%6F%73.%63%6C", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/nandobike", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/nando-vallejos-cl", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-2262-9868", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=xD9OQosAAAAJ", "_blank");
        },
      },{
        id: 'social-wikipedia',
        title: 'Wikipedia',
        section: 'Socials',
        handler: () => {
          window.open("https://wikipedia.org/wiki/User:Nandobike", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
