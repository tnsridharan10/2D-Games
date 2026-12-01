(() => {
  'use strict';

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const startScreen = document.getElementById('start-screen');
  const instructionsScreen = document.getElementById('instructions-screen');
  const resultScreen = document.getElementById('result-screen');
  const completionScreen = document.getElementById('completion-screen');
  const nextChapterScreen = document.getElementById('next-chapter-screen');
  const levelThreeScreen = document.getElementById('level3-screen');
  const levelFourScreen = document.getElementById('level4-screen');
  const levelFiveScreen = document.getElementById('level5-screen');
  const hud = document.getElementById('hud');
  const chapterLabel = document.getElementById('chapter-label');
  const chapterNumber = document.getElementById('chapter-number');
  const chapterName = document.getElementById('chapter-name');
  const roomCaption = document.getElementById('room-caption');
  const controlsCaption = document.getElementById('controls-caption');
  const collectibleLabel = document.getElementById('collectible-label');
  const scoreValue = document.getElementById('score-value');
  const healthIcons = document.getElementById('health-icons');
  const checkpointStatus = document.getElementById('checkpoint-status');
  const shadowStatus = document.getElementById('shadow-status');
  const secondaryShadowStatus = document.getElementById('secondary-shadow-status');
  const shadowMasterHud = document.getElementById('shadow-master-hud');
  const shadowMasterHealthBar = document.getElementById('shadow-master-health-bar');
  const shadowMasterHealthValue = document.getElementById('shadow-master-health-value');
  const shadowMasterPhase = document.getElementById('shadow-master-phase');
  const thermalStatus = document.getElementById('thermal-status');
  const environmentStatus = document.getElementById('environment-status');
  const floorStatus = document.getElementById('floor-status');
  const escapeStatus = document.getElementById('escape-status');
  const levelTimerLabel = document.getElementById('level-timer-label');
  const levelTimerValue = document.getElementById('level-timer');
  const toast = document.getElementById('toast');
  const syncValue = document.getElementById('sync-value');
  const syncTotal = document.getElementById('sync-total');
  const syncMeter = document.getElementById('sync-meter');
  const relayValue = document.getElementById('relay-value');
  const relayTotal = document.getElementById('relay-total');
  const relayMeter = document.getElementById('relay-meter');
  const scoreTotal = document.getElementById('score-total');
  const beatIndicator = document.getElementById('beat-indicator');
  const beatRing = document.getElementById('beat-ring');
  const beatCountdown = document.getElementById('beat-countdown');
  const beatCaption = document.getElementById('beat-caption');
  const relayWindow = document.getElementById('relay-window');
  const relayCountdown = document.getElementById('relay-countdown');
  const relaySequence = document.getElementById('relay-sequence');
  const lapIndicators = document.getElementById('lap-indicators');
  const completionScore = document.getElementById('completion-score');
  const completionLevels = document.getElementById('completion-levels');
  const completionPhases = document.getElementById('completion-phases');
  const completionTime = document.getElementById('completion-time');
  const completionPerformance = document.getElementById('completion-performance');
  const completionSaveStatus = document.getElementById('completion-save-status');
  const W = canvas.width;
  const H = canvas.height;
  const BEAT_INTERVAL_MS = 800;
  const LEVEL_FOUR_BEAT_INTERVAL_MS = 720;
  const PERFECT_WINDOW_MS = 80;
  const GOOD_WINDOW_MS = 190;
  const LEVEL_FOUR_PERFECT_WINDOW_MS = 55;
  const LEVEL_FOUR_GOOD_WINDOW_MS = 135;
  const LEVEL_FIVE_BEAT_PATTERN_MS = [520, 680, 480, 760, 560];
  const LEVEL_FIVE_PERFECT_WINDOW_MS = 32;
  const LEVEL_FIVE_GOOD_WINDOW_MS = 92;
  const LEVEL_TWO_RELAY_WINDOW_MS = 45000;
  const LEVEL_FOUR_RELAY_WINDOW_MS = 40000;
  const LEVEL_FIVE_RELAY_WINDOW_MS = 55000;
  const LEVEL_FOUR_ESCAPE_WINDOW_MS = 30000;
  const LEVEL_FIVE_ESCAPE_WINDOW_MS = 25000;
  const LEVEL_TWO_TIME_LIMIT_MS = 180000;
  const LEVEL_THREE_TIME_LIMIT_MS = 240000;
  const LEVEL_FOUR_TIME_LIMIT_MS = 240000;
  const LEVEL_FIVE_TIME_LIMIT_MS = 300000;
  const THERMAL_CRACK_CYCLE_SECONDS = 7;
  const THERMAL_CRACK_WARNING_SECONDS = 2.2;
  const THERMAL_CRACK_ACTIVE_SECONDS = 2.5;
  const GAME_COMPLETION_STORAGE_KEY = 'chronicles-of-the-kiln-completion';
  const keys = new Set();
  const levelOneWalls = [
    { x: 0, y: 0, w: W, h: 34 },
    { x: 0, y: H - 28, w: 450, h: 28 }, { x: 510, y: H - 28, w: W - 510, h: 28 },
    { x: 0, y: 0, w: 28, h: H }, { x: W - 28, y: 0, w: 28, h: H }
  ];
  const levelOneObstacles = [
    { x: 83, y: 154, w: 104, h: 101, kind: 'furnace' },
    { x: 773, y: 154, w: 104, h: 101, kind: 'furnace' },
    { x: 274, y: 173, w: 90, h: 58, kind: 'table' },
    { x: 596, y: 173, w: 90, h: 58, kind: 'table' },
    { x: 212, y: 380, w: 72, h: 57, kind: 'pot' },
    { x: 676, y: 380, w: 72, h: 57, kind: 'pot' },
    { x: 442, y: 122, w: 76, h: 52, kind: 'pillar' },
    { x: 442, y: 420, w: 76, h: 50, kind: 'pillar' },
    { x: 125, y: 330, w: 44, h: 39, kind: 'pot' },
    { x: 791, y: 330, w: 44, h: 39, kind: 'pot' }
  ];
  const levelOneHeatZones = [
    { x: 94, y: 262, w: 82, h: 48 }, { x: 784, y: 262, w: 82, h: 48 }
  ];
  const levelOneSeals = [
    { x: 231, y: 290, collected: false }, { x: 480, y: 255, collected: false },
    { x: 729, y: 290, collected: false }, { x: 353, y: 475, collected: false },
    { x: 607, y: 475, collected: false }
  ];
  const levelOneNodes = [
    { x: 420, y: 336, label: 'LEFT', accent: '#e98b50', speed: 1.25, offset: 0, markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 540, y: 336, label: 'RIGHT', accent: '#83bda4', speed: -0.92, offset: 1.2, markedAngle: null, synchronized: false, feedbackUntil: 0 }
  ];
  const levelOneRelays = [
    { x: 300, y: 304, label: 'I', phaseOffsetMs: 0, accent: '#e98b50', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 660, y: 304, label: 'II', phaseOffsetMs: BEAT_INTERVAL_MS / 2, accent: '#83bda4', synchronized: false, feedbackUntil: 0, activatedAt: 0 }
  ];
  const levelOneExit = { x: 480, y: 542, collider: { x: 450, y: 509, w: 60, h: 63 } };
  const levelTwoWalls = [
    { x: 0, y: 0, w: 450, h: 34 }, { x: 510, y: 0, w: W - 510, h: 34 },
    { x: 0, y: H - 28, w: W, h: 28 },
    { x: 0, y: 0, w: 28, h: H }, { x: W - 28, y: 0, w: 28, h: H }
  ];
  const levelTwoObstacles = [
    { x: 65, y: 102, w: 92, h: 112, kind: 'furnace' },
    { x: 250, y: 120, w: 84, h: 54, kind: 'table' },
    { x: 407, y: 174, w: 146, h: 48, kind: 'pillar' },
    { x: 704, y: 114, w: 98, h: 116, kind: 'furnace' },
    { x: 156, y: 266, w: 54, h: 48, kind: 'pot' },
    { x: 330, y: 378, w: 92, h: 102, kind: 'furnace' },
    { x: 610, y: 372, w: 68, h: 70, kind: 'pillar' },
    { x: 758, y: 354, w: 84, h: 64, kind: 'table' },
    { x: 250, y: 490, w: 84, h: 54, kind: 'table' },
    { x: 650, y: 490, w: 84, h: 54, kind: 'table' }
  ];
  const levelTwoHeatZones = [
    { x: 72, y: 218, w: 62, h: 42 }
  ];
  const levelTwoThermalCracks = [
    { x: 180, y: 278, w: 88, h: 20, offset: 0.15 },
    { x: 342, y: 242, w: 96, h: 20, offset: 0.48 },
    { x: 522, y: 242, w: 96, h: 20, offset: 0.82 },
    { x: 694, y: 278, w: 88, h: 20, offset: 1.16 },
    { x: 228, y: 424, w: 96, h: 20, offset: 1.5 },
    { x: 458, y: 458, w: 104, h: 20, offset: 1.84 },
    { x: 682, y: 424, w: 96, h: 20, offset: 2.18 }
  ];
  const levelTwoSeals = [
    { x: 230, y: 246, collected: false }, { x: 480, y: 94, collected: false },
    { x: 736, y: 258, collected: false }, { x: 360, y: 524, collected: false },
    { x: 600, y: 524, collected: false }
  ];
  const levelTwoNodes = [
    { x: 394, y: 300, label: 'NORTH', accent: '#ffd36e', speed: 1.42, offset: 0, phaseOffsetMs: 0, markedAngle: null, synchronized: false, feedbackUntil: 0, syncGrade: null },
    { x: 480, y: 300, label: 'CORE', accent: '#ff9258', speed: -1.12, offset: 1.1, phaseOffsetMs: BEAT_INTERVAL_MS / 3, markedAngle: null, synchronized: false, feedbackUntil: 0, syncGrade: null },
    { x: 566, y: 300, label: 'SOUTH', accent: '#a7d6a0', speed: .94, offset: 2.2, phaseOffsetMs: BEAT_INTERVAL_MS * 2 / 3, markedAngle: null, synchronized: false, feedbackUntil: 0, syncGrade: null }
  ];
  const levelTwoRelays = [
    { x: 240, y: 330, label: 'I', phaseOffsetMs: 0, accent: '#ffd36e', synchronized: false, feedbackUntil: 0, activatedAt: 0, syncGrade: null },
    { x: 480, y: 366, label: 'II', phaseOffsetMs: BEAT_INTERVAL_MS / 3, accent: '#ff9258', synchronized: false, feedbackUntil: 0, activatedAt: 0, syncGrade: null },
    { x: 720, y: 330, label: 'III', phaseOffsetMs: BEAT_INTERVAL_MS * 2 / 3, accent: '#a7d6a0', synchronized: false, feedbackUntil: 0, activatedAt: 0, syncGrade: null }
  ];
  const levelTwoExit = { x: 480, y: 56, collider: { x: 450, y: 28, w: 60, h: 62 } };
  const levelThreeWalls = levelTwoWalls;
  const levelThreeObstacles = [
    { x: 78, y: 130, w: 92, h: 88, kind: 'pillar' },
    { x: 790, y: 130, w: 92, h: 88, kind: 'pillar' },
    { x: 216, y: 378, w: 78, h: 58, kind: 'table' },
    { x: 666, y: 378, w: 78, h: 58, kind: 'table' }
  ];
  const levelThreeHeatZones = [];
  const levelThreeThermalCracks = [
    {
      label: 'WEST SWEEP',
      orientation: 'horizontal',
      width: 104,
      height: 16,
      path: [{ x: 190, y: 270 }, { x: 364, y: 270 }],
      segmentSeconds: 2.2,
      pathOffset: .3,
      startDelay: 0
    },
    {
      label: 'VERTICAL SURGE',
      orientation: 'vertical',
      width: 16,
      height: 96,
      path: [{ x: 600, y: 230 }, { x: 600, y: 345 }],
      segmentSeconds: 2,
      pathOffset: 1.1,
      startDelay: 2.5
    },
    {
      label: 'LOWER ZIGZAG',
      orientation: 'horizontal',
      width: 112,
      height: 16,
      path: [{ x: 340, y: 468 }, { x: 485, y: 468 }, { x: 550, y: 515 }, { x: 415, y: 515 }],
      segmentSeconds: 1.5,
      pathOffset: .8,
      startDelay: 5
    }
  ];
  const levelThreeSeals = [
    { x: 230, y: 246, collected: false }, { x: 480, y: 94, collected: false },
    { x: 736, y: 258, collected: false }, { x: 360, y: 524, collected: false },
    { x: 600, y: 524, collected: false }
  ];
  const levelThreeNodes = [
    { x: 394, y: 300, label: 'NORTH', accent: '#c4a4ec', speed: 1.42, offset: 0, phaseOffsetMs: 0, markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 480, y: 300, label: 'CORE', accent: '#a98add', speed: -1.12, offset: 1.1, phaseOffsetMs: BEAT_INTERVAL_MS / 3, markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 566, y: 300, label: 'SOUTH', accent: '#d8b8ff', speed: .94, offset: 2.2, phaseOffsetMs: BEAT_INTERVAL_MS * 2 / 3, markedAngle: null, synchronized: false, feedbackUntil: 0 }
  ];
  const levelThreeRelays = [
    { x: 240, y: 330, label: 'I', phaseOffsetMs: 0, accent: '#c4a4ec', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 480, y: 366, label: 'II', phaseOffsetMs: BEAT_INTERVAL_MS / 3, accent: '#a98add', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 720, y: 330, label: 'III', phaseOffsetMs: BEAT_INTERVAL_MS * 2 / 3, accent: '#d8b8ff', synchronized: false, feedbackUntil: 0, activatedAt: 0 }
  ];
  const levelThreeExit = levelTwoExit;
  const levelFourWalls = levelTwoWalls;
  const levelFourObstacles = [
    { x: 86, y: 136, w: 86, h: 86, kind: 'gear' },
    { x: 788, y: 136, w: 86, h: 86, kind: 'gear' },
    { x: 154, y: 386, w: 86, h: 86, kind: 'gear' },
    { x: 720, y: 386, w: 86, h: 86, kind: 'gear' },
    { x: 408, y: 190, w: 144, h: 72, kind: 'gear' }
  ];
  const LEVEL_FOUR_THERMAL_PATTERN_SECONDS = 30;
  const LEVEL_FOUR_PATTERN_WARNING_SECONDS = 2.5;
  const LEVEL_FOUR_TILE_CYCLE_SECONDS = 18;
  const LEVEL_FOUR_TILE_WARNING_SECONDS = 2.8;
  const LEVEL_FOUR_TILE_COLLAPSE_SECONDS = 3.2;
  const LEVEL_FOUR_OBSTACLE_CYCLE_SECONDS = 14;
  const LEVEL_FOUR_OBSTACLE_WARNING_SECONDS = 2.5;
  const LEVEL_FOUR_OBSTACLE_ACTIVE_SECONDS = 5.5;
  const levelFourThermalPatternNames = ['ESCAPEMENT', 'CROSSFEED', 'BACKPRESSURE'];
  const levelFourSafeZones = [
    { x: 44, y: 242, w: 70, h: 308, label: 'WEST BYPASS' },
    { x: 846, y: 242, w: 70, h: 308, label: 'EAST BYPASS' }
  ];
  const levelFourThermalCracks = [
    {
      label: 'WEST ESCAPEMENT',
      orientation: 'horizontal',
      width: 118,
      height: 16,
      path: [{ x: 214, y: 300 }, { x: 382, y: 300 }],
      patternPaths: [
        [{ x: 214, y: 300 }, { x: 382, y: 300 }],
        [{ x: 226, y: 344 }, { x: 398, y: 344 }],
        [{ x: 210, y: 270 }, { x: 374, y: 270 }]
      ],
      segmentSeconds: 1.8,
      pathOffset: .2,
      startDelay: 0
    },
    {
      label: 'VERTICAL PISTON',
      orientation: 'vertical',
      width: 16,
      height: 108,
      path: [{ x: 600, y: 270 }, { x: 600, y: 414 }],
      patternPaths: [
        [{ x: 600, y: 270 }, { x: 600, y: 414 }],
        [{ x: 648, y: 268 }, { x: 648, y: 414 }],
        [{ x: 556, y: 268 }, { x: 556, y: 408 }]
      ],
      segmentSeconds: 1.7,
      pathOffset: .9,
      startDelay: 1.8
    },
    {
      label: 'LOWER GEARLINE',
      orientation: 'horizontal',
      width: 126,
      height: 16,
      path: [{ x: 330, y: 482 }, { x: 500, y: 482 }, { x: 552, y: 516 }, { x: 402, y: 516 }],
      patternPaths: [
        [{ x: 330, y: 482 }, { x: 500, y: 482 }, { x: 552, y: 516 }, { x: 402, y: 516 }],
        [{ x: 300, y: 470 }, { x: 470, y: 470 }, { x: 520, y: 500 }, { x: 372, y: 500 }],
        [{ x: 380, y: 520 }, { x: 545, y: 520 }, { x: 590, y: 490 }, { x: 430, y: 490 }]
      ],
      segmentSeconds: 1.25,
      pathOffset: .6,
      startDelay: 4.6
    },
    {
      label: 'EAST CROSSBEAM',
      orientation: 'horizontal',
      width: 108,
      height: 16,
      path: [{ x: 606, y: 228 }, { x: 770, y: 228 }],
      patternPaths: [
        [{ x: 606, y: 228 }, { x: 770, y: 228 }],
        [{ x: 594, y: 260 }, { x: 760, y: 260 }],
        [{ x: 630, y: 284 }, { x: 782, y: 284 }]
      ],
      segmentSeconds: 1.6,
      pathOffset: 1.2,
      startDelay: 6.8
    }
  ];
  const levelFourCollapsingTiles = [
    { x: 242, y: 354, w: 62, h: 48, startDelay: 12, cycleSeconds: 18 },
    { x: 350, y: 362, w: 62, h: 48, startDelay: 19, cycleSeconds: 18 },
    { x: 575, y: 354, w: 62, h: 48, startDelay: 26, cycleSeconds: 17 },
    { x: 680, y: 356, w: 62, h: 48, startDelay: 33, cycleSeconds: 17 },
    { x: 292, y: 490, w: 62, h: 48, startDelay: 40, cycleSeconds: 16 },
    { x: 470, y: 490, w: 62, h: 48, startDelay: 47, cycleSeconds: 16 },
    { x: 646, y: 490, w: 62, h: 48, startDelay: 54, cycleSeconds: 15 }
  ];
  const levelFourMovingObstacles = [
    {
      label: 'SLIDE HAMMER',
      kind: 'hammer',
      width: 54,
      height: 22,
      unlockTime: 0,
      path: [{ x: 254, y: 356 }, { x: 390, y: 356 }]
    },
    {
      label: 'PISTON RAM',
      kind: 'piston',
      width: 34,
      height: 44,
      unlockTime: 42,
      path: [{ x: 574, y: 274 }, { x: 574, y: 388 }]
    }
  ];
  const levelFourSeals = [
    { x: 220, y: 108, collected: false },
    { x: 740, y: 108, collected: false },
    { x: 180, y: 510, collected: false },
    { x: 780, y: 510, collected: false },
    { x: 480, y: 96, collected: false }
  ];
  const levelFourNodes = [
    { x: 300, y: 300, label: 'I', speed: 1.12, offset: 0, phaseOffsetMs: 0, accent: '#e4b46e', markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 420, y: 300, label: 'II', speed: -1.31, offset: .8, phaseOffsetMs: LEVEL_FOUR_BEAT_INTERVAL_MS / 4, accent: '#a8c6c7', markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 540, y: 300, label: 'III', speed: .93, offset: 1.6, phaseOffsetMs: LEVEL_FOUR_BEAT_INTERVAL_MS / 2, accent: '#d49b71', markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 660, y: 300, label: 'IV', speed: -1.04, offset: 2.4, phaseOffsetMs: LEVEL_FOUR_BEAT_INTERVAL_MS * 3 / 4, accent: '#b5c78c', markedAngle: null, synchronized: false, feedbackUntil: 0 }
  ];
  const levelFourRelays = [
    { x: 160, y: 322, label: 'I', phaseOffsetMs: 0, accent: '#e4b46e', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 362, y: 440, label: 'II', phaseOffsetMs: LEVEL_FOUR_BEAT_INTERVAL_MS / 4, accent: '#a8c6c7', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 598, y: 440, label: 'III', phaseOffsetMs: LEVEL_FOUR_BEAT_INTERVAL_MS / 2, accent: '#d49b71', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 800, y: 322, label: 'IV', phaseOffsetMs: LEVEL_FOUR_BEAT_INTERVAL_MS * 3 / 4, accent: '#b5c78c', synchronized: false, feedbackUntil: 0, activatedAt: 0 }
  ];
  const levelFourExit = levelTwoExit;
  const levelFiveWalls = levelFourWalls;
  const levelFiveObstacles = levelFourObstacles;
  const levelFiveSafeZones = [
    { x: 44, y: 242, w: 70, h: 308, label: 'WEST REFUGE' },
    { x: 846, y: 242, w: 70, h: 308, label: 'EAST REFUGE' }
  ];
  const levelFiveThermalPatternNames = ['CRUCIBLE', 'VITRIFICATION', 'LAST TEMPER'];
  const levelFiveThermalCracks = [
    ...levelFourThermalCracks,
    {
      label: 'CROWN FLARE',
      orientation: 'horizontal',
      width: 116,
      height: 16,
      path: [{ x: 286, y: 164 }, { x: 674, y: 164 }],
      patternPaths: [
        [{ x: 286, y: 164 }, { x: 674, y: 164 }],
        [{ x: 306, y: 174 }, { x: 654, y: 174 }],
        [{ x: 266, y: 154 }, { x: 694, y: 154 }]
      ],
      segmentSeconds: 1.65,
      pathOffset: 1.7,
      startDelay: 8.5
    },
    {
      label: 'SOUTH TEMPER',
      orientation: 'horizontal',
      width: 122,
      height: 16,
      path: [{ x: 328, y: 408 }, { x: 632, y: 408 }],
      patternPaths: [
        [{ x: 328, y: 408 }, { x: 632, y: 408 }],
        [{ x: 348, y: 424 }, { x: 612, y: 424 }],
        [{ x: 308, y: 392 }, { x: 652, y: 392 }]
      ],
      segmentSeconds: 1.5,
      pathOffset: 2.4,
      startDelay: 12
    }
  ];
  const levelFiveCollapsingTiles = [
    ...levelFourCollapsingTiles,
    { x: 382, y: 292, w: 58, h: 46, startDelay: 62, cycleSeconds: 15 },
    { x: 520, y: 292, w: 58, h: 46, startDelay: 72, cycleSeconds: 14 },
    { x: 450, y: 414, w: 60, h: 46, startDelay: 82, cycleSeconds: 14 }
  ];
  const levelFiveMovingObstacles = [
    ...levelFourMovingObstacles,
    {
      label: 'CROWN HAMMER',
      kind: 'hammer',
      width: 66,
      height: 20,
      unlockTime: 72,
      path: [{ x: 296, y: 430 }, { x: 664, y: 430 }]
    },
    {
      label: 'CRUCIBLE RAM',
      kind: 'piston',
      width: 38,
      height: 48,
      unlockTime: 118,
      path: [{ x: 480, y: 276 }, { x: 480, y: 402 }]
    }
  ];
  const levelFiveSeals = [
    { x: 220, y: 108, collected: false },
    { x: 740, y: 108, collected: false },
    { x: 180, y: 510, collected: false },
    { x: 780, y: 510, collected: false },
    { x: 480, y: 96, collected: false }
  ];
  const levelFiveNodes = [
    { x: 300, y: 300, label: 'I', speed: 1.34, offset: 0, phaseOffsetMs: 0, accent: '#ffb35c', markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 382, y: 220, label: 'II', speed: -1.47, offset: .7, phaseOffsetMs: 120, accent: '#90e0d0', markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 578, y: 220, label: 'III', speed: 1.18, offset: 1.4, phaseOffsetMs: 240, accent: '#f37b5e', markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 660, y: 300, label: 'IV', speed: -1.28, offset: 2.1, phaseOffsetMs: 360, accent: '#c2d27b', markedAngle: null, synchronized: false, feedbackUntil: 0 },
    { x: 480, y: 360, label: 'V', speed: 1.55, offset: 2.8, phaseOffsetMs: 480, accent: '#c7a6f4', markedAngle: null, synchronized: false, feedbackUntil: 0 }
  ];
  const levelFiveRelays = [
    { x: 160, y: 322, label: 'I', phaseOffsetMs: 0, accent: '#ffb35c', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 300, y: 440, label: 'II', phaseOffsetMs: 120, accent: '#90e0d0', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 480, y: 480, label: 'III', phaseOffsetMs: 240, accent: '#f37b5e', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 660, y: 440, label: 'IV', phaseOffsetMs: 360, accent: '#c2d27b', synchronized: false, feedbackUntil: 0, activatedAt: 0 },
    { x: 800, y: 322, label: 'V', phaseOffsetMs: 480, accent: '#c7a6f4', synchronized: false, feedbackUntil: 0, activatedAt: 0 }
  ];
  const levelFiveExit = levelTwoExit;
  const SHADOW_TUTORIAL_SECONDS = 10;
  const SHADOW_TRAIL_DELAY_SECONDS = 3;
  const SECONDARY_SHADOW_TRAIL_DELAY_SECONDS = 5;
  const SHADOW_MASTER_WAKE_SECONDS = 22;
  const SHADOW_TRAIL_VISUAL_SECONDS = 1.2;
  const SHADOW_WARNING_DISTANCE = 190;
  const SHADOW_COLLISION_DISTANCE = 23;
  const SHADOW_MASTER_MAX_HEALTH = 10;
  const SHADOW_MASTER_BODY_COLLISION_RADIUS = 30;
  const SHADOW_MASTER_ATTACK_PATTERNS = ['CROWN PULSE', 'ECHO SWEEP', 'TRIAD NOVA'];
  const SHADOW_MASTER_ATTACK_WARNING_SECONDS = 1.25;
  const SHADOW_MASTER_ATTACK_SECONDS = 1.15;
  const SHADOW_MASTER_CYCLE_SECONDS = [10.5, 8.25, 6.6];
  const SHADOW_MASTER_EXPOSED_SECONDS = [4.5, 3.4, 2.7];

  let level = 1;
  let walls = levelOneWalls;
  let obstacles = levelOneObstacles;
  let heatZones = levelOneHeatZones;
  let seals = levelOneSeals;
  let chronographNodes = levelOneNodes;
  let relays = levelOneRelays;
  let kilnExit = levelOneExit;

  const player = { x: 480, y: 336, w: 25, h: 29, speed: 200, health: 3, maxHealth: 3, score: 0, invulnerable: 0, facing: 1, walk: 0, walking: false };
  const shadow = { x: 480, y: 78, facing: 1 };
  const secondaryShadow = { x: 480, y: 78, facing: 1 };
  const shadowMaster = {
    health: SHADOW_MASTER_MAX_HEALTH,
    damageFlashUntil: 0,
    defeatedAt: 0
  };
  const shadowTrail = [];
  const secondaryShadowTrail = [];
  let mode = 'title';
  let lastTime = 0;
  let elapsed = 0;
  let thermalHazardTime = 0;
  let shadowTime = 0;
  let toastTimer = 0;
  let damageTimer = 0;
  let audioContext;
  let beatEpoch = 0;
  let gamePhase = 'seals';
  let exitUnlocked = false;
  let relayDeadlineMs = 0;
  let escapeDeadlineMs = 0;
  let levelDeadlineMs = 0;
  let levelCheckpoint = null;
  let runStats = createRunStats();

  function createRunStats() {
    return {
      totalScore: 0,
      completedLevels: [],
      completedPhases: [],
      perfectSyncs: 0,
      goodSyncs: 0,
      missedSyncs: 0,
      damageTaken: 0,
      playTimeSeconds: 0
    };
  }

  function recordCompletedPhase(phaseName) {
    const phaseKey = `${level}:${phaseName}`;
    if (!runStats.completedPhases.includes(phaseKey)) runStats.completedPhases.push(phaseKey);
  }

  function recordSyncGrade(grade) {
    if (grade === 'PERFECT') runStats.perfectSyncs += 1;
    else if (grade === 'GOOD') runStats.goodSyncs += 1;
    else if (grade === 'MISSED') runStats.missedSyncs += 1;
  }

  function formatRunTime(seconds) {
    const totalSeconds = Math.floor(seconds);
    return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`;
  }

  function saveCompletedGame(record) {
    try {
      window.localStorage.setItem(GAME_COMPLETION_STORAGE_KEY, JSON.stringify(record));
      return 'FINAL PROGRESS SAVED IN THIS BROWSER';
    } catch (error) {
      console.error('Unable to save the completed game to localStorage.', error);
      return 'SAVE FAILED · BROWSER STORAGE IS UNAVAILABLE';
    }
  }

  function getBeatIntervalMs() {
    return level === 5 ? LEVEL_FIVE_BEAT_PATTERN_MS[0]
      : level === 4 ? LEVEL_FOUR_BEAT_INTERVAL_MS : BEAT_INTERVAL_MS;
  }

  function getPerfectWindowMs() {
    return level === 5 ? LEVEL_FIVE_PERFECT_WINDOW_MS
      : level === 4 ? LEVEL_FOUR_PERFECT_WINDOW_MS : PERFECT_WINDOW_MS;
  }

  function getGoodWindowMs() {
    return level === 5 ? LEVEL_FIVE_GOOD_WINDOW_MS
      : level === 4 ? LEVEL_FOUR_GOOD_WINDOW_MS : GOOD_WINDOW_MS;
  }

  function getRelayWindowMs() {
    return level === 5 ? LEVEL_FIVE_RELAY_WINDOW_MS
      : level === 4 ? LEVEL_FOUR_RELAY_WINDOW_MS : LEVEL_TWO_RELAY_WINDOW_MS;
  }

  function getEscapeWindowMs() {
    return level === 5 ? LEVEL_FIVE_ESCAPE_WINDOW_MS : LEVEL_FOUR_ESCAPE_WINDOW_MS;
  }

  function getLevelTimeLimitMs() {
    if (level === 2) return LEVEL_TWO_TIME_LIMIT_MS;
    if (level === 3) return LEVEL_THREE_TIME_LIMIT_MS;
    if (level === 5) return LEVEL_FIVE_TIME_LIMIT_MS;
    return LEVEL_FOUR_TIME_LIMIT_MS;
  }

  function getMovingThermalCracks() {
    return level === 5 ? levelFiveThermalCracks
      : level === 4 ? levelFourThermalCracks : levelThreeThermalCracks;
  }

  function getBeatState(nowMs = performance.now(), phaseOffsetMs = 0) {
    const intervalMs = getBeatIntervalMs();
    if (level === 5) {
      const patternDurationMs = LEVEL_FIVE_BEAT_PATTERN_MS.reduce((total, duration) => total + duration, 0);
      if (beatEpoch === 0) {
        return { phaseMs: 0, deltaMs: 0, untilNextMs: intervalMs, pulse: 0, intervalMs, stepIndex: 0 };
      }
      const patternPosition = ((nowMs - beatEpoch - phaseOffsetMs) % patternDurationMs + patternDurationMs) % patternDurationMs;
      let stepIndex = 0;
      let stepStartMs = 0;
      while (stepIndex < LEVEL_FIVE_BEAT_PATTERN_MS.length - 1
        && patternPosition >= stepStartMs + LEVEL_FIVE_BEAT_PATTERN_MS[stepIndex]) {
        stepStartMs += LEVEL_FIVE_BEAT_PATTERN_MS[stepIndex];
        stepIndex += 1;
      }
      const stepIntervalMs = LEVEL_FIVE_BEAT_PATTERN_MS[stepIndex];
      const phaseMs = patternPosition - stepStartMs;
      const deltaMs = phaseMs <= stepIntervalMs / 2 ? phaseMs : phaseMs - stepIntervalMs;
      return {
        phaseMs,
        deltaMs,
        untilNextMs: stepIntervalMs - phaseMs,
        pulse: Math.exp(-phaseMs / 95),
        intervalMs: stepIntervalMs,
        stepIndex
      };
    }
    if (beatEpoch === 0) return { phaseMs: 0, deltaMs: 0, untilNextMs: intervalMs, pulse: 0, intervalMs, stepIndex: 0 };
    const phaseMs = ((nowMs - beatEpoch - phaseOffsetMs) % intervalMs + intervalMs) % intervalMs;
    const deltaMs = phaseMs <= intervalMs / 2 ? phaseMs : phaseMs - intervalMs;
    return {
      phaseMs,
      deltaMs,
      untilNextMs: intervalMs - phaseMs,
      pulse: Math.exp(-phaseMs / 105),
      intervalMs,
      stepIndex: 0
    };
  }

  function updateLapIndicators(nowMs) {
    lapIndicators.hidden = level < 4;
    if (level < 4) return;
    const lapCaption = lapIndicators.querySelector('.lap-caption');
    lapCaption.textContent = level === 5 ? 'FIVE INDEPENDENT LAP HANDS' : 'INDEPENDENT LAP HANDS';
    lapIndicators.setAttribute(
      'aria-label',
      `${level === 5 ? 'Five' : 'Four'} independent chronograph lap indicators`
    );
    lapIndicators.querySelectorAll('[data-lap-index]').forEach((indicator, index) => {
      const node = chronographNodes[index];
      indicator.hidden = !node;
      if (!node) return;
      const beat = getBeatState(nowMs, node.phaseOffsetMs);
      indicator.style.setProperty('--lap-angle', `${beat.phaseMs / beat.intervalMs * 360}deg`);
      indicator.classList.toggle('window-good', Math.abs(beat.deltaMs) <= getGoodWindowMs());
      indicator.classList.toggle('synced', node.synchronized);
      indicator.setAttribute('aria-label', `Lap ${node.label}: ${node.synchronized ? 'synchronized' : `${Math.round(beat.untilNextMs)} milliseconds to beat`}`);
    });
  }

  function updateBeatIndicator(nowMs) {
    updateLapIndicators(nowMs);
    if (mode !== 'playing') return;
    const pendingRelay = relays.find(relay => !relay.synchronized);
    const nearbyRelay = gamePhase === 'relays'
      ? level >= 2 ? pendingRelay : relays.find(relay => !relay.synchronized && Math.hypot(player.x - relay.x, player.y - relay.y) <= 42)
      : null;
    const nearbyNode = gamePhase === 'chronograph'
      ? chronographNodes.find(node => !node.synchronized && Math.hypot(player.x - node.x, player.y - node.y) <= 42)
      : null;
    const masterBeat = getBeatState(nowMs);
    const target = nearbyRelay || nearbyNode;
    const targetBeat = target ? getBeatState(nowMs, target.phaseOffsetMs || 0) : masterBeat;
    const distance = Math.abs(targetBeat.deltaMs);
    const beatDisplayMs = distance <= getGoodWindowMs() ? distance : targetBeat.untilNextMs;
    beatCountdown.textContent = (beatDisplayMs / 1000).toFixed(2);
    beatIndicator.classList.toggle('window-perfect', distance <= getPerfectWindowMs());
    beatIndicator.classList.toggle('window-good', distance > getPerfectWindowMs() && distance <= getGoodWindowMs());
    const timingLabel = distance <= getPerfectWindowMs()
      ? 'PERFECT WINDOW'
      : distance <= getGoodWindowMs() ? 'GOOD WINDOW' : 'NEXT BEAT';
    beatCaption.textContent = nearbyRelay
      ? `RELAY ${nearbyRelay.label} · ${timingLabel}`
      : nearbyNode && level >= 2 ? `NODE ${nearbyNode.label} · ${timingLabel}`
        : level === 5 ? `FIVE-LAP MASTER · STEP ${targetBeat.stepIndex + 1} · ${timingLabel}`
          : level === 4 ? `FOUR-LAP MASTER · ${timingLabel}` : timingLabel;
    beatRing.style.transform = `scale(${(1 + targetBeat.pulse * .18).toFixed(3)})`;
    beatRing.style.boxShadow = `0 0 ${8 + targetBeat.pulse * 20}px rgba(221, 145, 75, ${(0.16 + targetBeat.pulse * .56).toFixed(2)})`;
  }

  function updateRelayCountdown(nowMs) {
    if (level < 2 || mode !== 'playing' || gamePhase !== 'relays') return;
    const remainingMs = Math.max(0, relayDeadlineMs - nowMs);
    relayCountdown.textContent = (remainingMs / 1000).toFixed(1);
    relayWindow.classList.toggle('urgent', remainingMs <= 10000);
    if (remainingMs === 0) {
      finish(false, 'The relay window closed before the staggered sequence was complete. Try again.');
    }
  }

  function updateEscapeCountdown(nowMs) {
    if (level < 4 || mode !== 'playing' || gamePhase !== 'escape') return;
    const remainingMs = Math.max(0, escapeDeadlineMs - nowMs);
    const countdownLabel = level === 5 ? 'FINAL COUNTDOWN' : 'ESCAPE WINDOW';
    escapeStatus.textContent = `${countdownLabel} · ${(remainingMs / 1000).toFixed(1)}s`;
    escapeStatus.classList.toggle('urgent', remainingMs <= 10000);
    if (remainingMs === 0) {
      finish(false, `The ${level === 5 ? 'final kiln' : 'fortress'} escape window closed. Resume from the EXIT checkpoint and try again.`);
    }
  }

  function updateLevelTimer(nowMs) {
    if (level < 2 || mode !== 'playing') return;
    const remainingMs = Math.max(0, levelDeadlineMs - nowMs);
    const remainingSeconds = Math.ceil(remainingMs / 1000);
    levelTimerValue.textContent = `${Math.floor(remainingSeconds / 60)}:${String(remainingSeconds % 60).padStart(2, '0')}`;
    levelTimerValue.classList.toggle('urgent', remainingMs <= 30000);
    if (remainingMs === 0) {
      const reason = level === 5
        ? 'The Final Kiln timer expired. Resume from your latest checkpoint and try again.'
        : level === 4
        ? 'The Chronograph Fortress timer expired. Resume from your latest checkpoint and try again.'
        : level === 3
          ? 'The Shadow Chamber timer expired. Resume from your latest checkpoint and try again.'
          : 'The passage timer expired before you reached the kiln exit. Try again.';
      finish(false, reason);
    }
  }

  function getShadowTrailPosition(trail, targetTime) {
    if (!trail.length) return { x: player.x, y: player.y };
    if (targetTime <= trail[0].time) return trail[0];
    for (let index = 1; index < trail.length; index += 1) {
      const after = trail[index];
      if (targetTime > after.time) continue;
      const before = trail[index - 1];
      const span = after.time - before.time;
      const amount = span === 0 ? 1 : (targetTime - before.time) / span;
      return {
        x: before.x + (after.x - before.x) * amount,
        y: before.y + (after.y - before.y) * amount
      };
    }
    return trail[trail.length - 1];
  }

  function getShadowActivationSeconds() {
    return level === 5 ? SHADOW_MASTER_WAKE_SECONDS : SHADOW_TUTORIAL_SECONDS;
  }

  function updateShadow(dt) {
    if (level < 3) return;
    shadowTime += dt;
    shadowTrail.push({ time: shadowTime, x: player.x, y: player.y });
    const oldestTrailTime = shadowTime - SHADOW_TRAIL_DELAY_SECONDS - SHADOW_TRAIL_VISUAL_SECONDS;
    while (shadowTrail.length > 2 && shadowTrail[1].time < oldestTrailTime) {
      shadowTrail.shift();
    }

    const delayedPosition = getShadowTrailPosition(shadowTrail, shadowTime - SHADOW_TRAIL_DELAY_SECONDS);
    const previousX = shadow.x;
    shadow.x = Math.max(28 + player.w / 2, Math.min(W - 28 - player.w / 2, delayedPosition.x));
    shadow.y = Math.max(34 + player.h / 2, Math.min(H - 28 - player.h / 2, delayedPosition.y));
    if (Math.abs(shadow.x - previousX) > .01) shadow.facing = Math.sign(shadow.x - previousX);

    const shadowDistance = Math.hypot(player.x - shadow.x, player.y - shadow.y);
    const activationSeconds = getShadowActivationSeconds();
    const safeSeconds = Math.max(0, Math.ceil(activationSeconds - shadowTime));
    shadowStatus.textContent = level === 5
      ? shadowTime < activationSeconds
        ? `SHADOW MASTER · 3s REPLAY · ${safeSeconds}s SAFE`
        : shadowDistance <= SHADOW_WARNING_DISTANCE ? 'SHADOW MASTER · WARNING NEAR' : 'SHADOW MASTER · REPLAYING ROUTE'
      : level >= 4
      ? shadowTime < SHADOW_TUTORIAL_SECONDS
        ? `SHADOW I · 3s REPLAY · ${safeSeconds}s SAFE`
        : shadowDistance <= SHADOW_WARNING_DISTANCE ? 'SHADOW I · WARNING NEAR' : 'SHADOW I · TRACKING'
      : shadowTime < SHADOW_TUTORIAL_SECONDS
        ? `SHADOW TUTORIAL · ${safeSeconds}s SAFE`
        : shadowDistance <= SHADOW_WARNING_DISTANCE ? 'WARNING · SHADOW NEAR' : 'SHADOW TRACKING';
    shadowStatus.classList.toggle('urgent', shadowTime >= activationSeconds && shadowDistance <= SHADOW_WARNING_DISTANCE);

    if (level < 4) return;
    secondaryShadowTrail.push({ time: shadowTime, x: player.x, y: player.y });
    const secondaryOldestTrailTime = shadowTime - SECONDARY_SHADOW_TRAIL_DELAY_SECONDS - SHADOW_TRAIL_VISUAL_SECONDS;
    while (secondaryShadowTrail.length > 2 && secondaryShadowTrail[1].time < secondaryOldestTrailTime) {
      secondaryShadowTrail.shift();
    }

    const secondaryDelayedPosition = getShadowTrailPosition(
      secondaryShadowTrail,
      shadowTime - SECONDARY_SHADOW_TRAIL_DELAY_SECONDS
    );
    const previousSecondaryX = secondaryShadow.x;
    secondaryShadow.x = Math.max(28 + player.w / 2, Math.min(W - 28 - player.w / 2, secondaryDelayedPosition.x));
    secondaryShadow.y = Math.max(34 + player.h / 2, Math.min(H - 28 - player.h / 2, secondaryDelayedPosition.y));
    if (Math.abs(secondaryShadow.x - previousSecondaryX) > .01) {
      secondaryShadow.facing = Math.sign(secondaryShadow.x - previousSecondaryX);
    }

    const secondaryShadowDistance = Math.hypot(player.x - secondaryShadow.x, player.y - secondaryShadow.y);
    secondaryShadowStatus.textContent = shadowTime < activationSeconds
      ? `SHADOW II · 5s REPLAY · ${safeSeconds}s SAFE`
      : secondaryShadowDistance <= SHADOW_WARNING_DISTANCE ? 'SHADOW II · WARNING NEAR' : 'SHADOW II · TRACKING';
    secondaryShadowStatus.classList.toggle(
      'urgent',
      shadowTime >= activationSeconds && secondaryShadowDistance <= SHADOW_WARNING_DISTANCE
    );
  }

  function getShadowMasterAttackState() {
    if (level !== 5) return { phase: 'inactive', patternIndex: 0, pressureStage: 0, phaseProgress: 0, phaseRemaining: 0 };
    if (shadowMaster.health <= 0) return { phase: 'defeated', patternIndex: 0, pressureStage: 0, phaseProgress: 1, phaseRemaining: 0 };
    if (shadowTime < getShadowActivationSeconds()) {
      return {
        phase: 'awakening',
        patternIndex: 0,
        pressureStage: 0,
        phaseProgress: 0,
        phaseRemaining: getShadowActivationSeconds() - shadowTime
      };
    }

    const pressureStage = shadowMaster.health <= 3 ? 2 : shadowMaster.health <= 6 ? 1 : 0;
    const cycleDuration = SHADOW_MASTER_CYCLE_SECONDS[pressureStage];
    const elapsed = shadowTime - getShadowActivationSeconds();
    const cycleIndex = Math.floor(elapsed / cycleDuration);
    const cyclePhase = elapsed % cycleDuration;
    const warningEnd = SHADOW_MASTER_ATTACK_WARNING_SECONDS;
    const attackEnd = warningEnd + SHADOW_MASTER_ATTACK_SECONDS;
    const exposedEnd = attackEnd + SHADOW_MASTER_EXPOSED_SECONDS[pressureStage];
    let phase;
    let phaseProgress;
    let phaseRemaining;

    if (cyclePhase < warningEnd) {
      phase = 'warning';
      phaseProgress = cyclePhase / warningEnd;
      phaseRemaining = warningEnd - cyclePhase;
    } else if (cyclePhase < attackEnd) {
      phase = 'attack';
      phaseProgress = (cyclePhase - warningEnd) / SHADOW_MASTER_ATTACK_SECONDS;
      phaseRemaining = attackEnd - cyclePhase;
    } else if (cyclePhase < exposedEnd) {
      phase = 'exposed';
      phaseProgress = (cyclePhase - attackEnd) / SHADOW_MASTER_EXPOSED_SECONDS[pressureStage];
      phaseRemaining = exposedEnd - cyclePhase;
    } else {
      phase = 'cooldown';
      phaseProgress = (cyclePhase - exposedEnd) / (cycleDuration - exposedEnd);
      phaseRemaining = cycleDuration - cyclePhase;
    }

    return {
      phase,
      phaseProgress,
      phaseRemaining,
      patternIndex: cycleIndex % SHADOW_MASTER_ATTACK_PATTERNS.length,
      cycleIndex,
      pressureStage
    };
  }

  function getShadowMasterSweepSegment() {
    const delayedTime = shadowTime - SHADOW_TRAIL_DELAY_SECONDS;
    return {
      start: getShadowTrailPosition(shadowTrail, delayedTime - 1.05),
      end: getShadowTrailPosition(shadowTrail, delayedTime + .12)
    };
  }

  function getShadowMasterNovaBolts(state = getShadowMasterAttackState()) {
    const rotation = shadowTime * .56 + state.cycleIndex * .31;
    return [0, 1, 2].map(index => {
      const angle = rotation + index * Math.PI * 2 / 3;
      return {
        x: shadow.x + Math.cos(angle) * 78,
        y: shadow.y + Math.sin(angle) * 62
      };
    });
  }

  function distanceToSegment(x, y, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const segmentLengthSquared = dx * dx + dy * dy;
    if (segmentLengthSquared === 0) return Math.hypot(x - start.x, y - start.y);
    const projection = Math.max(0, Math.min(1, ((x - start.x) * dx + (y - start.y) * dy) / segmentLengthSquared));
    return Math.hypot(x - (start.x + projection * dx), y - (start.y + projection * dy));
  }

  function isShadowMasterAttackCollision(x, y, state = getShadowMasterAttackState()) {
    if (level !== 5 || state.phase !== 'attack') return false;
    if (state.patternIndex === 0) {
      const radius = 30 + state.phaseProgress * 104;
      return Math.abs(Math.hypot(x - shadow.x, y - shadow.y) - radius) <= 20;
    }
    if (state.patternIndex === 1) {
      const segment = getShadowMasterSweepSegment();
      return distanceToSegment(x, y, segment.start, segment.end) <= 24;
    }
    return getShadowMasterNovaBolts(state).some(bolt => Math.hypot(x - bolt.x, y - bolt.y) <= 30);
  }

  function damageShadowMasterWithSync() {
    if (level !== 5 || shadowMaster.health <= 0) {
      return { damage: 0, exposed: false, defeated: shadowMaster.health <= 0 };
    }
    const exposed = getShadowMasterAttackState().phase === 'exposed';
    const damage = exposed ? 2 : 1;
    shadowMaster.health = Math.max(0, shadowMaster.health - damage);
    shadowMaster.damageFlashUntil = performance.now() + 520;
    if (shadowMaster.health === 0) shadowMaster.defeatedAt = performance.now();
    return { damage, exposed, defeated: shadowMaster.health === 0 };
  }

  function getShadowMasterSyncFeedback(pulse) {
    if (level !== 5) return '';
    if (pulse.defeated) return ' · SHADOW MASTER BANISHED';
    return pulse.exposed
      ? ` · CORE EXPOSED · ${pulse.damage} DAMAGE`
      : ` · MASTER STRUCK · ${pulse.damage} DAMAGE`;
  }

  function updateShadowMasterHud() {
    shadowMasterHud.hidden = level !== 5;
    if (level !== 5) return;
    const state = getShadowMasterAttackState();
    const healthRatio = shadowMaster.health / SHADOW_MASTER_MAX_HEALTH;
    shadowMasterHud.classList.toggle('critical', healthRatio <= .3);
    shadowMasterHealthBar.style.width = `${healthRatio * 100}%`;
    shadowMasterHealthBar.parentElement.setAttribute('aria-valuenow', String(shadowMaster.health));
    shadowMasterHealthValue.textContent = `${shadowMaster.health} / ${SHADOW_MASTER_MAX_HEALTH}`;
    shadowMasterPhase.classList.toggle('warning', state.phase === 'warning' || state.phase === 'attack');
    shadowMasterPhase.classList.toggle('exposed', state.phase === 'exposed');
    shadowMasterPhase.classList.toggle('defeated', state.phase === 'defeated');
    if (state.phase === 'awakening') {
      shadowMasterPhase.textContent = `AWAKENING · ${state.phaseRemaining.toFixed(1)}s SAFE`;
    } else if (state.phase === 'warning') {
      shadowMasterPhase.textContent = `${SHADOW_MASTER_ATTACK_PATTERNS[state.patternIndex]} · WARNING ${state.phaseRemaining.toFixed(1)}s`;
    } else if (state.phase === 'attack') {
      shadowMasterPhase.textContent = `${SHADOW_MASTER_ATTACK_PATTERNS[state.patternIndex]} · STRIKE`;
    } else if (state.phase === 'exposed') {
      shadowMasterPhase.textContent = `CORE EXPOSED · SYNC DAMAGE ×2 · ${state.phaseRemaining.toFixed(1)}s`;
    } else if (state.phase === 'defeated') {
      shadowMasterPhase.textContent = 'BANISHED · THE ECHO FALLS SILENT';
    } else {
      shadowMasterPhase.textContent = `SAFE · PRESSURE ${state.pressureStage + 1}`;
    }
  }

  function roundedRect(x, y, w, h, radius, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }

  function drawBackground() {
    if (level === 2) {
      drawBurningPassageBackground();
      return;
    }
    if (level === 3) {
      drawShadowChamberBackground();
      return;
    }
    if (level === 5) {
      drawFinalKilnBackground();
      return;
    }
    if (level >= 4) {
      drawChronographFortressBackground();
      return;
    }
    const floor = ctx.createLinearGradient(0, 30, 0, H);
    floor.addColorStop(0, '#45433b');
    floor.addColorStop(.52, '#383831');
    floor.addColorStop(1, '#292a26');
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, W, H);

    for (let row = 0; row < 17; row += 1) {
      const y = 35 + row * 33;
      const offset = row % 2 ? 31 : 0;
      for (let col = -1; col < 16; col += 1) {
        const x = col * 66 + offset;
        ctx.fillStyle = (row + col) % 3 === 0 ? 'rgba(217, 207, 177, .025)' : 'rgba(10, 11, 10, .09)';
        ctx.fillRect(x, y, 64, 31);
        ctx.strokeStyle = 'rgba(14, 15, 14, .26)';
        ctx.strokeRect(x, y, 64, 31);
        if ((row * 11 + col * 7) % 13 === 0) {
          ctx.fillStyle = 'rgba(211, 198, 164, .12)';
          ctx.fillRect(x + 13, y + 8, 2, 1);
          ctx.fillRect(x + 42, y + 21, 3, 1);
        }
      }
    }

    ctx.fillStyle = '#242522';
    ctx.fillRect(0, 0, W, 39);
    ctx.fillRect(0, H - 33, W, 33);
    ctx.fillRect(0, 0, 33, H);
    ctx.fillRect(W - 33, 0, 33, H);
    ctx.strokeStyle = '#625f53';
    ctx.lineWidth = 2;
    ctx.strokeRect(17, 17, W - 34, H - 34);
    ctx.strokeStyle = 'rgba(207, 190, 149, .22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(35, 40, W - 70, H - 78);
    drawWallOrnaments();
    drawFloorMarkings();
  }

  function drawBurningPassageBackground() {
    const floor = ctx.createLinearGradient(0, 30, 0, H);
    floor.addColorStop(0, '#9a6240');
    floor.addColorStop(.48, '#704b35');
    floor.addColorStop(1, '#49382d');
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, W, H);

    for (let row = 0; row < 17; row += 1) {
      const y = 35 + row * 33;
      const offset = row % 2 ? 31 : 0;
      for (let col = -1; col < 16; col += 1) {
        const x = col * 66 + offset;
        ctx.fillStyle = (row + col) % 3 === 0 ? 'rgba(255, 207, 135, .09)' : 'rgba(28, 17, 12, .13)';
        ctx.fillRect(x, y, 64, 31);
        ctx.strokeStyle = 'rgba(34, 20, 13, .32)';
        ctx.strokeRect(x, y, 64, 31);
        if ((row * 7 + col * 11) % 17 === 0) {
          ctx.fillStyle = 'rgba(255, 221, 159, .25)';
          ctx.fillRect(x + 13, y + 8, 3, 2);
          ctx.fillRect(x + 43, y + 21, 4, 2);
        }
      }
    }

    for (const x of [214, 746]) {
      const channel = ctx.createLinearGradient(x - 18, 0, x + 18, 0);
      channel.addColorStop(0, 'rgba(248, 111, 42, 0)');
      channel.addColorStop(.5, 'rgba(255, 178, 73, .3)');
      channel.addColorStop(1, 'rgba(248, 111, 42, 0)');
      ctx.fillStyle = channel;
      ctx.fillRect(x - 18, 40, 36, H - 80);
      ctx.fillStyle = 'rgba(255, 202, 119, .48)';
      ctx.fillRect(x - 2, 43, 4, H - 86);
    }

    ctx.fillStyle = '#32251d';
    ctx.fillRect(0, 0, 450, 38);
    ctx.fillRect(510, 0, W - 510, 38);
    ctx.fillRect(0, H - 34, W, 34);
    ctx.fillRect(0, 0, 34, H);
    ctx.fillRect(W - 34, 0, 34, H);
    ctx.strokeStyle = '#d08a50';
    ctx.lineWidth = 2;
    ctx.strokeRect(17, 17, W - 34, H - 34);
    ctx.strokeStyle = 'rgba(255, 191, 109, .4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 40, W - 72, H - 80);
    for (const x of [48, 912]) {
      ctx.fillStyle = '#bd7650';
      ctx.fillRect(x - 7, 68, 14, H - 136);
      for (let y = 76; y < H - 68; y += 28) {
        ctx.fillStyle = '#f2ab66';
        ctx.fillRect(x - 10, y, 20, 5);
      }
    }
    ctx.textAlign = 'center';
    ctx.font = '9px "DM Mono", monospace';
    ctx.fillStyle = 'rgba(255, 214, 157, .7)';
    ctx.fillText('THE BURNING PASSAGE', 480, 105);
  }

  function drawShadowChamberBackground() {
    const floor = ctx.createLinearGradient(0, 30, 0, H);
    floor.addColorStop(0, '#302d3b');
    floor.addColorStop(.52, '#211f2d');
    floor.addColorStop(1, '#171721');
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, W, H);

    for (let row = 0; row < 17; row += 1) {
      const y = 35 + row * 33;
      const offset = row % 2 ? 31 : 0;
      for (let col = -1; col < 16; col += 1) {
        const x = col * 66 + offset;
        ctx.fillStyle = (row + col) % 3 === 0 ? 'rgba(190, 163, 232, .055)' : 'rgba(5, 5, 11, .17)';
        ctx.fillRect(x, y, 64, 31);
        ctx.strokeStyle = 'rgba(8, 8, 16, .45)';
        ctx.strokeRect(x, y, 64, 31);
      }
    }

    ctx.fillStyle = '#171620';
    ctx.fillRect(0, 0, 450, 38);
    ctx.fillRect(510, 0, W - 510, 38);
    ctx.fillRect(0, H - 34, W, 34);
    ctx.fillRect(0, 0, 34, H);
    ctx.fillRect(W - 34, 0, 34, H);
    ctx.strokeStyle = '#75628f';
    ctx.lineWidth = 2;
    ctx.strokeRect(17, 17, W - 34, H - 34);
    ctx.strokeStyle = 'rgba(180, 155, 221, .28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 40, W - 72, H - 80);

    const mist = ctx.createRadialGradient(480, 320, 30, 480, 320, 390);
    mist.addColorStop(0, 'rgba(93, 72, 131, .13)');
    mist.addColorStop(1, 'rgba(15, 14, 23, 0)');
    ctx.fillStyle = mist;
    ctx.fillRect(34, 38, W - 68, H - 72);
    ctx.textAlign = 'center';
    ctx.font = '9px "DM Mono", monospace';
    ctx.fillStyle = 'rgba(210, 192, 239, .72)';
    ctx.fillText('THE SHADOW CHAMBER', 480, 105);
  }

  function drawChronographFortressBackground() {
    const floor = ctx.createLinearGradient(0, 30, 0, H);
    floor.addColorStop(0, '#39434a');
    floor.addColorStop(.5, '#29343a');
    floor.addColorStop(1, '#1b2429');
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, W, H);

    for (let row = 0; row < 10; row += 1) {
      for (let col = 0; col < 15; col += 1) {
        const x = 35 + col * 60;
        const y = 44 + row * 53;
        ctx.fillStyle = (row + col) % 2 ? 'rgba(190, 207, 204, .035)' : 'rgba(6, 12, 16, .14)';
        ctx.fillRect(x, y, 56, 49);
        ctx.strokeStyle = 'rgba(188, 165, 121, .18)';
        ctx.strokeRect(x, y, 56, 49);
        ctx.fillStyle = 'rgba(220, 191, 139, .34)';
        ctx.fillRect(x + 4, y + 4, 2, 2);
        ctx.fillRect(x + 50, y + 43, 2, 2);
      }
    }

    ctx.save();
    ctx.strokeStyle = 'rgba(202, 165, 104, .16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(480, 336, 188, 0, Math.PI * 2);
    ctx.arc(480, 336, 202, 0, Math.PI * 2);
    ctx.moveTo(278, 336); ctx.lineTo(392, 336);
    ctx.moveTo(568, 336); ctx.lineTo(682, 336);
    ctx.moveTo(480, 134); ctx.lineTo(480, 222);
    ctx.moveTo(480, 450); ctx.lineTo(480, 526);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#182126';
    ctx.fillRect(0, 0, 450, 38);
    ctx.fillRect(510, 0, W - 510, 38);
    ctx.fillRect(0, H - 34, W, 34);
    ctx.fillRect(0, 0, 34, H);
    ctx.fillRect(W - 34, 0, 34, H);
    ctx.strokeStyle = '#aa8c5c';
    ctx.lineWidth = 3;
    ctx.strokeRect(17, 17, W - 34, H - 34);
    ctx.strokeStyle = 'rgba(179, 207, 203, .3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 40, W - 72, H - 80);

    ctx.fillStyle = 'rgba(214, 174, 108, .7)';
    for (let x = 54; x <= 906; x += 142) {
      ctx.fillRect(x, 8, 24, 5);
      ctx.fillRect(x, H - 13, 24, 5);
    }
    ctx.textAlign = 'center';
    ctx.font = '9px "DM Mono", monospace';
    ctx.fillStyle = 'rgba(205, 220, 208, .76)';
    ctx.fillText('THE CHRONOGRAPH FORTRESS', 480, 105);
  }

  function drawFinalKilnBackground() {
    const floor = ctx.createLinearGradient(0, 30, 0, H);
    floor.addColorStop(0, '#713b2d');
    floor.addColorStop(.42, '#48251f');
    floor.addColorStop(1, '#211718');
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, W, H);

    for (let row = 0; row < 10; row += 1) {
      for (let col = 0; col < 15; col += 1) {
        const x = 35 + col * 60;
        const y = 44 + row * 53;
        const alternate = (row + col) % 2 === 0;
        ctx.fillStyle = alternate ? 'rgba(255, 178, 106, .045)' : 'rgba(12, 8, 10, .2)';
        ctx.fillRect(x, y, 56, 49);
        ctx.strokeStyle = 'rgba(242, 154, 91, .2)';
        ctx.strokeRect(x, y, 56, 49);
        ctx.fillStyle = 'rgba(255, 193, 128, .35)';
        ctx.fillRect(x + 4, y + 4, 2, 2);
        ctx.fillRect(x + 50, y + 43, 2, 2);
      }
    }

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 156, 83, .2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(480, 310, 198, 0, Math.PI * 2);
    ctx.arc(480, 310, 214, 0, Math.PI * 2);
    for (let index = 0; index < 5; index += 1) {
      const angle = -Math.PI / 2 + index * Math.PI * 2 / 5;
      ctx.moveTo(480 + Math.cos(angle) * 214, 310 + Math.sin(angle) * 214);
      ctx.lineTo(480 + Math.cos(angle) * 246, 310 + Math.sin(angle) * 246);
    }
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#211719';
    ctx.fillRect(0, 0, 450, 38);
    ctx.fillRect(510, 0, W - 510, 38);
    ctx.fillRect(0, H - 34, W, 34);
    ctx.fillRect(0, 0, 34, H);
    ctx.fillRect(W - 34, 0, 34, H);
    ctx.strokeStyle = '#db8655';
    ctx.lineWidth = 3;
    ctx.strokeRect(17, 17, W - 34, H - 34);
    ctx.strokeStyle = 'rgba(255, 190, 130, .34)';
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 40, W - 72, H - 80);

    ctx.fillStyle = 'rgba(255, 154, 84, .76)';
    for (let x = 54; x <= 906; x += 142) {
      ctx.fillRect(x, 8, 24, 5);
      ctx.fillRect(x, H - 13, 24, 5);
    }
    ctx.textAlign = 'center';
    ctx.font = '9px "DM Mono", monospace';
    ctx.fillStyle = 'rgba(255, 211, 165, .82)';
    ctx.fillText('THE FINAL KILN', 480, 105);
  }

  function drawFinalKilnCore(nowMs) {
    const pulse = .5 + Math.sin(nowMs / 370) * .5;
    ctx.save();
    ctx.translate(480, 310);
    ctx.rotate(nowMs / 18000);
    ctx.shadowColor = '#ff713f';
    ctx.shadowBlur = 12 + pulse * 12;
    for (let ring = 0; ring < 4; ring += 1) {
      ctx.beginPath();
      ctx.setLineDash(ring % 2 ? [6, 8] : []);
      ctx.strokeStyle = `rgba(255, ${128 + ring * 18}, ${72 + ring * 14}, ${.34 + pulse * .16})`;
      ctx.lineWidth = ring === 0 ? 2 : 1;
      ctx.arc(0, 0, 50 + ring * 15, ring * .22, Math.PI * 2 - ring * .22);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    const glow = ctx.createRadialGradient(0, 0, 5, 0, 0, 44);
    glow.addColorStop(0, `rgba(255, 213, 139, ${.42 + pulse * .2})`);
    glow.addColorStop(.45, 'rgba(232, 91, 48, .36)');
    glow.addColorStop(1, 'rgba(69, 25, 23, .06)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawWallOrnaments() {
    for (const x of [70, 260, 480, 700, 890]) {
      ctx.fillStyle = '#555248';
      ctx.fillRect(x - 19, 2, 38, 34);
      ctx.fillStyle = '#292a26';
      ctx.fillRect(x - 13, 5, 26, 27);
      ctx.strokeStyle = 'rgba(221, 184, 122, .34)';
      ctx.strokeRect(x - 10, 8, 20, 20);
      ctx.fillStyle = '#b36d3e';
      ctx.fillRect(x - 1, 13, 2, 10);
      ctx.fillRect(x - 5, 17, 10, 2);
    }
    for (const x of [50, 910]) {
      ctx.fillStyle = '#514f46';
      ctx.fillRect(x - 5, 78, 10, 142);
      for (let y = 82; y < 220; y += 14) {
        ctx.fillStyle = y % 2 ? '#716b5d' : '#373832';
        ctx.fillRect(x - 8, y, 16, 3);
      }
    }
  }

  function drawFloorMarkings() {
    ctx.save();
    ctx.strokeStyle = 'rgba(205, 154, 97, .16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(480, 336, 145, 0, Math.PI * 2);
    ctx.arc(480, 336, 156, 0, Math.PI * 2);
    for (let i = 0; i < 12; i += 1) {
      const angle = i * Math.PI / 6;
      ctx.moveTo(480 + Math.cos(angle) * 145, 336 + Math.sin(angle) * 145);
      ctx.lineTo(480 + Math.cos(angle) * 156, 336 + Math.sin(angle) * 156);
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(218, 164, 104, .28)';
    ctx.font = '12px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('✦', 480, 343);
    ctx.restore();
  }

  function getThermalCrackPhase(crack) {
    const phase = ((thermalHazardTime + crack.offset) % THERMAL_CRACK_CYCLE_SECONDS + THERMAL_CRACK_CYCLE_SECONDS) % THERMAL_CRACK_CYCLE_SECONDS;
    if (phase < THERMAL_CRACK_WARNING_SECONDS) return 'warning';
    if (phase < THERMAL_CRACK_WARNING_SECONDS + THERMAL_CRACK_ACTIVE_SECONDS) return 'active';
    return 'cooldown';
  }

  function getMovingThermalCrackPhase(crack) {
    const patternWarningRemaining = level >= 4 ? getThermalPatternWarningRemaining() : null;
    if (patternWarningRemaining !== null) return 'warning';
    const elapsed = thermalHazardTime - crack.startDelay;
    if (elapsed < 0) return 'cooldown';
    const phase = elapsed % THERMAL_CRACK_CYCLE_SECONDS;
    if (phase < THERMAL_CRACK_WARNING_SECONDS) return 'warning';
    if (phase < THERMAL_CRACK_WARNING_SECONDS + THERMAL_CRACK_ACTIVE_SECONDS) return 'active';
    return 'cooldown';
  }

  function getThermalPatternState() {
    const patternNames = level === 5 ? levelFiveThermalPatternNames : levelFourThermalPatternNames;
    const phase = thermalHazardTime % LEVEL_FOUR_THERMAL_PATTERN_SECONDS;
    return {
      index: Math.floor(thermalHazardTime / LEVEL_FOUR_THERMAL_PATTERN_SECONDS) % patternNames.length,
      phase,
      remaining: LEVEL_FOUR_THERMAL_PATTERN_SECONDS - phase
    };
  }

  function getThermalPatternWarningRemaining() {
    const pattern = getThermalPatternState();
    if (pattern.remaining <= LEVEL_FOUR_PATTERN_WARNING_SECONDS) return pattern.remaining;
    if (thermalHazardTime >= LEVEL_FOUR_THERMAL_PATTERN_SECONDS && pattern.phase < LEVEL_FOUR_PATTERN_WARNING_SECONDS) {
      return LEVEL_FOUR_PATTERN_WARNING_SECONDS - pattern.phase;
    }
    return null;
  }

  function getMovingThermalCrackPath(crack) {
    if (level < 4 || !crack.patternPaths) return crack.path;
    return crack.patternPaths[getThermalPatternState().index];
  }

  function getMovingThermalCrackPosition(crack) {
    const path = getMovingThermalCrackPath(crack);
    const segmentCount = path.length - 1;
    const travelSeconds = crack.segmentSeconds * segmentCount;
    const cycleSeconds = travelSeconds * 2;
    const cycleTime = ((thermalHazardTime + crack.pathOffset) % cycleSeconds + cycleSeconds) % cycleSeconds;
    const pathTime = cycleTime <= travelSeconds ? cycleTime : cycleSeconds - cycleTime;
    const segmentIndex = Math.min(segmentCount - 1, Math.floor(pathTime / crack.segmentSeconds));
    const progress = (pathTime - segmentIndex * crack.segmentSeconds) / crack.segmentSeconds;
    const start = path[segmentIndex];
    const end = path[segmentIndex + 1];
    return {
      x: start.x + (end.x - start.x) * progress,
      y: start.y + (end.y - start.y) * progress
    };
  }

  function getMovingThermalCrackBounds(crack) {
    const position = getMovingThermalCrackPosition(crack);
    return {
      x: position.x - crack.width / 2,
      y: position.y - crack.height / 2,
      w: crack.width,
      h: crack.height
    };
  }

  function getMovingThermalCrackWarningCountdown(crack) {
    const patternWarningRemaining = level >= 4 ? getThermalPatternWarningRemaining() : null;
    if (patternWarningRemaining !== null) return patternWarningRemaining;
    const elapsed = thermalHazardTime - crack.startDelay;
    if (elapsed < 0) return null;
    const phase = elapsed % THERMAL_CRACK_CYCLE_SECONDS;
    return phase < THERMAL_CRACK_WARNING_SECONDS ? THERMAL_CRACK_WARNING_SECONDS - phase : null;
  }

  function getCollapsingTileState(tile) {
    const elapsed = thermalHazardTime - tile.startDelay;
    if (elapsed < 0) return { phase: 'safe', countdown: -elapsed };
    const phaseTime = elapsed % tile.cycleSeconds;
    if (phaseTime < LEVEL_FOUR_TILE_WARNING_SECONDS) {
      return { phase: 'warning', countdown: LEVEL_FOUR_TILE_WARNING_SECONDS - phaseTime };
    }
    if (phaseTime < LEVEL_FOUR_TILE_WARNING_SECONDS + LEVEL_FOUR_TILE_COLLAPSE_SECONDS) {
      return {
        phase: 'collapsed',
        countdown: LEVEL_FOUR_TILE_WARNING_SECONDS + LEVEL_FOUR_TILE_COLLAPSE_SECONDS - phaseTime
      };
    }
    return { phase: 'safe', countdown: tile.cycleSeconds - phaseTime };
  }

  function getMovingObstacleState(obstacle) {
    const elapsed = thermalHazardTime - obstacle.unlockTime;
    const start = obstacle.path[0];
    const end = obstacle.path[obstacle.path.length - 1];
    if (elapsed < 0) return { phase: 'dormant', countdown: -elapsed, position: start };

    const phaseTime = elapsed % LEVEL_FOUR_OBSTACLE_CYCLE_SECONDS;
    if (phaseTime < LEVEL_FOUR_OBSTACLE_WARNING_SECONDS) {
      return { phase: 'warning', countdown: LEVEL_FOUR_OBSTACLE_WARNING_SECONDS - phaseTime, position: start };
    }
    if (phaseTime < LEVEL_FOUR_OBSTACLE_WARNING_SECONDS + LEVEL_FOUR_OBSTACLE_ACTIVE_SECONDS) {
      const progress = (phaseTime - LEVEL_FOUR_OBSTACLE_WARNING_SECONDS) / LEVEL_FOUR_OBSTACLE_ACTIVE_SECONDS;
      return {
        phase: 'active',
        countdown: LEVEL_FOUR_OBSTACLE_WARNING_SECONDS + LEVEL_FOUR_OBSTACLE_ACTIVE_SECONDS - phaseTime,
        position: {
          x: start.x + (end.x - start.x) * progress,
          y: start.y + (end.y - start.y) * progress
        }
      };
    }
    return {
      phase: 'cooldown',
      countdown: LEVEL_FOUR_OBSTACLE_CYCLE_SECONDS - phaseTime,
      position: end
    };
  }

  function getMovingObstacleBounds(obstacle, state = getMovingObstacleState(obstacle)) {
    return {
      x: state.position.x - obstacle.width / 2,
      y: state.position.y - obstacle.height / 2,
      w: obstacle.width,
      h: obstacle.height
    };
  }

  function isInEnvironmentalSafeZone(x, y) {
    const safeZones = level === 5 ? levelFiveSafeZones : levelFourSafeZones;
    return level >= 4 && safeZones.some(zone =>
      x >= zone.x && x <= zone.x + zone.w && y >= zone.y && y <= zone.y + zone.h
    );
  }

  function getCollapsingTiles() {
    return level === 5 ? levelFiveCollapsingTiles : levelFourCollapsingTiles;
  }

  function getMovingObstacles() {
    return level === 5 ? levelFiveMovingObstacles : levelFourMovingObstacles;
  }

  function getEnvironmentalSafeZones() {
    return level === 5 ? levelFiveSafeZones : levelFourSafeZones;
  }

  function updateMovingThermalCrackHud() {
    if (level < 3) return;
    const cracks = getMovingThermalCracks();
    const activeCount = cracks.filter(crack => getMovingThermalCrackPhase(crack) === 'active').length;
    const warningCount = cracks.filter(crack => getMovingThermalCrackPhase(crack) === 'warning').length;
    thermalStatus.textContent = activeCount > 0 && warningCount > 0
      ? `ACTIVE ${activeCount} · WARNING ${warningCount}`
      : activeCount > 0 ? `THERMAL ACTIVE · ${activeCount} CRACK${activeCount === 1 ? '' : 'S'}`
      : warningCount > 0 ? `WARNING · ${warningCount} MOVING CRACK${warningCount === 1 ? '' : 'S'}` : 'THERMAL CRACKS COOL';
    thermalStatus.classList.toggle('urgent', activeCount > 0);
    thermalStatus.classList.toggle('warning', activeCount === 0 && warningCount > 0);
  }

  function updateLevelFourHazardHud() {
    if (level < 4) return;
    const patternNames = level === 5 ? levelFiveThermalPatternNames : levelFourThermalPatternNames;
    const pattern = getThermalPatternState();
    const stage = Math.min(level === 5 ? 5 : 4, Math.floor(thermalHazardTime / 45) + 1);
    environmentStatus.textContent = `PATTERN ${patternNames[pattern.index]} · NEXT SHIFT IN ${pattern.remaining.toFixed(1)}s · STAGE ${stage}`;
    environmentStatus.classList.toggle('warning', getThermalPatternWarningRemaining() !== null);

    const collapsingTiles = getCollapsingTiles();
    const movingObstacles = getMovingObstacles();
    const tileStates = collapsingTiles.map(tile => getCollapsingTileState(tile));
    const warningTiles = tileStates.filter(state => state.phase === 'warning');
    const collapsedTiles = tileStates.filter(state => state.phase === 'collapsed');
    const nextTileChange = Math.min(...tileStates.map(state => state.countdown));
    const movingStates = movingObstacles.map(obstacle => getMovingObstacleState(obstacle));
    const activeObstacles = movingStates.filter(state => state.phase === 'active').length;
    const nextObstacle = movingStates
      .map((state, index) => ({ state, obstacle: movingObstacles[index] }))
      .filter(item => item.state.phase === 'dormant' || item.state.phase === 'warning')
      .sort((a, b) => a.state.countdown - b.state.countdown)[0];
    const tileLabel = warningTiles.length > 0
      ? `FLOOR WARN ${warningTiles.length} · DROP ${Math.min(...warningTiles.map(state => state.countdown)).toFixed(1)}s`
      : collapsedTiles.length > 0
        ? `FLOOR VOID ${collapsedTiles.length} · CLEAR ${Math.min(...collapsedTiles.map(state => state.countdown)).toFixed(1)}s`
        : `FLOOR SAFE · NEXT ${nextTileChange.toFixed(1)}s`;
    const obstacleLabel = activeObstacles > 0
      ? ` · ${activeObstacles} MECHANISM${activeObstacles === 1 ? '' : 'S'} MOVING`
      : nextObstacle
        ? ` · ${nextObstacle.obstacle.label} ${nextObstacle.state.phase === 'warning' ? 'IN' : 'ON IN'} ${nextObstacle.state.countdown.toFixed(1)}s`
        : '';
    floorStatus.textContent = `${tileLabel}${obstacleLabel}`;
    floorStatus.classList.toggle('warning', warningTiles.length > 0);
    floorStatus.classList.toggle('urgent', collapsedTiles.length > 0);
  }

  function drawThermalCracks(nowMs) {
    if (level !== 2) return;
    levelTwoThermalCracks.forEach(crack => {
      const phase = getThermalCrackPhase(crack);
      if (phase === 'cooldown') return;

      const warning = phase === 'warning';
      const pulse = .5 + Math.sin(nowMs / (warning ? 115 : 170) + crack.offset) * .5;
      const color = warning ? '#ffae55' : '#ff4936';
      const centerX = crack.x + crack.w / 2;
      const centerY = crack.y + crack.h / 2;

      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = warning ? 8 + pulse * 11 : 14 + pulse * 14;
      ctx.strokeStyle = warning ? `rgba(255, 158, 67, ${.55 + pulse * .35})` : `rgba(255, 61, 43, ${.72 + pulse * .28})`;
      ctx.lineWidth = warning ? 2 : 3;
      ctx.beginPath();
      ctx.moveTo(crack.x, centerY);
      ctx.lineTo(crack.x + crack.w * .18, centerY - 5);
      ctx.lineTo(crack.x + crack.w * .32, centerY + 4);
      ctx.lineTo(crack.x + crack.w * .48, centerY - 6);
      ctx.lineTo(crack.x + crack.w * .64, centerY + 5);
      ctx.lineTo(crack.x + crack.w * .8, centerY - 3);
      ctx.lineTo(crack.x + crack.w, centerY);
      ctx.stroke();
      ctx.strokeStyle = warning ? 'rgba(255, 222, 147, .72)' : 'rgba(255, 178, 93, .95)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(crack.x + crack.w * .32, centerY + 4);
      ctx.lineTo(crack.x + crack.w * .37, centerY + 10);
      ctx.moveTo(crack.x + crack.w * .64, centerY + 5);
      ctx.lineTo(crack.x + crack.w * .68, centerY - 9);
      ctx.stroke();

      ctx.fillStyle = warning ? `rgba(255, 143, 52, ${.16 + pulse * .14})` : `rgba(242, 48, 34, ${.25 + pulse * .18})`;
      ctx.fillRect(crack.x, crack.y, crack.w, crack.h);
      ctx.textAlign = 'center';
      ctx.font = '7px "DM Mono", monospace';
      ctx.fillStyle = warning ? '#ffd59a' : '#ffb09a';
      ctx.fillText(warning ? '!' : 'HOT', centerX, crack.y - 5 - pulse * 2);
      if (warning) {
        ctx.strokeStyle = `rgba(255, 174, 85, ${.45 + pulse * .4})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(centerX, crack.y - 8, 5 + pulse * 3, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  function drawMovingThermalCracks(nowMs) {
    if (level < 3) return;
    getMovingThermalCracks().forEach(crack => {
      const phase = getMovingThermalCrackPhase(crack);
      if (phase === 'cooldown') return;

      const warning = phase === 'warning';
      const pulse = .5 + Math.sin(nowMs / (warning ? 105 : 155) + crack.pathOffset) * .5;
      const color = warning ? '#ffae55' : '#ff4936';
      const bounds = getMovingThermalCrackBounds(crack);
      const centerX = bounds.x + bounds.w / 2;
      const centerY = bounds.y + bounds.h / 2;
      const warningCountdown = getMovingThermalCrackWarningCountdown(crack);

      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = warning ? 8 + pulse * 12 : 14 + pulse * 15;
      ctx.fillStyle = warning ? `rgba(255, 143, 52, ${.12 + pulse * .12})` : `rgba(242, 48, 34, ${.24 + pulse * .18})`;
      ctx.fillRect(bounds.x, bounds.y, bounds.w, bounds.h);
      ctx.strokeStyle = warning ? `rgba(255, 158, 67, ${.55 + pulse * .35})` : `rgba(255, 61, 43, ${.72 + pulse * .28})`;
      ctx.lineWidth = warning ? 2 : 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      if (crack.orientation === 'vertical') {
        ctx.moveTo(centerX, bounds.y);
        ctx.lineTo(centerX - 4, centerY - bounds.h * .24);
        ctx.lineTo(centerX + 5, centerY);
        ctx.lineTo(centerX - 4, centerY + bounds.h * .22);
        ctx.lineTo(centerX, bounds.y + bounds.h);
      } else {
        ctx.moveTo(bounds.x, centerY);
        ctx.lineTo(centerX - bounds.w * .34, centerY - 5);
        ctx.lineTo(centerX - bounds.w * .17, centerY + 4);
        ctx.lineTo(centerX, centerY - 6);
        ctx.lineTo(centerX + bounds.w * .18, centerY + 5);
        ctx.lineTo(centerX + bounds.w * .34, centerY - 3);
        ctx.lineTo(bounds.x + bounds.w, centerY);
      }
      ctx.stroke();
      ctx.strokeStyle = warning ? 'rgba(255, 222, 147, .72)' : 'rgba(255, 178, 93, .95)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (crack.orientation === 'vertical') {
        ctx.moveTo(centerX - 4, centerY - bounds.h * .24);
        ctx.lineTo(centerX - 11, centerY - bounds.h * .28);
        ctx.moveTo(centerX + 5, centerY);
        ctx.lineTo(centerX + 12, centerY + 4);
      } else {
        ctx.moveTo(centerX - bounds.w * .17, centerY + 4);
        ctx.lineTo(centerX - bounds.w * .12, centerY + 11);
        ctx.moveTo(centerX + bounds.w * .18, centerY + 5);
        ctx.lineTo(centerX + bounds.w * .22, centerY - 9);
      }
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '7px "DM Mono", monospace';
      ctx.fillStyle = warning ? '#ffd59a' : '#ffb09a';
      ctx.fillText(
        warning ? `${crack.label} · ${warningCountdown.toFixed(1)}s` : `${crack.label} · HOT`,
        centerX,
        bounds.y - 6 - pulse * 2
      );
      if (warning) {
        ctx.strokeStyle = `rgba(255, 174, 85, ${.45 + pulse * .4})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 8 + pulse * 4, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  function drawLevelFourSafeZones() {
    if (level < 4) return;
    getEnvironmentalSafeZones().forEach(zone => {
      ctx.save();
      ctx.fillStyle = 'rgba(77, 198, 180, .055)';
      ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
      ctx.strokeStyle = 'rgba(115, 223, 201, .42)';
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);
      ctx.setLineDash([]);
      ctx.textAlign = 'center';
      ctx.font = '6px "DM Mono", monospace';
      ctx.fillStyle = 'rgba(143, 230, 220, .8)';
      ctx.fillText(zone.label, zone.x + zone.w / 2, zone.y + 12);
      ctx.restore();
    });
  }

  function drawCollapsingTiles(nowMs) {
    if (level < 4) return;
    getCollapsingTiles().forEach(tile => {
      const state = getCollapsingTileState(tile);
      if (state.phase === 'safe') return;
      const warning = state.phase === 'warning';
      const pulse = .5 + Math.sin(nowMs / (warning ? 95 : 150) + tile.startDelay) * .5;
      const color = warning ? '#ffc06b' : '#f24e38';

      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = warning ? 7 + pulse * 8 : 13 + pulse * 10;
      ctx.fillStyle = warning
        ? `rgba(255, 164, 73, ${.12 + pulse * .13})`
        : `rgba(13, 12, 14, ${.76 + pulse * .12})`;
      ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
      ctx.strokeStyle = warning
        ? `rgba(255, 192, 107, ${.55 + pulse * .35})`
        : `rgba(242, 78, 56, ${.68 + pulse * .25})`;
      ctx.lineWidth = warning ? 1.5 : 2;
      ctx.beginPath();
      ctx.moveTo(tile.x + 5, tile.y + 8);
      ctx.lineTo(tile.x + tile.w * .34, tile.y + tile.h * .42);
      ctx.lineTo(tile.x + tile.w * .52, tile.y + tile.h * .24);
      ctx.lineTo(tile.x + tile.w * .7, tile.y + tile.h * .72);
      ctx.lineTo(tile.x + tile.w - 5, tile.y + tile.h - 7);
      ctx.moveTo(tile.x + tile.w * .34, tile.y + tile.h * .42);
      ctx.lineTo(tile.x + tile.w * .25, tile.y + tile.h - 5);
      ctx.moveTo(tile.x + tile.w * .7, tile.y + tile.h * .72);
      ctx.lineTo(tile.x + tile.w * .82, tile.y + tile.h * .2);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '7px "DM Mono", monospace';
      ctx.fillStyle = warning ? '#ffe0ad' : '#ff9988';
      ctx.fillText(
        warning ? `DROP IN ${state.countdown.toFixed(1)}s` : 'FLOOR VOID',
        tile.x + tile.w / 2,
        tile.y - 5 - pulse * 2
      );
      ctx.restore();
    });
  }

  function drawMovingObstacles(nowMs) {
    if (level < 4) return;
    getMovingObstacles().forEach(obstacle => {
      const state = getMovingObstacleState(obstacle);
      const deployWarning = state.phase === 'dormant'
        && state.countdown <= LEVEL_FOUR_OBSTACLE_WARNING_SECONDS;
      if (state.phase === 'dormant' && !deployWarning) return;
      const warning = state.phase === 'warning' || deployWarning;
      const active = state.phase === 'active';
      const position = state.position;
      const pulse = .5 + Math.sin(nowMs / (warning ? 105 : 165) + obstacle.unlockTime) * .5;
      const color = warning ? '#ffd07d' : active ? '#f07845' : '#87949a';
      const pathStart = obstacle.path[0];
      const pathEnd = obstacle.path[obstacle.path.length - 1];

      ctx.save();
      ctx.globalAlpha = state.phase === 'cooldown' ? .24 : .75;
      ctx.strokeStyle = warning ? 'rgba(255, 197, 108, .64)' : 'rgba(237, 130, 77, .35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.moveTo(pathStart.x, pathStart.y);
      ctx.lineTo(pathEnd.x, pathEnd.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = state.phase === 'cooldown' ? .38 : 1;
      ctx.shadowColor = color;
      ctx.shadowBlur = warning ? 8 + pulse * 9 : active ? 12 + pulse * 12 : 4;
      ctx.fillStyle = warning
        ? `rgba(255, 184, 89, ${.42 + pulse * .25})`
        : active ? 'rgba(83, 38, 29, .96)' : 'rgba(46, 52, 54, .82)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;

      if (obstacle.kind === 'hammer') {
        ctx.fillRect(position.x - obstacle.width / 2, position.y - obstacle.height / 2, obstacle.width, obstacle.height);
        ctx.strokeRect(position.x - obstacle.width / 2, position.y - obstacle.height / 2, obstacle.width, obstacle.height);
        ctx.fillStyle = '#d7c3a0';
        ctx.fillRect(position.x - obstacle.width / 2 + 5, position.y - 3, 5, 6);
        ctx.fillRect(position.x + obstacle.width / 2 - 10, position.y - 3, 5, 6);
      } else {
        ctx.fillRect(position.x - obstacle.width / 2, position.y - obstacle.height / 2, obstacle.width, obstacle.height);
        ctx.strokeRect(position.x - obstacle.width / 2, position.y - obstacle.height / 2, obstacle.width, obstacle.height);
        ctx.beginPath();
        ctx.moveTo(position.x - 7, position.y - obstacle.height / 2 + 6);
        ctx.lineTo(position.x + 7, position.y - obstacle.height / 2 + 6);
        ctx.moveTo(position.x - 7, position.y + obstacle.height / 2 - 6);
        ctx.lineTo(position.x + 7, position.y + obstacle.height / 2 - 6);
        ctx.stroke();
      }

      ctx.textAlign = 'center';
      ctx.font = '6px "DM Mono", monospace';
      ctx.fillStyle = color;
      const actionLabel = deployWarning
        ? `DEPLOY IN ${state.countdown.toFixed(1)}s`
        : warning ? `MOVES IN ${state.countdown.toFixed(1)}s`
          : active ? 'MOVING'
            : state.phase === 'cooldown' ? `REST · MOVES IN ${state.countdown.toFixed(1)}s` : 'RESTING';
      ctx.fillText(`${obstacle.label} · ${actionLabel}`, position.x, position.y - obstacle.height / 2 - 7);
      ctx.restore();
    });
  }

  function drawChronograph(nowMs) {
    const centerX = 480;
    const centerY = 336;
    const beat = getBeatState(nowMs);
    ctx.save();

    ctx.lineCap = 'round';
    ctx.lineWidth = 9;
    ctx.strokeStyle = 'rgba(24, 24, 21, .82)';
    ctx.beginPath();
    ctx.moveTo(420, centerY);
    ctx.lineTo(centerX, centerY);
    ctx.lineTo(540, centerY);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(198, 155, 94, .72)';
    ctx.beginPath();
    ctx.moveTo(443, centerY);
    ctx.lineTo(centerX, centerY);
    ctx.lineTo(517, centerY);
    ctx.stroke();

    for (const x of [454, 506]) {
      ctx.fillStyle = '#9b7952';
      ctx.beginPath();
      ctx.arc(x, centerY, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(centerX, centerY);
    ctx.rotate(elapsed * .34);
    ctx.strokeStyle = 'rgba(199, 157, 97, .72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.stroke();
    for (let tooth = 0; tooth < 8; tooth += 1) {
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#ad8a5c';
      ctx.fillRect(-2, -18, 4, 5);
    }
    ctx.fillStyle = '#302e28';
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e4b46e';
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    chronographNodes.forEach((node, index) => {
      const active = node.synchronized;
      const missed = !active && node.feedbackUntil > nowMs;
      const nodeColor = missed ? '#ef6659' : node.accent;
      const nodeBeat = getBeatState(nowMs, node.phaseOffsetMs || 0);
      const angle = active ? node.markedAngle : elapsed * node.speed + node.offset;
      const glow = ctx.createRadialGradient(node.x, node.y, 3, node.x, node.y, 35 + nodeBeat.pulse * 12);
      const glowAlpha = Math.round((active ? 115 : 28) + nodeBeat.pulse * 110).toString(16).padStart(2, '0');
      glow.addColorStop(0, `${nodeColor}${glowAlpha}`);
      glow.addColorStop(1, `${nodeColor}00`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 45 + nodeBeat.pulse * 4, 0, Math.PI * 2);
      ctx.fill();

      const successFlash = level === 2 && active && node.feedbackUntil > nowMs
        ? (node.feedbackUntil - nowMs) / 1200
        : 0;
      if (successFlash > 0) {
        ctx.save();
        ctx.globalAlpha = successFlash * .8;
        ctx.strokeStyle = node.accent;
        ctx.lineWidth = 1 + successFlash * 2;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 28 + (1 - successFlash) * 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = '#25241f';
      ctx.strokeStyle = '#a48a65';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = active || missed ? nodeColor : 'rgba(216, 194, 155, .58)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 19, 0, Math.PI * 2);
      ctx.stroke();

      for (let tick = 0; tick < 8; tick += 1) {
        const tickAngle = tick * Math.PI / 4;
        const inner = tick % 2 === 0 ? 15 : 17;
        ctx.strokeStyle = 'rgba(225, 203, 164, .72)';
        ctx.beginPath();
        ctx.moveTo(node.x + Math.cos(tickAngle) * inner, node.y + Math.sin(tickAngle) * inner);
        ctx.lineTo(node.x + Math.cos(tickAngle) * 19, node.y + Math.sin(tickAngle) * 19);
        ctx.stroke();
      }

      ctx.strokeStyle = active || missed ? nodeColor : '#ead3a6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.lineTo(node.x + Math.cos(angle) * 14, node.y + Math.sin(angle) * 14);
      ctx.stroke();
      ctx.fillStyle = active || missed ? nodeColor : '#f0d7a4';
      ctx.beginPath();
      ctx.arc(node.x, node.y, active ? 4 : 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.font = '7px "DM Mono", monospace';
      ctx.fillStyle = '#ded0b5';
      ctx.fillText(`${index + 1} · ${node.label}`, node.x, node.y + 37);
      ctx.fillStyle = nodeColor;
      const status = missed ? 'MISSED'
        : successFlash > 0 ? `${node.syncGrade} · SYNCED`
          : active ? 'SYNCED' : 'WAITING';
      ctx.fillText(status, node.x, node.y + 47);
    });
  }

  function drawRelays(nowMs) {
    relays.forEach(relay => {
      const active = relay.synchronized;
      const missed = !active && relay.feedbackUntil > nowMs;
      const upcoming = level >= 2 && gamePhase === 'relays' && !active && relays.find(item => !item.synchronized) === relay;
      const beat = getBeatState(nowMs, relay.phaseOffsetMs);
      const color = missed ? '#ef6659' : active ? '#74d98d' : relay.accent;
      const flash = relay.activatedAt ? Math.max(0, 1 - (nowMs - relay.activatedAt) / 650) : 0;
      const successFlash = level === 2 && active && relay.feedbackUntil > nowMs
        ? (relay.feedbackUntil - nowMs) / 1200
        : 0;
      const pulse = active ? .8 : beat.pulse * .4 + (upcoming ? .25 : 0);

      ctx.save();
      ctx.strokeStyle = 'rgba(190, 149, 91, .3)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(480, 336);
      ctx.lineTo(relay.x, 336);
      ctx.lineTo(relay.x, relay.y);
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.globalAlpha = active ? .65 : .2 + pulse * .4;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(480, 336);
      ctx.lineTo(relay.x, 336);
      ctx.lineTo(relay.x, relay.y);
      ctx.stroke();

      const glow = ctx.createRadialGradient(relay.x, relay.y, 3, relay.x, relay.y, 47 + flash * 20);
      glow.addColorStop(0, `${color}${Math.round(45 + pulse * 90 + flash * 110 + (active ? 0 : 24)).toString(16).padStart(2, '0')}`);
      glow.addColorStop(1, `${color}00`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(relay.x, relay.y, 48 + flash * 18, 0, Math.PI * 2);
      ctx.fill();

      if (successFlash > 0) {
        ctx.strokeStyle = color;
        ctx.globalAlpha = successFlash * .8;
        ctx.lineWidth = 1 + successFlash * 2;
        ctx.beginPath();
        ctx.arc(relay.x, relay.y, 31 + (1 - successFlash) * 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = '#36332c';
      ctx.strokeStyle = active ? '#9b8666' : '#aa9576';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(relay.x, relay.y, 27, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.globalAlpha = active ? .95 : .5 + pulse * .5;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(relay.x, relay.y, 20 + pulse * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.fillStyle = active ? color : '#27251f';
      ctx.beginPath();
      ctx.arc(relay.x, relay.y, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = active ? '#fff1cf' : color;
      ctx.beginPath();
      ctx.arc(relay.x, relay.y, 5 + pulse * 2 + flash * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.font = '8px "DM Mono", monospace';
      ctx.fillStyle = '#ead9bc';
      ctx.fillText(`RELAY ${relay.label}`, relay.x, relay.y + 42);
      ctx.fillStyle = color;
      const status = missed ? 'MISSED'
        : successFlash > 0 ? `${relay.syncGrade} · LOCKED`
          : active ? 'LOCKED'
            : upcoming ? 'UP NEXT'
              : `+${(relay.phaseOffsetMs / 1000).toFixed(level === 2 ? 2 : 1)}s`;
      ctx.fillText(status, relay.x, relay.y + 53);
      ctx.restore();
    });
  }

  function drawKilnExit(nowMs) {
    const glow = exitUnlocked ? .45 + Math.sin(nowMs / 130) * .12 : .12;
    const north = kilnExit.y < H / 2;
    const x = kilnExit.x;
    const gateX = x - 36;
    const gateY = north ? 28 : H - 89;
    const insideY = gateY + 5;
    ctx.save();
    ctx.fillStyle = '#171815';
    ctx.fillRect(gateX, gateY, 72, 62);
    ctx.strokeStyle = exitUnlocked ? `rgba(131, 189, 164, ${glow + .4})` : '#82735d';
    ctx.lineWidth = 5;
    ctx.strokeRect(gateX - 2, gateY - 3, 76, 67);
    ctx.fillStyle = exitUnlocked ? 'rgba(73, 139, 113, .22)' : 'rgba(9, 10, 9, .88)';
    ctx.fillRect(x - 30, insideY, 60, 56);
    if (exitUnlocked) {
      ctx.fillStyle = `rgba(130, 212, 171, ${glow})`;
      ctx.fillRect(x - 28, insideY + 2, 56, 50);
      ctx.fillStyle = 'rgba(220, 247, 215, .72)';
      ctx.fillRect(x - 2, insideY + 6, 4, 42);
    } else {
      ctx.strokeStyle = '#ae7651';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 16, insideY + 2);
      ctx.lineTo(x - 16, insideY + 54);
      ctx.moveTo(x, insideY + 2);
      ctx.lineTo(x, insideY + 54);
      ctx.moveTo(x + 16, insideY + 2);
      ctx.lineTo(x + 16, insideY + 54);
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.font = '8px "DM Mono", monospace';
    ctx.fillStyle = exitUnlocked ? '#bde3c4' : '#c1a17a';
    ctx.fillText(exitUnlocked ? 'KILN EXIT · OPEN' : 'KILN EXIT · SEALED', x, north ? gateY + 78 : gateY - 12);
    ctx.restore();
  }

  function drawInteractionPrompt(nowMs) {
    if (mode !== 'playing') return;
    if (gamePhase === 'seals') return;
    if (gamePhase === 'exit' && Math.hypot(player.x - kilnExit.x, player.y - kilnExit.y) <= 68) {
      ctx.save();
      ctx.font = '9px "DM Mono", monospace';
      ctx.fillStyle = '#d9f0cf';
      ctx.textAlign = 'center';
      ctx.fillText('KILN EXIT · PASSAGE OPEN', kilnExit.x, kilnExit.y + (level >= 2 ? 55 : -43));
      ctx.restore();
      return;
    }
    if (gamePhase === 'relays') {
      const nearbyRelay = relays
        .filter(relay => !relay.synchronized && Math.hypot(player.x - relay.x, player.y - relay.y) <= 42)
        .sort((left, right) => Math.hypot(player.x - left.x, player.y - left.y) - Math.hypot(player.x - right.x, player.y - right.y))[0];
      if (nearbyRelay) {
        const nextRelay = relays.find(relay => !relay.synchronized);
        const isNextRelay = level < 2 || nearbyRelay === nextRelay;
        const prompt = isNextRelay
          ? `E  TUNE RELAY ${nearbyRelay.label}`
          : `RELAY ${nearbyRelay.label} · WAIT FOR ${nextRelay.label}`;
        ctx.save();
        ctx.font = '9px "DM Mono", monospace';
        const width = ctx.measureText(prompt).width + 18;
        const x = Math.max(12, Math.min(W - width - 12, player.x - width / 2));
        const y = Math.max(48, player.y - 49);
        roundedRect(x, y, width, 22, 3, 'rgba(25, 23, 19, .94)', 'rgba(229, 177, 112, .65)');
        ctx.fillStyle = nearbyRelay.feedbackUntil > nowMs ? '#ef8b79' : isNextRelay ? '#f1d4a9' : '#e8a96f';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(prompt, x + width / 2, y + 11);
        ctx.restore();
      }
      return;
    }
    const nearby = chronographNodes.find(node => Math.hypot(player.x - node.x, player.y - node.y) <= 42);
    if (!nearby) return;
    const message = nearby.synchronized ? `${nearby.label} NODE SYNCED` : `E  SYNC ${nearby.label} ON BEAT`;
    ctx.save();
    ctx.font = '9px "DM Mono", monospace';
    const width = ctx.measureText(message).width + 18;
    const x = Math.max(12, Math.min(W - width - 12, player.x - width / 2));
    const y = Math.max(48, player.y - 49);
    roundedRect(x, y, width, 22, 3, 'rgba(25, 23, 19, .94)', 'rgba(229, 177, 112, .65)');
    ctx.fillStyle = nearby.feedbackUntil > nowMs && !nearby.synchronized ? '#ef8b79' : '#f1d4a9';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(message, x + width / 2, y + 11);
    ctx.restore();
  }

  function playTimingTone(grade) {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    try {
      audioContext ??= new AudioContextType();
      if (audioContext.state === 'suspended') audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const volume = audioContext.createGain();
      const now = audioContext.currentTime;
      const missed = grade === 'MISSED';
      const duration = missed ? .3 : .24;
      oscillator.type = missed ? 'sawtooth' : 'triangle';
      oscillator.frequency.setValueAtTime(missed ? 190 : grade === 'PERFECT' ? 780 : 560, now);
      oscillator.frequency.exponentialRampToValueAtTime(missed ? 115 : 920, now + duration);
      volume.gain.setValueAtTime(0.0001, now);
      volume.gain.exponentialRampToValueAtTime(missed ? 0.045 : 0.065, now + 0.015);
      volume.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(volume);
      volume.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + duration + .01);
    } catch (error) {
      audioContext = undefined;
    }
  }

  function interactWithChronograph() {
    const nowMs = performance.now();
    if (gamePhase === 'seals') {
      showToast(level >= 2 ? 'GATHER ALL FIVE KILN EMBERS FIRST' : 'GATHER ALL FIVE KILN SEALS FIRST');
      return;
    }

    if (gamePhase === 'relays') {
      const nearestRelay = relays.filter(relay => !relay.synchronized).reduce((nearest, relay) => {
        const distance = Math.hypot(player.x - relay.x, player.y - relay.y);
        return !nearest || distance < nearest.distance ? { relay, distance } : nearest;
      }, null);
      const relay = level >= 2 ? relays.find(item => !item.synchronized) : nearestRelay?.relay;
      if (!relay) return;
      const distance = Math.hypot(player.x - relay.x, player.y - relay.y);
      if (distance > 42) {
        if (level >= 2 && nearestRelay && nearestRelay.distance <= 42 && nearestRelay.relay !== relay) {
          showToast(`RELAY ${nearestRelay.relay.label} IS AHEAD · TUNE RELAY ${relay.label} FIRST`);
          return;
        }
        showToast(`MOVE CLOSER TO RELAY ${relay.label}`);
        return;
      }
      const timingError = Math.abs(getBeatState(nowMs, relay.phaseOffsetMs).deltaMs);
      if (timingError > getGoodWindowMs()) {
        relay.feedbackUntil = nowMs + 800;
        recordSyncGrade('MISSED');
        playTimingTone('MISSED');
        showToast(`MISSED · RELAY ${relay.label} · TARGET +${(relay.phaseOffsetMs / 1000).toFixed(1)}S`);
        return;
      }
      const grade = timingError <= getPerfectWindowMs() ? 'PERFECT' : 'GOOD';
      recordSyncGrade(grade);
      relay.synchronized = true;
      relay.activatedAt = nowMs;
      relay.feedbackUntil = nowMs + 1200;
      relay.syncGrade = grade;
      playTimingTone(grade);
      const bossPulse = damageShadowMasterWithSync();
      const bossFeedback = getShadowMasterSyncFeedback(bossPulse);
      updateHud();
      const allRelaysSynchronized = relays.every(item => item.synchronized);
      const finalKilnObjectivesComplete = level !== 5
        || (chronographNodes.every(node => node.synchronized) && shadowMaster.health === 0);
      if (allRelaysSynchronized && finalKilnObjectivesComplete) {
        recordCompletedPhase('relays');
        exitUnlocked = true;
        relayDeadlineMs = 0;
        if (level >= 4) {
          gamePhase = 'escape';
          escapeDeadlineMs = nowMs + getEscapeWindowMs();
        } else {
          gamePhase = 'exit';
        }
        saveCheckpoint('EXIT');
        updateHud();
        showToast(level === 5
          ? 'ALL FIVE RELAYS SYNCHRONIZED · MASTER BANISHED · FINAL COUNTDOWN · EXIT OPEN'
          : level === 4
            ? `ALL ${relays.length} RELAYS SYNCHRONIZED · EXIT OPEN · ESCAPE NOW`
            : `ALL ${relays.length} RELAYS SYNCHRONIZED · KILN EXIT OPEN`);
      } else if (allRelaysSynchronized) {
        relay.synchronized = false;
        relay.activatedAt = 0;
        relay.feedbackUntil = 0;
        relay.syncGrade = null;
        updateHud();
        saveCheckpoint(`RELAY ${relay.label}`);
        showToast(`THE MASTER STILL STANDS · RE-SYNC RELAY ${relay.label} TO OPEN THE EXIT`);
      } else {
        saveCheckpoint(`RELAY ${relay.label}`);
        showToast(`${grade} · RELAY ${relay.label} SYNCHRONIZED${bossFeedback}`);
      }
      return;
    }

    if (gamePhase === 'exit' || gamePhase === 'escape') {
      showToast(level >= 4
        ? `${level === 5 ? 'FINAL KILN' : 'FORTRESS'} EXIT OPEN · REACH THE NORTH GATE BEFORE TIME RUNS OUT`
        : `THE KILN EXIT IS OPEN · HEAD ${level >= 2 ? 'NORTH' : 'SOUTH'}`);
      return;
    }

    let nearestNode;
    let nearestDistance = Infinity;
    chronographNodes.forEach(node => {
      const distance = Math.hypot(player.x - node.x, player.y - node.y);
      if (distance < nearestDistance) {
        nearestNode = node;
        nearestDistance = distance;
      }
    });
    if (nearestDistance > 42) {
      showToast('MOVE CLOSER TO A CHRONOGRAPH NODE');
      return;
    }

    if (nearestNode.synchronized) {
      showToast(`${nearestNode.label} NODE ALREADY SYNCED`);
      return;
    }
    const timingError = Math.abs(getBeatState(nowMs, nearestNode.phaseOffsetMs || 0).deltaMs);
    if (timingError > getGoodWindowMs()) {
      nearestNode.feedbackUntil = nowMs + 800;
      recordSyncGrade('MISSED');
      playTimingTone('MISSED');
      showToast(`MISSED · ${nearestNode.label} NODE · TRY NEXT BEAT`);
      return;
    }
    const grade = timingError <= getPerfectWindowMs() ? 'PERFECT' : 'GOOD';
    recordSyncGrade(grade);
    nearestNode.markedAngle = elapsed * nearestNode.speed + nearestNode.offset;
    nearestNode.synchronized = true;
    nearestNode.feedbackUntil = nowMs + 1200;
    nearestNode.syncGrade = grade;
    playTimingTone(grade);
    const bossPulse = damageShadowMasterWithSync();
    const bossFeedback = getShadowMasterSyncFeedback(bossPulse);
    updateHud();
    if (chronographNodes.every(node => node.synchronized)) {
      recordCompletedPhase('chronograph');
      gamePhase = 'relays';
      relayDeadlineMs = level >= 2 ? nowMs + getRelayWindowMs() : 0;
      saveCheckpoint('CHRONOGRAPH');
      updateHud();
      showToast(`CHRONOGRAPH LOCKED · TUNE ${relays.length} STAGGERED RELAYS${bossFeedback}`);
    } else {
      showToast(`${grade} · ${nearestNode.label} NODE SYNCED${bossFeedback}`);
    }
  }

  function drawFurnace(item, index) {
    const x = item.x; const y = item.y; const w = item.w; const h = item.h;
    ctx.save();
    const flicker = .9 + Math.sin(elapsed * 4 + index) * .06 + Math.sin(elapsed * 7 + index) * .025;
    const glow = ctx.createRadialGradient(x + w / 2, y + h + 18, 8, x + w / 2, y + h + 18, 104);
    glow.addColorStop(0, `rgba(242, 111, 42, ${.25 * flicker})`);
    glow.addColorStop(1, 'rgba(242, 111, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 42, y + 49, w + 84, 125);

    roundedRect(x - 4, y - 6, w + 8, h + 13, 5, '#696457', '#928573');
    roundedRect(x + 7, y + 3, w - 14, h - 4, 4, '#322f29', '#292721');
    ctx.fillStyle = '#171715';
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + 59, 34, 36, 0, Math.PI, 0);
    ctx.lineTo(x + w / 2 + 34, y + h - 1);
    ctx.lineTo(x + w / 2 - 34, y + h - 1);
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 20, y + 35, w - 40, 47);
    ctx.clip();
    const fire = ctx.createLinearGradient(0, y + 35, 0, y + 86);
    fire.addColorStop(0, '#ffdd83');
    fire.addColorStop(.35, '#f18835');
    fire.addColorStop(1, '#a63b1e');
    ctx.fillStyle = fire;
    ctx.beginPath();
    ctx.moveTo(x + 20, y + 80);
    ctx.quadraticCurveTo(x + 30, y + 52 + Math.sin(elapsed * 5 + index) * 4, x + 44, y + 80);
    ctx.quadraticCurveTo(x + 58, y + 42 + Math.sin(elapsed * 4 + index) * 5, x + 68, y + 80);
    ctx.quadraticCurveTo(x + 80, y + 53 + Math.sin(elapsed * 6 + index) * 4, x + w - 20, y + 80);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#8f806b';
    ctx.fillRect(x - 9, y + h, w + 18, 7);
    ctx.fillStyle = '#3b3933';
    for (let i = 0; i < 4; i += 1) ctx.fillRect(x + 8 + i * 27, y + 8, 2, h - 10);
    ctx.fillStyle = '#c9a678';
    for (const bx of [x + 5, x + w - 5]) {
      ctx.beginPath(); ctx.arc(bx, y + 6, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bx, y + h - 3, 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawPot(x, y, scale = 1, color = '#b86d43') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(0, 0, 0, .3)';
    ctx.beginPath(); ctx.ellipse(0, 3, 27, 8, 0, 0, Math.PI * 2); ctx.fill();
    const clay = ctx.createLinearGradient(-18, 0, 18, 0);
    clay.addColorStop(0, '#714633'); clay.addColorStop(.35, color); clay.addColorStop(1, '#70442f');
    ctx.fillStyle = clay;
    ctx.beginPath();
    ctx.moveTo(-20, -35); ctx.quadraticCurveTo(-13, -31, -15, -20);
    ctx.lineTo(-22, -6); ctx.quadraticCurveTo(-23, 0, 0, 0);
    ctx.quadraticCurveTo(23, 0, 22, -6); ctx.lineTo(15, -20);
    ctx.quadraticCurveTo(13, -31, 20, -35); ctx.lineTo(20, -40);
    ctx.lineTo(-20, -40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#51372b';
    ctx.fillRect(-21, -42, 42, 6);
    ctx.fillStyle = 'rgba(245, 183, 121, .38)';
    ctx.fillRect(-14, -29, 2, 20);
    ctx.strokeStyle = 'rgba(61, 43, 33, .6)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-15, -17); ctx.quadraticCurveTo(0, -11, 15, -17); ctx.stroke();
    ctx.restore();
  }

  function drawTable(item) {
    const { x, y, w, h } = item;
    ctx.fillStyle = 'rgba(0, 0, 0, .24)'; ctx.fillRect(x - 5, y + h - 5, w + 10, 12);
    ctx.fillStyle = '#544638'; ctx.fillRect(x + 8, y + 12, 8, h + 7); ctx.fillRect(x + w - 16, y + 12, 8, h + 7);
    ctx.fillStyle = '#856b4e'; ctx.fillRect(x, y, w, 17);
    ctx.fillStyle = '#ab8d62'; ctx.fillRect(x + 2, y + 1, w - 4, 4);
    ctx.fillStyle = '#3d3329'; ctx.fillRect(x + 10, y + 8, w - 20, 2);
    drawPot(x + w / 2, y + 6, .43, '#a66242');
  }

  function drawPillar(item) {
    const { x, y, w, h } = item;
    ctx.fillStyle = 'rgba(0, 0, 0, .3)'; ctx.fillRect(x - 5, y + h - 2, w + 10, 8);
    ctx.fillStyle = '#625e52'; ctx.fillRect(x + 6, y + 5, w - 12, h - 6);
    ctx.fillStyle = '#817866'; ctx.fillRect(x, y + 4, w, 9); ctx.fillRect(x + 3, y + h - 7, w - 6, 8);
    ctx.fillStyle = '#343530'; ctx.fillRect(x + 14, y + 14, w - 28, h - 22);
    ctx.strokeStyle = 'rgba(219, 173, 112, .48)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#bd7644'; ctx.fillRect(x + w / 2 - 2, y + h / 2 - 2, 4, 4);
  }

  function drawGear(item, index) {
    const centerX = item.x + item.w / 2;
    const centerY = item.y + item.h / 2;
    const radius = Math.min(item.w, item.h) * .44;
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(elapsed * (index % 2 ? -.16 : .16));
    ctx.fillStyle = 'rgba(0, 0, 0, .35)';
    ctx.beginPath();
    ctx.arc(0, 5, radius + 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#635c4d';
    for (let tooth = 0; tooth < 12; tooth += 1) {
      ctx.rotate(Math.PI / 6);
      ctx.fillRect(-5, -radius - 7, 10, 14);
    }
    ctx.fillStyle = '#30383a';
    ctx.strokeStyle = '#b09260';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(202, 180, 139, .62)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, radius * .62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#aa8957';
    ctx.beginPath();
    ctx.arc(0, 0, radius * .23, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d7bc88';
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawProps() {
    obstacles.forEach((item, index) => {
      if (item.kind === 'furnace') drawFurnace(item, index);
      else if (item.kind === 'table') drawTable(item);
      else if (item.kind === 'pillar') drawPillar(item);
      else if (item.kind === 'gear') drawGear(item, index);
      else drawPot(item.x + item.w / 2, item.y + item.h, item.w > 50 ? .92 : .66, index % 2 ? '#a45e40' : '#b57648');
    });
    if (level < 3) {
      drawFloorBrazier(480, 80);
      drawFloorBrazier(480, 526);
    }
  }

  function drawFloorBrazier(x, y) {
    ctx.save();
    ctx.fillStyle = '#77705e';
    ctx.fillRect(x - 20, y - 4, 40, 9);
    ctx.fillStyle = '#45433b';
    ctx.fillRect(x - 15, y + 5, 30, 5);
    ctx.fillStyle = '#cb7542';
    ctx.beginPath(); ctx.moveTo(x - 7, y - 5); ctx.quadraticCurveTo(x - 9, y - 25, x, y - 18); ctx.quadraticCurveTo(x + 8, y - 28, x + 6, y - 5); ctx.fill();
    ctx.fillStyle = '#ffcb79'; ctx.beginPath(); ctx.ellipse(x, y - 6, 3, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawSeal(seal, index) {
    if (seal.collected) return;
    const bob = Math.sin(elapsed * 2.5 + index * 1.7) * 4;
    const x = seal.x; const y = seal.y + bob;
    ctx.save();
    ctx.shadowColor = '#f4a754'; ctx.shadowBlur = 16;
    ctx.fillStyle = 'rgba(238, 156, 79, .18)';
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.fill();
    ctx.translate(x, y); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#efb96b'; ctx.fillRect(-7, -7, 14, 14);
    ctx.fillStyle = '#75422c'; ctx.fillRect(-3, -3, 6, 6);
    ctx.restore();
  }

  function drawShadow(nowMs) {
    if (level < 3 || level === 5) return;
    const tutorial = shadowTime < SHADOW_TUTORIAL_SECONDS;
    const pulse = .5 + Math.sin(nowMs / 170) * .5;
    const shadowDistance = Math.hypot(player.x - shadow.x, player.y - shadow.y);
    const approaching = shadowDistance <= SHADOW_WARNING_DISTANCE;
    const color = tutorial ? '#b79ae8' : '#f05b83';

    ctx.save();
    const delayedTime = shadowTime - SHADOW_TRAIL_DELAY_SECONDS;
    for (let age = SHADOW_TRAIL_VISUAL_SECONDS; age > 0; age -= .15) {
      const position = getShadowTrailPosition(shadowTrail, delayedTime - age);
      ctx.globalAlpha = .04 + (SHADOW_TRAIL_VISUAL_SECONDS - age) / SHADOW_TRAIL_VISUAL_SECONDS * .13;
      ctx.fillStyle = '#bda2ed';
      ctx.beginPath();
      ctx.arc(position.x, position.y, 2 + (SHADOW_TRAIL_VISUAL_SECONDS - age) * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(shadow.x, shadow.y);
    ctx.scale(shadow.facing, 1);
    ctx.globalAlpha = tutorial ? .62 : .9;
    ctx.shadowColor = color;
    ctx.shadowBlur = 17 + pulse * 10;
    ctx.fillStyle = 'rgba(13, 10, 23, .95)';
    ctx.beginPath();
    ctx.moveTo(-14, 14);
    ctx.quadraticCurveTo(-17, 0, -10, -12);
    ctx.lineTo(-7, -25);
    ctx.lineTo(0, -18);
    ctx.lineTo(8, -29);
    ctx.lineTo(12, -12);
    ctx.quadraticCurveTo(19, 3, 13, 14);
    ctx.quadraticCurveTo(7, 23, 3, 31);
    ctx.lineTo(-4, 25);
    ctx.lineTo(-10, 32);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = tutorial ? 'rgba(190, 163, 240, .7)' : 'rgba(255, 91, 135, .8)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.shadowBlur = 7 + pulse * 5;
    ctx.fillStyle = tutorial ? '#d2bdff' : '#ff809e';
    ctx.fillRect(-7, -9, 4, 2);
    ctx.fillRect(4, -9, 4, 2);
    ctx.restore();

    if (level >= 4) {
      const markerOffset = Math.hypot(shadow.x - secondaryShadow.x, shadow.y - secondaryShadow.y) <= 48 ? 18 : 0;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '7px "DM Mono", monospace';
      ctx.fillStyle = '#f3c8dd';
      ctx.fillText('I · 3s', shadow.x - markerOffset, shadow.y - 36);
      ctx.restore();
    }

    if (approaching) {
      ctx.save();
      ctx.globalAlpha = .38 + pulse * .45;
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14 + pulse * 14;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(player.x, player.y - 7, 25 + pulse * 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '8px "DM Mono", monospace';
      ctx.fillStyle = tutorial ? '#d6c3ff' : '#ff9bb1';
      ctx.fillText(
        level >= 4
          ? tutorial ? 'I · 3s REPLAY' : 'I · SHADOW NEAR'
          : tutorial ? 'SHADOW OBSERVING' : 'SHADOW NEAR',
        player.x,
        player.y - 46 - pulse * 3
      );
      ctx.restore();
    }
  }

  function drawShadowMasterAttack(state, nowMs) {
    if (state.phase !== 'warning' && state.phase !== 'attack') return;
    const warning = state.phase === 'warning';
    const color = warning ? '#ffc579' : '#ff555f';
    const pulse = .5 + Math.sin(nowMs / 90) * .5;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = warning ? 'rgba(255, 171, 90, .12)' : 'rgba(255, 61, 71, .18)';
    ctx.shadowColor = color;
    ctx.shadowBlur = warning ? 8 + pulse * 8 : 15 + pulse * 12;
    ctx.lineCap = 'round';

    if (state.patternIndex === 0) {
      if (warning) {
        ctx.setLineDash([5, 6]);
        [52, 88, 124].forEach(radius => {
          ctx.beginPath();
          ctx.arc(shadow.x, shadow.y, radius, 0, Math.PI * 2);
          ctx.stroke();
        });
      } else {
        const radius = 30 + state.phaseProgress * 104;
        ctx.lineWidth = 9;
        ctx.globalAlpha = .45 + pulse * .35;
        ctx.beginPath();
        ctx.arc(shadow.x, shadow.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = .95;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(shadow.x, shadow.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (state.patternIndex === 1) {
      const segment = getShadowMasterSweepSegment();
      ctx.setLineDash(warning ? [7, 6] : []);
      ctx.lineWidth = warning ? 7 : 13 + pulse * 4;
      ctx.beginPath();
      ctx.moveTo(segment.start.x, segment.start.y);
      ctx.lineTo(segment.end.x, segment.end.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(segment.start.x, segment.start.y);
      ctx.lineTo(segment.end.x, segment.end.y);
      ctx.stroke();
    } else {
      getShadowMasterNovaBolts(state).forEach(bolt => {
        ctx.beginPath();
        ctx.arc(bolt.x, bolt.y, warning ? 19 + pulse * 4 : 15 + pulse * 4, 0, Math.PI * 2);
        if (warning) ctx.stroke();
        else ctx.fill();
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bolt.x, bolt.y, 26 + pulse * 4, 0, Math.PI * 2);
        ctx.stroke();
      });
    }

    ctx.setLineDash([]);
    ctx.textAlign = 'center';
    ctx.font = '7px "DM Mono", monospace';
    ctx.fillStyle = warning ? '#ffe0ae' : '#ffb2a1';
    ctx.fillText(
      warning
        ? `${SHADOW_MASTER_ATTACK_PATTERNS[state.patternIndex]} · ${state.phaseRemaining.toFixed(1)}s`
        : SHADOW_MASTER_ATTACK_PATTERNS[state.patternIndex],
      shadow.x,
      shadow.y - 62 - pulse * 3
    );
    ctx.restore();
  }

  function drawShadowMaster(nowMs) {
    if (level !== 5) return;
    const state = getShadowMasterAttackState();
    drawShadowMasterAttack(state, nowMs);
    if (state.phase === 'defeated' && nowMs - shadowMaster.defeatedAt > 1350) return;

    const tutorial = state.phase === 'awakening';
    const pulse = .5 + Math.sin(nowMs / 145) * .5;
    const warning = state.phase === 'warning' || state.phase === 'attack';
    const exposed = state.phase === 'exposed';
    const struck = nowMs < shadowMaster.damageFlashUntil;
    const defeatFade = state.phase === 'defeated'
      ? Math.max(0, 1 - (nowMs - shadowMaster.defeatedAt) / 1350)
      : 1;
    const bob = Math.sin(nowMs / 260) * 2.5;
    const color = struck ? '#fff1cc' : exposed ? '#8df1d0' : warning ? '#ff5967' : '#d78be7';
    const delayedTime = shadowTime - SHADOW_TRAIL_DELAY_SECONDS;

    ctx.save();
    for (let age = SHADOW_TRAIL_VISUAL_SECONDS; age > 0; age -= .12) {
      const position = getShadowTrailPosition(shadowTrail, delayedTime - age);
      ctx.globalAlpha = (tutorial ? .025 : .035) + (SHADOW_TRAIL_VISUAL_SECONDS - age) / SHADOW_TRAIL_VISUAL_SECONDS * .12;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(position.x, position.y, 8 + age * 5, 4 + age * 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(shadow.x, shadow.y + bob);
    ctx.scale(shadow.facing, 1);
    ctx.scale(struck ? 1.08 : 1, struck ? .94 : 1);
    ctx.globalAlpha = (tutorial ? .34 : .92) * defeatFade;
    ctx.shadowColor = color;
    ctx.shadowBlur = (tutorial ? 15 : 25) + pulse * 17;
    ctx.fillStyle = 'rgba(12, 7, 22, .97)';
    ctx.beginPath();
    ctx.ellipse(0, 3, 43 + pulse * 2, 48 + pulse * 3, 0, 0, Math.PI * 2);
    ctx.fill();

    const armLift = warning ? -12 - pulse * 14 : state.phase === 'attack' ? 18 + pulse * 16 : Math.sin(nowMs / 190) * 9;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(15, 8, 24, .98)';
    ctx.beginPath();
    ctx.moveTo(-26, -16);
    ctx.quadraticCurveTo(-50, -2 + armLift, -43 - pulse * 5, 24);
    ctx.moveTo(26, -16);
    ctx.quadraticCurveTo(50, -2 + armLift, 43 + pulse * 5, 24);
    ctx.stroke();

    ctx.fillStyle = 'rgba(22, 10, 31, .99)';
    ctx.beginPath();
    ctx.moveTo(-34, -22);
    ctx.lineTo(-45, -54 - pulse * 3);
    ctx.lineTo(-23, -42);
    ctx.lineTo(-10, -70);
    ctx.lineTo(0, -48);
    ctx.lineTo(14, -72 - pulse * 2);
    ctx.lineTo(24, -42);
    ctx.lineTo(44, -55 - pulse * 3);
    ctx.lineTo(34, -18);
    ctx.lineTo(30, 30);
    ctx.quadraticCurveTo(0, 49, -30, 30);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = warning ? 'rgba(255, 112, 111, .88)' : exposed ? 'rgba(141, 241, 208, .94)' : 'rgba(209, 137, 226, .82)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.shadowBlur = 13 + pulse * 9;
    ctx.fillStyle = warning ? '#ff9b7f' : exposed ? '#c1ffe9' : '#f2b1ff';
    ctx.beginPath();
    ctx.moveTo(-18, -27);
    ctx.lineTo(-8, -23);
    ctx.lineTo(-4, -15);
    ctx.lineTo(-16, -18);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(18, -27);
    ctx.lineTo(8, -23);
    ctx.lineTo(4, -15);
    ctx.lineTo(16, -18);
    ctx.closePath();
    ctx.fill();

    ctx.shadowBlur = 19 + pulse * 10;
    ctx.fillStyle = warning ? '#ff554f' : exposed ? '#8dffd4' : '#b56cff';
    ctx.beginPath();
    ctx.moveTo(0, -5 - pulse * 2);
    ctx.lineTo(12, 8);
    ctx.lineTo(0, 24 + pulse * 2);
    ctx.lineTo(-12, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    if (exposed) {
      ctx.save();
      ctx.strokeStyle = `rgba(141, 241, 208, ${.25 + pulse * .22})`;
      ctx.shadowColor = '#8df1d0';
      ctx.shadowBlur = 15;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(shadow.x, shadow.y, 59 + pulse * 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawSecondaryShadow(nowMs) {
    if (level < 4) return;
    const tutorial = shadowTime < getShadowActivationSeconds();
    const pulse = .5 + Math.sin(nowMs / 230 + 1.4) * .5;
    const shadowDistance = Math.hypot(player.x - secondaryShadow.x, player.y - secondaryShadow.y);
    const approaching = shadowDistance <= SHADOW_WARNING_DISTANCE;
    const color = '#5bd9cb';

    ctx.save();
    const delayedTime = shadowTime - SECONDARY_SHADOW_TRAIL_DELAY_SECONDS;
    for (let age = SHADOW_TRAIL_VISUAL_SECONDS; age > 0; age -= .18) {
      const position = getShadowTrailPosition(secondaryShadowTrail, delayedTime - age);
      ctx.globalAlpha = .035 + (SHADOW_TRAIL_VISUAL_SECONDS - age) / SHADOW_TRAIL_VISUAL_SECONDS * .12;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(position.x, position.y, 2 + (SHADOW_TRAIL_VISUAL_SECONDS - age), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(secondaryShadow.x, secondaryShadow.y);
    ctx.scale(secondaryShadow.facing, 1);
    ctx.globalAlpha = tutorial ? .48 : .82;
    ctx.shadowColor = color;
    ctx.shadowBlur = 14 + pulse * 9;
    ctx.fillStyle = 'rgba(7, 18, 24, .96)';
    ctx.beginPath();
    ctx.moveTo(-12, -16);
    ctx.quadraticCurveTo(0, -25, 12, -16);
    ctx.lineTo(15, 3);
    ctx.quadraticCurveTo(12, 16, 5, 23);
    ctx.lineTo(0, 17);
    ctx.lineTo(-6, 24);
    ctx.quadraticCurveTo(-15, 12, -14, 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = tutorial ? 'rgba(117, 240, 222, .58)' : 'rgba(91, 217, 203, .9)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.shadowBlur = 6 + pulse * 4;
    ctx.fillStyle = tutorial ? '#9affed' : '#68f2de';
    ctx.fillRect(-7, -7, 4, 2);
    ctx.fillRect(4, -7, 4, 2);
    ctx.restore();

    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '7px "DM Mono", monospace';
    ctx.fillStyle = color;
    const markerOffset = Math.hypot(shadow.x - secondaryShadow.x, shadow.y - secondaryShadow.y) <= 48 ? 18 : 0;
    ctx.fillText('II · 5s', secondaryShadow.x + markerOffset, secondaryShadow.y - 31);
    ctx.restore();

    if (approaching) {
      ctx.save();
      ctx.globalAlpha = .3 + pulse * .4;
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 12 + pulse * 12;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(player.x, player.y - 7, 34 + pulse * 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '8px "DM Mono", monospace';
      ctx.fillStyle = color;
      ctx.fillText(tutorial ? 'II · 5s REPLAY' : 'II · SHADOW NEAR', player.x, player.y - 59 - pulse * 3);
      ctx.restore();
    }
  }

  function drawPlayer() {
    const walking = mode === 'playing' && player.walking;
    const stride = walking ? Math.sin(player.walk * 11) : 0;
    const bob = walking ? Math.abs(stride) * 1.2 : 0;
    const x = player.x; const y = player.y + bob;
    ctx.save();
    if (player.invulnerable > 0 && Math.floor(elapsed * 13) % 2 === 0) ctx.globalAlpha = .45;
    ctx.translate(x, y);
    ctx.scale(player.facing, 1);
    ctx.fillStyle = 'rgba(0, 0, 0, .35)';
    ctx.beginPath(); ctx.ellipse(0, 12 - bob, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(-5.5, 6);
    ctx.rotate(stride * .18);
    ctx.fillStyle = '#392d25';
    ctx.fillRect(-3.5, 0, 7, 8);
    ctx.fillStyle = '#25231f';
    ctx.fillRect(-5.5, 6, 10, 4);
    ctx.restore();
    ctx.save();
    ctx.translate(6.5, 6);
    ctx.rotate(-stride * .18);
    ctx.fillStyle = '#392d25';
    ctx.fillRect(-3.5, 0, 7, 8);
    ctx.fillStyle = '#25231f';
    ctx.fillRect(-4.5, 6, 10, 4);
    ctx.restore();
    ctx.fillStyle = '#b76840';
    ctx.beginPath(); ctx.moveTo(-10, -1); ctx.lineTo(-8, -8); ctx.lineTo(9, -8); ctx.lineTo(11, 3); ctx.lineTo(7, 9); ctx.lineTo(-8, 9); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#df9b5b'; ctx.fillRect(-8, -6, 3, 11);
    ctx.fillStyle = '#455d55';
    ctx.beginPath(); ctx.moveTo(-9, -10); ctx.lineTo(-7, -19); ctx.lineTo(7, -19); ctx.lineTo(10, -10); ctx.lineTo(6, -7); ctx.lineTo(-7, -7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7f9b7c'; ctx.fillRect(-6, -17, 3, 10);
    ctx.fillStyle = '#d7ad7d';
    ctx.beginPath(); ctx.ellipse(0, -21, 7, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#30302b';
    ctx.beginPath(); ctx.moveTo(-8, -23); ctx.quadraticCurveTo(-5, -33, 4, -30); ctx.lineTo(8, -23); ctx.lineTo(1, -25); ctx.lineTo(-4, -21); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d87f4c'; ctx.fillRect(3, -24, 5, 2);
    ctx.fillStyle = '#47362b'; ctx.fillRect(2, -21, 2, 2);
    ctx.fillStyle = '#a85e3c'; ctx.fillRect(9, -5, 4, 10);
    ctx.fillStyle = '#d69c5c'; ctx.fillRect(9, -7, 5, 4);
    ctx.restore();
  }

  function drawScene() {
    const nowMs = performance.now();
    drawBackground();
    if (level === 5) drawFinalKilnCore(nowMs);
    drawLevelFourSafeZones();
    drawThermalCracks(nowMs);
    drawCollapsingTiles(nowMs);
    drawMovingThermalCracks(nowMs);
    drawMovingObstacles(nowMs);
    drawProps();
    drawChronograph(nowMs);
    drawRelays(nowMs);
    drawKilnExit(nowMs);
    seals.forEach(drawSeal);
    if (level === 5) drawShadowMaster(nowMs);
    else drawShadow(nowMs);
    drawSecondaryShadow(nowMs);
    drawPlayer();
    drawInteractionPrompt(nowMs);
    if (mode === 'title' || mode === 'instructions') {
      const vignette = ctx.createLinearGradient(0, 0, W, 0);
      vignette.addColorStop(0, 'rgba(10, 11, 10, .58)');
      vignette.addColorStop(.52, 'rgba(10, 11, 10, .16)');
      vignette.addColorStop(1, 'rgba(10, 11, 10, .02)');
      ctx.fillStyle = vignette; ctx.fillRect(0, 0, W, H);
    }
  }

  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function blocked(x, y) {
    const box = { x: x - player.w / 2, y: y - player.h / 2, w: player.w, h: player.h };
    return walls.some(wall => overlaps(box, wall))
      || obstacles.some(item => overlaps(box, item))
      || (!exitUnlocked && overlaps(box, kilnExit.collider));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    toastTimer = 1.7;
  }

  function updateHud() {
    scoreValue.textContent = String(player.score).padStart(2, '0');
    scoreTotal.textContent = String(seals.length).padStart(2, '0');
    syncTotal.textContent = String(chronographNodes.length);
    relayTotal.textContent = String(relays.length);
    const levelName = level === 5 ? 'THE FINAL KILN'
      : level === 4 ? 'THE CHRONOGRAPH FORTRESS'
      : level === 3 ? 'THE SHADOW CHAMBER'
      : level === 2 ? 'THE BURNING PASSAGE' : 'THE FIRST FIRING';
    const chapterRoman = level === 5 ? 'V' : level === 4 ? 'IV' : level === 3 ? 'III' : level === 2 ? 'II' : 'I';
    chapterNumber.textContent = String(level).padStart(2, '0');
    chapterName.textContent = levelName;
    chapterLabel.innerHTML = `<span class="live-dot"></span> CHAPTER ${chapterRoman} <b>/</b> ${levelName}`;
    roomCaption.textContent = levelName;
    controlsCaption.innerHTML = level === 5
      ? 'WASD / ARROWS MOVE <b>·</b> E SYNC FIVE LAPS &amp; TUNE RELAYS'
      : level === 4
      ? 'WASD / ARROWS MOVE <b>·</b> E SYNC FOUR LAPS &amp; TUNE RELAYS'
      : level >= 2 ? 'WASD / ARROWS MOVE <b>·</b> E SYNC THREE HANDS &amp; TUNE RELAYS'
        : 'WASD / ARROWS MOVE <b>·</b> E SYNC BOTH NODES ON BEAT';
    hud.classList.toggle('level-two', level === 2);
    hud.classList.toggle('level-three', level === 3);
    hud.classList.toggle('level-four', level === 4);
    hud.classList.toggle('level-five', level === 5);
    const relayChallengeActive = level >= 2 && gamePhase === 'relays';
    relayWindow.hidden = !relayChallengeActive;
    relaySequence.hidden = !relayChallengeActive;
    if (relaySequence.childElementCount !== relays.length) {
      relaySequence.replaceChildren(...relays.map((relay, index) => {
        const step = document.createElement('span');
        step.dataset.relayStep = String(index);
        step.append(document.createTextNode(relay.label));
        const timing = document.createElement('b');
        timing.textContent = relay.phaseOffsetMs === 0 ? '0.00' : `+${(relay.phaseOffsetMs / 1000).toFixed(2)}`;
        step.append(timing);
        return step;
      }));
    }
    const nextRelayIndex = relays.findIndex(relay => !relay.synchronized);
    relaySequence.querySelectorAll('[data-relay-step]').forEach((step, index) => {
      step.classList.toggle('complete', relays[index]?.synchronized === true);
      step.classList.toggle('next', relayChallengeActive && index === nextRelayIndex);
    });
    collectibleLabel.textContent = level >= 2 ? 'KILN EMBERS' : 'KILN SEALS';
    healthIcons.innerHTML = `${'<span>◆</span>'.repeat(player.health)}${'<span class="lost-heart">◇</span>'.repeat(player.maxHealth - player.health)}`;
    healthIcons.setAttribute('aria-label', `${player.health} of ${player.maxHealth} health remaining`);
    const synchronizedCount = chronographNodes.filter(node => node.synchronized).length;
    syncValue.textContent = String(synchronizedCount);
    if (syncMeter.childElementCount !== chronographNodes.length) {
      syncMeter.replaceChildren(...chronographNodes.map(() => document.createElement('span')));
    }
    syncMeter.querySelectorAll('span').forEach((segment, index) => {
      segment.classList.toggle('filled', index < synchronizedCount);
    });
    syncMeter.setAttribute('aria-label', `${synchronizedCount} of ${chronographNodes.length} nodes synchronized`);
    const relayCount = relays.filter(relay => relay.synchronized).length;
    relayValue.textContent = String(relayCount);
    if (relayMeter.childElementCount !== relays.length) {
      relayMeter.replaceChildren(...relays.map(() => document.createElement('span')));
    }
    relayMeter.querySelectorAll('span').forEach((segment, index) => {
      segment.classList.toggle('filled', index < relayCount);
    });
    relayMeter.setAttribute('aria-label', `${relayCount} of ${relays.length} relays synchronized`);
    levelTimerLabel.hidden = level < 2;
    levelTimerValue.hidden = level < 2;
    levelTimerLabel.textContent = level === 5 ? 'KILN TIMER'
      : level === 4 ? 'FORTRESS TIMER' : level === 3 ? 'CHAMBER TIMER' : 'PASSAGE TIMER';
    checkpointStatus.hidden = level < 3;
    shadowStatus.hidden = level < 3;
    secondaryShadowStatus.hidden = level < 4;
    thermalStatus.hidden = level < 3;
    environmentStatus.hidden = level < 4;
    floorStatus.hidden = level < 4;
    escapeStatus.hidden = level < 4 || gamePhase !== 'escape';
    if (escapeStatus.hidden) escapeStatus.classList.remove('urgent');
    lapIndicators.hidden = level < 4;
    updateShadowMasterHud();
  }

  function finish(won, reason = '') {
    if (mode !== 'playing') return;
    if (won) {
      recordCompletedPhase('exit');
      if (!runStats.completedLevels.includes(level)) {
        runStats.completedLevels.push(level);
        runStats.totalScore += player.score;
      }
    }
    mode = won ? 'won' : 'lost';
    hud.hidden = true;
    completionScreen.hidden = true;
    if (won && level === 5) {
      const syncAttempts = runStats.perfectSyncs + runStats.goodSyncs + runStats.missedSyncs;
      const successfulSyncs = runStats.perfectSyncs + runStats.goodSyncs;
      const accuracy = syncAttempts ? Math.round(successfulSyncs / syncAttempts * 100) : 0;
      const record = {
        completed: true,
        totalScore: runStats.totalScore,
        completedLevels: [...runStats.completedLevels],
        completedPhases: [...runStats.completedPhases],
        timeTakenSeconds: Math.floor(runStats.playTimeSeconds),
        performance: {
          syncAccuracyPercent: accuracy,
          perfectSyncs: runStats.perfectSyncs,
          goodSyncs: runStats.goodSyncs,
          missedSyncs: runStats.missedSyncs,
          damageTaken: runStats.damageTaken,
          healthRemaining: player.health
        },
        completedAt: new Date().toISOString()
      };
      completionScore.textContent = String(record.totalScore);
      completionLevels.textContent = `${record.completedLevels.length} / 5`;
      completionPhases.textContent = `${record.completedPhases.length} / 20`;
      completionTime.textContent = formatRunTime(record.timeTakenSeconds);
      completionPerformance.textContent = `${accuracy}% SYNC ACCURACY · ${record.performance.perfectSyncs} PERFECT · ${record.performance.goodSyncs} GOOD · ${record.performance.missedSyncs} MISSED · ${record.performance.damageTaken} HITS · ${record.performance.healthRemaining}/${player.maxHealth} HP`;
      completionSaveStatus.textContent = saveCompletedGame(record);
      resultScreen.hidden = true;
      completionScreen.hidden = false;
      return;
    }
    const levelComplete = won && level === 1;
    const completionTitle = level === 5 ? 'The Final Kiln<br><em>mastered.</em>'
      : level === 4 ? 'Chronograph Fortress<br><em>breached.</em>'
      : level === 3 ? 'Shadow Chamber<br><em>survived.</em>'
      : level === 2 ? 'Passage<br><em>conquered.</em>' : 'The kiln<br><em>remembers.</em>';
    document.getElementById('result-kicker').textContent = won && level >= 2 ? `LEVEL 0${level} VICTORY` : won ? `LEVEL ${level} COMPLETE` : 'THE EMBERS FADE';
    document.getElementById('result-title').innerHTML = won ? completionTitle : 'Ashes<br><em>and echoes.</em>';
    document.getElementById('result-copy').textContent = won
      ? level === 5 ? 'All five lap hands and relays were synchronized, the Shadow Master was banished, and you reached the north gate before the final countdown ended.'
        : level === 4 ? 'All four lap hands and staggered relays are aligned. You reached the north gate before the escape window closed.'
        : level === 3 ? 'The three chronograph nodes and all relays are aligned. You survived the shadow and thermal cracks.'
          : level === 2 ? 'All three relays are aligned. You escaped the Burning Passage and opened the way to the next chapter.'
            : 'Both staggered relays are in phase. The south kiln gate stands open.'
      : reason || 'The furnace heat was too much. The chamber will wait for you.';
    document.getElementById('restart-button').hidden = levelComplete;
    const retryLabel = level >= 3 && !won ? 'Resume from Checkpoint' : won ? 'Replay Level ' + level : 'Try Again';
    document.getElementById('restart-button').innerHTML = `<span aria-hidden="true">↻</span> ${retryLabel}`;
    document.getElementById('continue-button').hidden = !(won && level === 1);
    document.getElementById('continue-level3-button').hidden = !(won && level === 2);
    document.getElementById('continue-level4-button').hidden = !(won && level === 3);
    document.getElementById('continue-level5-button').hidden = !(won && level === 4);
    document.getElementById('title-button').hidden = levelComplete;
    document.getElementById('result-foot-label').textContent = won ? `LEVEL 0${level} COMPLETE` : 'THE CHAMBER WILL WAIT';
    resultScreen.hidden = false;
  }

  function saveCheckpoint(label) {
    if (level < 3) return;
    levelCheckpoint = {
      label,
      x: player.x,
      y: player.y,
      facing: player.facing,
      score: player.score,
      phase: gamePhase,
      exitUnlocked,
      collectedSeals: seals.map(seal => seal.collected),
      synchronizedNodes: chronographNodes.map(node => ({
        synchronized: node.synchronized,
        markedAngle: node.markedAngle,
        syncGrade: node.syncGrade
      })),
      synchronizedRelays: relays.map(relay => ({
        synchronized: relay.synchronized,
        activatedAt: relay.activatedAt,
        syncGrade: relay.syncGrade
      })),
      shadowMasterHealth: level === 5 ? shadowMaster.health : null
    };
    checkpointStatus.textContent = `CHECKPOINT · ${label}`;
  }

  function enterGameplay() {
    mode = 'playing';
    startScreen.hidden = true;
    instructionsScreen.hidden = true;
    resultScreen.hidden = true;
    completionScreen.hidden = true;
    nextChapterScreen.hidden = true;
    levelThreeScreen.hidden = true;
    levelFourScreen.hidden = true;
    levelFiveScreen.hidden = true;
    hud.hidden = false;
    document.getElementById('continue-button').hidden = true;
    document.getElementById('continue-level3-button').hidden = true;
    document.getElementById('continue-level4-button').hidden = true;
    document.getElementById('continue-level5-button').hidden = true;
    document.getElementById('restart-button').hidden = false;
    document.getElementById('title-button').hidden = false;
  }

  function resumeCheckpoint() {
    const checkpoint = levelCheckpoint;
    if (!checkpoint) throw new Error(`Level ${level} checkpoint is unavailable.`);

    player.x = checkpoint.x;
    player.y = checkpoint.y;
    player.maxHealth = 5;
    player.health = player.maxHealth;
    if (level === 5) {
      shadowMaster.health = typeof checkpoint.shadowMasterHealth === 'number'
        ? checkpoint.shadowMasterHealth
        : SHADOW_MASTER_MAX_HEALTH;
      shadowMaster.damageFlashUntil = 0;
      shadowMaster.defeatedAt = 0;
    }
    player.score = checkpoint.score;
    player.facing = checkpoint.facing;
    player.invulnerable = level >= 4 ? 1.5 : 0;
    player.walk = 0;
    player.walking = false;
    seals.forEach((seal, index) => { seal.collected = checkpoint.collectedSeals[index]; });
    chronographNodes.forEach((node, index) => {
      const savedNode = checkpoint.synchronizedNodes[index];
      node.synchronized = savedNode.synchronized;
      node.markedAngle = savedNode.markedAngle;
      node.feedbackUntil = 0;
      node.syncGrade = savedNode.syncGrade || null;
    });
    const nowMs = performance.now();
    relays.forEach((relay, index) => {
      const savedRelay = checkpoint.synchronizedRelays[index];
      relay.synchronized = savedRelay.synchronized;
      relay.activatedAt = savedRelay.activatedAt ? nowMs : 0;
      relay.feedbackUntil = 0;
      relay.syncGrade = savedRelay.syncGrade || null;
    });
    gamePhase = checkpoint.phase;
    exitUnlocked = checkpoint.exitUnlocked;
    beatEpoch = nowMs;
    levelDeadlineMs = nowMs + getLevelTimeLimitMs();
    relayDeadlineMs = gamePhase === 'relays' ? nowMs + getRelayWindowMs() : 0;
    escapeDeadlineMs = gamePhase === 'escape' ? nowMs + getEscapeWindowMs() : 0;
    damageTimer = 0;
    if (level < 4) thermalHazardTime = 0;
    shadowTime = 0;
    shadow.x = player.x;
    shadow.y = player.y;
    shadow.facing = player.facing;
    shadowTrail.length = 0;
    shadowTrail.push({ time: -SHADOW_TRAIL_DELAY_SECONDS, x: player.x, y: player.y });
    shadowTrail.push({ time: 0, x: player.x, y: player.y });
    secondaryShadow.x = player.x;
    secondaryShadow.y = player.y;
    secondaryShadow.facing = player.facing;
    secondaryShadowTrail.length = 0;
    if (level >= 4) {
      secondaryShadowTrail.push({ time: -SECONDARY_SHADOW_TRAIL_DELAY_SECONDS, x: player.x, y: player.y });
      secondaryShadowTrail.push({ time: 0, x: player.x, y: player.y });
    }
    keys.clear();
    updateHud();
    checkpointStatus.textContent = `CHECKPOINT · ${checkpoint.label}`;
    enterGameplay();
    showToast(`CHECKPOINT RESTORED · ${checkpoint.label}`);
  }

  function showLevelFourIntro() {
    resultScreen.hidden = true;
    nextChapterScreen.hidden = true;
    levelThreeScreen.hidden = true;
    levelFourScreen.hidden = false;
    levelFiveScreen.hidden = true;
    hud.hidden = true;
    mode = 'chapter4';
    chapterNumber.textContent = '04';
    chapterName.textContent = 'THE CHRONOGRAPH FORTRESS';
    chapterLabel.innerHTML = '<span class="live-dot"></span> CHAPTER IV <b>/</b> THE CHRONOGRAPH FORTRESS';
    roomCaption.textContent = 'CHAPTER IV · THE CHRONOGRAPH FORTRESS';
  }

  function showLevelFiveIntro() {
    startScreen.hidden = true;
    instructionsScreen.hidden = true;
    resultScreen.hidden = true;
    nextChapterScreen.hidden = true;
    levelThreeScreen.hidden = true;
    levelFourScreen.hidden = true;
    levelFiveScreen.hidden = false;
    hud.hidden = true;
    mode = 'chapter5';
    chapterNumber.textContent = '05';
    chapterName.textContent = 'THE FINAL KILN';
    chapterLabel.innerHTML = '<span class="live-dot"></span> CHAPTER V <b>/</b> THE FINAL KILN';
    roomCaption.textContent = 'CHAPTER V · THE FINAL KILN';
  }

  function configureLevel(levelNumber) {
    level = levelNumber;
    levelCheckpoint = null;
    if (level === 2) {
      walls = levelTwoWalls;
      obstacles = levelTwoObstacles;
      heatZones = levelTwoHeatZones;
      seals = levelTwoSeals;
      chronographNodes = levelTwoNodes;
      relays = levelTwoRelays;
      kilnExit = levelTwoExit;
    } else if (level === 3) {
      walls = levelThreeWalls;
      obstacles = levelThreeObstacles;
      heatZones = levelThreeHeatZones;
      seals = levelThreeSeals;
      chronographNodes = levelThreeNodes;
      relays = levelThreeRelays;
      kilnExit = levelThreeExit;
    } else if (level === 4) {
      walls = levelFourWalls;
      obstacles = levelFourObstacles;
      heatZones = [];
      seals = levelFourSeals;
      chronographNodes = levelFourNodes;
      relays = levelFourRelays;
      kilnExit = levelFourExit;
    } else if (level === 5) {
      walls = levelFiveWalls;
      obstacles = levelFiveObstacles;
      heatZones = [];
      seals = levelFiveSeals;
      chronographNodes = levelFiveNodes;
      relays = levelFiveRelays;
      kilnExit = levelFiveExit;
    } else {
      walls = levelOneWalls;
      obstacles = levelOneObstacles;
      heatZones = levelOneHeatZones;
      seals = levelOneSeals;
      chronographNodes = levelOneNodes;
      relays = levelOneRelays;
      kilnExit = levelOneExit;
    }
    gamePhase = 'seals';
    exitUnlocked = false;
    relayDeadlineMs = 0;
    escapeDeadlineMs = 0;
    levelDeadlineMs = 0;
    updateHud();
  }

  function resetGame() {
    player.x = 480; player.y = level >= 2 ? 540 : 336; player.maxHealth = level >= 2 ? 5 : 3; player.health = player.maxHealth; player.score = 0; player.invulnerable = 0; player.walk = 0; player.walking = false;
    seals.forEach(seal => { seal.collected = false; });
    chronographNodes.forEach(node => {
      node.markedAngle = null;
      node.synchronized = false;
      node.feedbackUntil = 0;
      node.syncGrade = null;
    });
    relays.forEach(relay => {
      relay.synchronized = false;
      relay.feedbackUntil = 0;
      relay.activatedAt = 0;
      relay.syncGrade = null;
    });
    exitUnlocked = false;
    gamePhase = 'seals';
    relayDeadlineMs = 0;
    escapeDeadlineMs = 0;
    levelDeadlineMs = 0;
    damageTimer = 0;
    shadowMaster.health = SHADOW_MASTER_MAX_HEALTH;
    shadowMaster.damageFlashUntil = 0;
    shadowMaster.defeatedAt = 0;
    thermalHazardTime = 0;
    shadowTime = 0;
    shadow.x = player.x;
    shadow.y = player.y;
    shadow.facing = 1;
    shadowTrail.length = 0;
    secondaryShadow.x = player.x;
    secondaryShadow.y = player.y;
    secondaryShadow.facing = 1;
    secondaryShadowTrail.length = 0;
    if (level >= 3) {
      shadowTrail.push({ time: -SHADOW_TRAIL_DELAY_SECONDS, x: player.x, y: player.y });
      shadowTrail.push({ time: 0, x: player.x, y: player.y });
      if (level >= 4) {
        secondaryShadowTrail.push({ time: -SECONDARY_SHADOW_TRAIL_DELAY_SECONDS, x: player.x, y: player.y });
        secondaryShadowTrail.push({ time: 0, x: player.x, y: player.y });
      }
      saveCheckpoint('ENTRY');
    }
    keys.clear();
    updateHud();
  }

  function startGame() {
    if (level === 1) runStats = createRunStats();
    if (level >= 3) levelCheckpoint = null;
    resetGame();
    beatEpoch = performance.now();
    levelDeadlineMs = level >= 2 ? beatEpoch + getLevelTimeLimitMs() : 0;
    enterGameplay();
    showToast(level === 5
      ? 'FINAL KILN IGNITED · MASTER AWAKENS IN 22s · THERMAL LIVE'
      : level === 4
      ? 'FORTRESS ONLINE · ALIGN FOUR LAPS · SHADOW + THERMAL LIVE'
      : level === 3 ? 'SHADOW TUTORIAL · SAFE FOR 10 SECONDS · KEEP MOVING'
        : level === 2 ? 'FIND FIVE EMBERS · SYNC THREE CHRONOGRAPH HANDS' : 'FIND THE FIVE KILN SEALS');
  }

  function showLevelTwoIntro() {
    configureLevel(2);
    startScreen.hidden = true;
    instructionsScreen.hidden = true;
    resultScreen.hidden = true;
    levelThreeScreen.hidden = true;
    levelFourScreen.hidden = true;
    levelFiveScreen.hidden = true;
    nextChapterScreen.hidden = false;
    hud.hidden = true;
    mode = 'chapter2';
  }

  function returnToTitle() {
    configureLevel(1);
    resetGame();
    runStats = createRunStats();
    nextChapterScreen.hidden = true;
    levelThreeScreen.hidden = true;
    levelFourScreen.hidden = true;
    levelFiveScreen.hidden = true;
    resultScreen.hidden = true;
    completionScreen.hidden = true;
    startScreen.hidden = false;
    hud.hidden = true;
    mode = 'title';
  }

  function update(dt) {
    if (mode !== 'playing') return;
    runStats.playTimeSeconds += dt;
    if (level >= 2) thermalHazardTime += dt;
    updateMovingThermalCrackHud();
    updateLevelFourHazardHud();
    const startX = player.x;
    const startY = player.y;
    let dx = 0; let dy = 0;
    if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
    if (keys.has('d') || keys.has('arrowright')) dx += 1;
    if (keys.has('w') || keys.has('arrowup')) dy -= 1;
    if (keys.has('s') || keys.has('arrowdown')) dy += 1;
    if (dx || dy) {
      const magnitude = Math.hypot(dx, dy);
      dx = dx / magnitude * player.speed * dt;
      dy = dy / magnitude * player.speed * dt;
      if (dx !== 0) player.facing = Math.sign(dx);
    }
    const nextX = player.x + dx;
    if (!blocked(nextX, player.y)) player.x = nextX;
    const nextY = player.y + dy;
    if (!blocked(player.x, nextY)) player.y = nextY;
    player.walking = player.x !== startX || player.y !== startY;
    if (player.walking) player.walk += dt;

    const box = { x: player.x - player.w / 2, y: player.y - player.h / 2, w: player.w, h: player.h };
    updateShadow(dt);
    updateShadowMasterHud();
    seals.forEach(seal => {
      if (!seal.collected && Math.hypot(player.x - seal.x, player.y - seal.y) < 23) {
        seal.collected = true;
        player.score += 100;
        updateHud();
        showToast(`${level >= 2 ? 'KILN EMBER' : 'KILN SEAL'} RECOVERED  ·  ${player.score / 100} / ${seals.length}`);
        if (seals.every(item => item.collected)) {
          recordCompletedPhase('embers');
          gamePhase = 'chronograph';
          saveCheckpoint('EMBER CIRCUIT');
          showToast(level === 5 ? 'EMBER CIRCUIT COMPLETE · ALIGN FIVE CHRONOGRAPH LAPS'
            : level === 4 ? 'EMBER CIRCUIT COMPLETE · ALIGN FOUR CHRONOGRAPH LAPS'
            : level >= 2 ? 'EMBER CIRCUIT COMPLETE · SYNC THREE STAGGERED HANDS'
              : 'SEALS COMPLETE · SYNC BOTH CHRONOGRAPH DIALS');
        }
      }
    });

    const touchingThermalCrack = level === 2 && levelTwoThermalCracks.some(crack =>
      getThermalCrackPhase(crack) === 'active' && overlaps(box, crack)
    );
    const inEnvironmentalSafeZone = isInEnvironmentalSafeZone(player.x, player.y);
    const touchingMovingThermalCrack = level >= 3 && !inEnvironmentalSafeZone && getMovingThermalCracks().some(crack =>
      getMovingThermalCrackPhase(crack) === 'active' && overlaps(box, getMovingThermalCrackBounds(crack))
    );
    const touchingCollapsingTile = level >= 4 && !inEnvironmentalSafeZone && getCollapsingTiles().some(tile =>
      getCollapsingTileState(tile).phase === 'collapsed' && overlaps(box, tile)
    );
    const touchingMovingObstacle = level >= 4 && !inEnvironmentalSafeZone && getMovingObstacles().some(obstacle => {
      const state = getMovingObstacleState(obstacle);
      return state.phase === 'active' && overlaps(box, getMovingObstacleBounds(obstacle, state));
    });
    const shadowActive = level >= 3 && shadowTime >= getShadowActivationSeconds();
    const shadowMasterAttackState = getShadowMasterAttackState();
    const touchingPrimaryShadow = shadowActive
      && (level !== 5 || shadowMaster.health > 0)
      && Math.hypot(player.x - shadow.x, player.y - shadow.y)
        <= (level === 5 ? SHADOW_MASTER_BODY_COLLISION_RADIUS : SHADOW_COLLISION_DISTANCE);
    const touchingSecondaryShadow = level >= 4 && shadowActive
      && Math.hypot(player.x - secondaryShadow.x, player.y - secondaryShadow.y) <= SHADOW_COLLISION_DISTANCE;
    const touchingBossAttack = level === 5 && shadowActive
      && isShadowMasterAttackCollision(player.x, player.y, shadowMasterAttackState);
    const touchingShadow = touchingPrimaryShadow || touchingSecondaryShadow || touchingBossAttack;
    const inHeat = heatZones.some(zone => overlaps(box, zone)) || touchingThermalCrack
      || touchingMovingThermalCrack || touchingCollapsingTile || touchingMovingObstacle || touchingShadow;
    if (player.invulnerable > 0) player.invulnerable = Math.max(0, player.invulnerable - dt);
    if (inHeat && player.invulnerable <= 0) {
      damageTimer += dt;
      if (damageTimer >= .55) {
        damageTimer = 0;
        player.health -= 1;
        runStats.damageTaken += 1;
        player.invulnerable = 1.1;
        updateHud();
        const shadowHitMessage = level === 5
          ? touchingBossAttack
            ? `SHADOW MASTER · ${SHADOW_MASTER_ATTACK_PATTERNS[shadowMasterAttackState.patternIndex]} STRIKE`
            : 'SHADOW MASTER CAUGHT YOU · BREAK FROM THE ECHO'
          : level >= 4
          ? touchingPrimaryShadow && touchingSecondaryShadow ? 'BOTH SHADOWS CAUGHT YOU · KEEP MOVING'
            : touchingSecondaryShadow ? 'SHADOW II CAUGHT YOU · KEEP MOVING' : 'SHADOW I CAUGHT YOU · KEEP MOVING'
          : 'THE SHADOW CAUGHT YOU · KEEP MOVING';
        const shadowDeathReason = level === 5
          ? touchingBossAttack
            ? `The Shadow Master struck with ${SHADOW_MASTER_ATTACK_PATTERNS[shadowMasterAttackState.patternIndex]}. Leave the marked attack zone before it turns red.`
            : 'The Shadow Master caught your delayed route. Break away from the echo and use its attack warnings to find safe openings.'
          : level >= 4
          ? touchingPrimaryShadow && touchingSecondaryShadow ? 'Both shadows caught you. Keep moving and use the warnings to stay ahead.'
            : touchingSecondaryShadow ? 'Shadow II caught you. Keep moving and use the warning to stay ahead.'
              : 'Shadow I caught you. Keep moving and use the warning to stay ahead.'
          : 'The shadow caught you. Keep moving and use the warning to stay ahead.';
        const environmentalHitMessage = touchingMovingObstacle
          ? 'MOVING MECHANISM STRIKES · TAKE THE BYPASS'
          : touchingCollapsingTile ? 'FLOOR TILE COLLAPSES · MOVE TO STABLE GROUND'
            : touchingMovingThermalCrack ? 'MOVING THERMAL CRACK BURNS · MOVE TO A SAFE TILE'
              : touchingThermalCrack ? 'THERMAL CRACK BURNS  ·  STEP AWAY' : 'THE HEAT BITES  ·  STEP AWAY';
        showToast(touchingShadow
          ? shadowHitMessage
          : environmentalHitMessage);
        if (player.health <= 0) {
          const reason = level >= 3
            ? touchingShadow ? shadowDeathReason
              : touchingMovingObstacle ? 'The moving mechanisms overwhelmed your health. Watch their warning countdowns and use the side bypasses.'
                : touchingCollapsingTile ? 'The collapsing floor overwhelmed your health. Leave tiles during their warning countdown.'
              : 'The moving thermal cracks overwhelmed your health. Watch their warning cycle and move to a safe tile.'
            : undefined;
          finish(false, reason);
        }
      }
    } else {
      damageTimer = 0;
    }

    if (exitUnlocked && Math.hypot(player.x - kilnExit.x, player.y - kilnExit.y) <= 32) finish(true);
  }

  function frame(timestamp) {
    const dt = Math.min((timestamp - lastTime) / 1000 || 0, .04);
    const nowMs = performance.now();
    lastTime = timestamp;
    elapsed += dt;
    if (toastTimer > 0) {
      toastTimer -= dt;
      if (toastTimer <= 0) toast.classList.remove('visible');
    }
    update(dt);
    updateLevelTimer(nowMs);
    updateRelayCountdown(nowMs);
    updateEscapeCountdown(nowMs);
    updateBeatIndicator(nowMs);
    drawScene(nowMs);
    requestAnimationFrame(frame);
  }

  document.getElementById('play-button').addEventListener('click', () => {
    configureLevel(1);
    startGame();
  });
  document.getElementById('instructions-play-button').addEventListener('click', () => {
    configureLevel(1);
    startGame();
  });
  document.getElementById('instructions-button').addEventListener('click', () => {
    startScreen.hidden = true;
    instructionsScreen.hidden = false;
    mode = 'instructions';
  });
  document.getElementById('back-button').addEventListener('click', () => {
    instructionsScreen.hidden = true;
    startScreen.hidden = false;
    mode = 'title';
  });
  document.getElementById('restart-button').addEventListener('click', () => {
    if (level >= 3 && mode === 'lost') resumeCheckpoint();
    else startGame();
  });
  document.getElementById('continue-button').addEventListener('click', () => {
    resultScreen.hidden = true;
    showLevelTwoIntro();
  });
  document.getElementById('continue-level3-button').addEventListener('click', () => {
    resultScreen.hidden = true;
    levelThreeScreen.hidden = false;
  });
  document.getElementById('continue-level4-button').addEventListener('click', showLevelFourIntro);
  document.getElementById('continue-level5-button').addEventListener('click', showLevelFiveIntro);
  document.getElementById('level3-title-button').addEventListener('click', returnToTitle);
  document.getElementById('level4-title-button').addEventListener('click', returnToTitle);
  document.getElementById('level5-title-button').addEventListener('click', returnToTitle);
  document.getElementById('start-level2-button').addEventListener('click', startGame);
  document.getElementById('start-level3-button').addEventListener('click', () => {
    configureLevel(3);
    startGame();
  });
  document.getElementById('start-level4-button').addEventListener('click', () => {
    configureLevel(4);
    startGame();
  });
  document.getElementById('start-level5-button').addEventListener('click', () => {
    configureLevel(5);
    startGame();
  });
  document.getElementById('return-to-title-button').addEventListener('click', () => {
    returnToTitle();
  });
  document.getElementById('title-button').addEventListener('click', () => {
    returnToTitle();
  });
  document.getElementById('restart-game-button').addEventListener('click', () => {
    configureLevel(1);
    startGame();
  });
  document.getElementById('completion-menu-button').addEventListener('click', returnToTitle);

  window.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
    if (key === 'e' && !event.repeat && mode === 'playing') interactWithChronograph();
    keys.add(key);
  });
  window.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
  window.addEventListener('blur', () => keys.clear());

  updateHud();
  drawScene();
  requestAnimationFrame(frame);
})();
