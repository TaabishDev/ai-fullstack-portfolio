export type Device = 'phone' | 'laptop';

export interface Project {
  id: string;
  num: string;
  name: string;
  short: string;
  eyebrow: string;
  tag: string;
  subtitle: string;
  desc: string;
  role: string;
  timeline: string;
  platform: string;
  device: Device;
  /** object-fit for phone screens: originals with white margins use contain */
  fit?: 'cover' | 'contain';
  gallery: string[];
  problem: string;
  approach: string[];
  outcome: string;
  learning: string;
  color: string;
  repo?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    "id": "floodguard",
    "num": "01",
    "name": "FloodGuard",
    "short": "FloodGuard",
    "tag": "Flash flood risk mapping",
    "eyebrow": "Flash flood risk mapping",
    "subtitle": "How does flood risk change from one valley to the next?",
    "desc": "A map of Wayanad, Kerala, shows local flood risk estimates and the factors behind them.",
    "role": "Tech Mavericks",
    "timeline": "Python · React",
    "platform": "Web",
    "device": "laptop",
    "gallery": [
      "./2.jpg"
    ],
    "problem": "A single district forecast can hide differences between nearby valleys. The project explores how terrain and weather affect individual locations.",
    "approach": [
      "Combine environmental and terrain data into 17 model features.",
      "Estimate risk with Random Forest, XGBoost and logistic regression.",
      "Show contributing factors alongside each estimate on the map."
    ],
    "outcome": "The team built an interactive prototype with local risk estimates and map layers.",
    "learning": "The model is experimental. Refer to official warnings for emergency decisions.",
    "color": "#DDF1FA",
    "repo": "https://github.com/TaabishDev/Hyperlocal-Intelligence-for-Flash-Flood-Prediction-Risk--Response",
    "demo": "https://www.techmavericks.me/"
  },
  {
    "id": "safenest",
    "num": "02",
    "name": "SafeNest AI",
    "short": "SafeNest",
    "tag": "Postpartum care companion",
    "eyebrow": "Postpartum care companion",
    "subtitle": "Keeping track of a newborn’s day between care shifts.",
    "desc": "A voice assistant and care timeline help parents track feeds, sleep and reminders.",
    "role": "Team project",
    "timeline": "React · Firebase",
    "platform": "Web",
    "device": "laptop",
    "gallery": [
      "./0.jpg"
    ],
    "problem": "When parents take turns caring for a newborn, it can be difficult to remember the last feed or when a reminder was set.",
    "approach": [
      "Offer voice input when a parent has their hands full.",
      "Organize feeds and sleep records by time.",
      "Use Firebase to store care records and support sign-in."
    ],
    "outcome": "Parents can review recent care activities and set medication reminders in one place.",
    "learning": "A timestamp gives the next caregiver a clear point to start from.",
    "color": "#FBE3D6",
    "repo": "https://github.com/TaabishDev/safenest-ai",
    "demo": "https://www.safe-nest.dev/"
  },
  {
    "id": "smart-roads",
    "num": "03",
    "name": "Smart Roads",
    "short": "Smart Roads",
    "tag": "Traffic and logistics",
    "eyebrow": "Traffic and logistics",
    "subtitle": "Trip planning for commuters, delivery drivers and emergency teams.",
    "desc": "A mobile-first progressive web app for trip planning, traffic forecasts and delivery tracking.",
    "role": "Tech Mavericks",
    "timeline": "JavaScript · Leaflet",
    "platform": "PWA",
    "device": "phone",
    "gallery": [
      "./7384.png",
      "./7383.png",
      "./7385.png"
    ],
    "problem": "Commuters and delivery drivers need different information from the same map. A commuter plans a trip while a driver tracks stops.",
    "approach": [
      "Start with a dashboard that separates travel tasks by role.",
      "Use Leaflet to display routes and delivery locations.",
      "Cache app assets with a service worker for unreliable connections."
    ],
    "outcome": "The team demonstrated commuter planning, delivery tracking and emergency service views.",
    "learning": "Some traffic and movement data are simulated for the demo.",
    "color": "#D5F5DC",
    "repo": "https://github.com/TaabishDev/smart-roads",
    "demo": "https://smartroadskju11.netlify.app/"
  },
  {
    "id": "focus-monitor",
    "num": "04",
    "name": "Real-Time Focus Monitor",
    "short": "Focus Monitor",
    "tag": "Computer vision",
    "eyebrow": "Computer vision",
    "subtitle": "Exploring browser-based visual cues during online classes.",
    "desc": "A Chrome extension uses visual cues to estimate student engagement during online classes.",
    "role": "Browser extension",
    "timeline": "TensorFlow.js",
    "platform": "Chrome",
    "device": "laptop",
    "gallery": [
      "./focus.svg"
    ],
    "problem": "Visual cues can change quickly during an online class. This project explores what a browser can infer from those changes.",
    "approach": [
      "Read visual cues in the browser.",
      "Run the computer vision model with TensorFlow.js.",
      "Present the resulting estimate during the session."
    ],
    "outcome": "The extension brings real-time inference into a browser workflow.",
    "learning": "Looking away can mean taking notes. A visual cue alone cannot establish attention.",
    "color": "#EBD9FB",
    "repo": "",
    "demo": ""
  },
  {
    "id": "blockchainbank",
    "num": "05",
    "name": "BlockchainBank",
    "short": "BlockchainBank",
    "tag": "Mobile banking",
    "eyebrow": "Mobile banking",
    "subtitle": "Deposits, transfers and balance checks from a mobile wallet.",
    "desc": "I built a React Native banking app with MetaMask and Ethereum smart contracts during my internship at Marma Fintech.",
    "role": "Internship",
    "timeline": "React Native · Solidity",
    "platform": "Mobile",
    "device": "laptop",
    "gallery": [
      "./bank.svg"
    ],
    "problem": "A mobile banking screen needs to connect a user’s wallet to contract operations while keeping the account interface straightforward.",
    "approach": [
      "Connect the React Native client to a Node.js and Express.js API backed by MongoDB.",
      "Integrate MetaMask for wallet interactions.",
      "Write and deploy Solidity contracts using Remix IDE."
    ],
    "outcome": "The app supports deposits, withdrawals, transfers and balance checks.",
    "learning": "The mobile interface and the contract each play a distinct role in a transaction.",
    "color": "#FCEFB4",
    "repo": "",
    "demo": ""
  }
];
export const EMAIL = 'Mohammedtaabisha@gmail.com';
export const MAIL = 'mailto:' + EMAIL;
export const LINKEDIN = 'https://www.linkedin.com/in/mohammed-taabish/';
