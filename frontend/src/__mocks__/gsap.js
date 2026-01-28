// Mock GSAP for testing environments
// This prevents GSAP from trying to manipulate the DOM in JSDOM

const mockTween = {
  to: jest.fn().mockReturnThis(),
  from: jest.fn().mockReturnThis(),
  fromTo: jest.fn().mockReturnThis(),
  kill: jest.fn().mockReturnThis(),
  play: jest.fn().mockReturnThis(),
  pause: jest.fn().mockReturnThis(),
  reverse: jest.fn().mockReturnThis(),
  restart: jest.fn().mockReturnThis(),
  time: jest.fn().mockReturnThis(),
  progress: jest.fn().mockReturnThis(),
  duration: jest.fn().mockReturnThis(),
  ease: jest.fn().mockReturnThis(),
  delay: jest.fn().mockReturnThis(),
  repeat: jest.fn().mockReturnThis(),
  yoyo: jest.fn().mockReturnThis(),
  onStart: jest.fn().mockReturnThis(),
  onUpdate: jest.fn().mockReturnThis(),
  onComplete: jest.fn().mockReturnThis(),
  onReverseComplete: jest.fn().mockReturnThis(),
};

const mockTimeline = {
  to: jest.fn().mockReturnThis(),
  from: jest.fn().mockReturnThis(),
  fromTo: jest.fn().mockReturnThis(),
  kill: jest.fn().mockReturnThis(),
  play: jest.fn().mockReturnThis(),
  pause: jest.fn().mockReturnThis(),
  reverse: jest.fn().mockReturnThis(),
  restart: jest.fn().mockReturnThis(),
  time: jest.fn().mockReturnThis(),
  progress: jest.fn().mockReturnThis(),
  duration: jest.fn().mockReturnThis(),
  ease: jest.fn().mockReturnThis(),
  delay: jest.fn().mockReturnThis(),
  repeat: jest.fn().mockReturnThis(),
  yoyo: jest.fn().mockReturnThis(),
  add: jest.fn().mockReturnThis(),
  addLabel: jest.fn().mockReturnThis(),
  clear: jest.fn().mockReturnThis(),
  seek: jest.fn().mockReturnThis(),
  onStart: jest.fn().mockReturnThis(),
  onUpdate: jest.fn().mockReturnThis(),
  onComplete: jest.fn().mockReturnThis(),
  onReverseComplete: jest.fn().mockReturnThis(),
};

// Mock the main gsap object
const gsapMock = {
  to: jest.fn(() => mockTween),
  from: jest.fn(() => mockTween),
  fromTo: jest.fn(() => mockTween),
  set: jest.fn(() => mockTween),
  killTweensOf: jest.fn(),
  isTweening: jest.fn(() => false),
  getTweensOf: jest.fn(() => []),
  timeline: jest.fn(() => mockTimeline),
  delayedCall: jest.fn(() => mockTween),
  ticker: {
    add: jest.fn(),
    remove: jest.fn(),
    fps: 60,
    time: 0,
  },
  defaults: jest.fn(),
  config: jest.fn(),
  registerPlugin: jest.fn(),
  plugins: {},
  utils: {
    checkPrefix: jest.fn(() => ''),
    clamp: jest.fn((value, min, max) => Math.min(Math.max(value, min), max)),
    distribute: jest.fn(() => []),
    getUnit: jest.fn(() => ''),
    interpolate: jest.fn(() => () => 0),
    mapRange: jest.fn(() => 0),
    normalize: jest.fn(() => 0),
    pipe: jest.fn(() => () => 0),
    random: jest.fn(() => 0),
    snap: jest.fn(() => 0),
    splitColor: jest.fn(() => ({ r: 0, g: 0, b: 0, a: 1 })),
    toArray: jest.fn(() => []),
    unitize: jest.fn(() => () => 0),
  },
  ease: {
    Power0: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Power1: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Power2: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Power3: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Power4: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Linear: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Sine: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Expo: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Circ: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Elastic: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Back: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Bounce: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    Stepped: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    RoughEase: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    SlowMo: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
    ExpoScaleEase: { in: jest.fn(), out: jest.fn(), inOut: jest.fn() },
  },
  globalTimeline: mockTimeline,
};

// Mock the @gsap/react package
const gsapReactMock = {
  useGSAP: jest.fn(() => {
    // Return a cleanup function
    return jest.fn();
  }),
};

module.exports = gsapMock;
module.exports.default = gsapMock;
module.exports.gsap = gsapMock;

// Export the React package mock separately
module.exports.gsapReact = gsapReactMock;
