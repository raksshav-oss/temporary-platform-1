'use strict';

(() => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const timerEl = document.getElementById('timer');
  const scoreEl = document.getElementById('score');
  const progressFill = document.getElementById('progressFill');
  const gameMessage = document.getElementById('gameMessage');
  const canvasTip = document.getElementById('canvasTip');
  const completionCard = document.getElementById('completionCard');
  const finalTime = document.getElementById('finalTime');
  const finalScore = document.getElementById('finalScore');
  const phaseLock = document.getElementById('phaseLock');
  const phaseUnlockBadge = document.getElementById('phaseUnlockBadge');
  const phaseLabel = document.getElementById('phaseLabel');
  const phaseName = document.getElementById('phaseName');
  const gameEyebrow = document.getElementById('gameEyebrow');
  const gameTitle = document.getElementById('gameTitle');
  const gameSubtitle = document.getElementById('gameSubtitle');
  const completionEyebrow = document.getElementById('completionEyebrow');
  const completionTitle = document.getElementById('completionTitle');
  const completionCopy = document.getElementById('completionCopy');
  const phase1Button = document.getElementById('phase1Button');
  const phase2Button = document.getElementById('phase2Button');
  const phase3Button = document.getElementById('phase3Button');
  const phase4Button = document.getElementById('phase4Button');
  const phase5Button = document.getElementById('phase5Button');
  const phase6Button = document.getElementById('phase6Button');
  const phase7Button = document.getElementById('phase7Button');
  const phase8Button = document.getElementById('phase8Button');
  const phase9Button = document.getElementById('phase9Button');
  const phase10Button = document.getElementById('phase10Button');
  const phase11Button = document.getElementById('phase11Button');
  const phase12Button = document.getElementById('phase12Button');
  const phase13Button = document.getElementById('phase13Button');
  const phase14Button = document.getElementById('phase14Button');
  const phase15Button = document.getElementById('phase15Button');
  const phase16Button = document.getElementById('phase16Button');
  const phase17Button = document.getElementById('phase17Button');
  const phase18Button = document.getElementById('phase18Button');
  const phase19Button = document.getElementById('phase19Button');
  const phase20Button = document.getElementById('phase20Button');
  const phase21Button = document.getElementById('phase21Button');
  const phase22Button = document.getElementById('phase22Button');
  const phase23Button = document.getElementById('phase23Button');
  const phase24Button = document.getElementById('phase24Button');
  const phase25Button = document.getElementById('phase25Button');
  const phase26Button = document.getElementById('phase26Button');
  const phase27Button = document.getElementById('phase27Button');
  const phase28Button = document.getElementById('phase28Button');
  const phase29Button = document.getElementById('phase29Button');
  const phase30Button = document.getElementById('phase30Button');
  const phase31Button = document.getElementById('phase31Button');
  const phase32Button = document.getElementById('phase32Button');
  const phase33Button = document.getElementById('phase33Button');
  const phase34Button = document.getElementById('phase34Button');
  const phase35Button = document.getElementById('phase35Button');

  const VIEW_W = 960;
  const VIEW_H = 540;
  let WORLD_W = 4700;
  const FLOOR_Y = 450;
  const GRAVITY = 1850;
  const RUN_SPEED = 315;
  const JUMP_SPEED = 690;
  const SWIM_STROKE_SPEED = 450;
  const PLAYER_W = 34;
  const PLAYER_H = 48;
  let FINISH_X = 4480;
  const SAVE_KEY = 'temporary-platforms-phase2-unlocked';
  const SAVE_PHASE3_KEY = 'temporary-platforms-phase3-unlocked';
  const SAVE_PHASE4_KEY = 'temporary-platforms-phase4-unlocked';
  const SAVE_PHASE5_KEY = 'temporary-platforms-phase5-unlocked';
  const SAVE_PHASE6_KEY = 'temporary-platforms-phase6-unlocked';
  const SAVE_PHASE7_KEY = 'temporary-platforms-phase7-unlocked';
  const SAVE_LEVEL2_KEY = 'temporary-platforms-level2-unlocked';
  const SAVE_PHASE9_KEY = 'temporary-platforms-phase9-unlocked';
  const SAVE_PHASE10_KEY = 'temporary-platforms-phase10-unlocked';
  const SAVE_PHASE11_KEY = 'temporary-platforms-phase11-unlocked';
  const SAVE_PHASE12_KEY = 'temporary-platforms-phase12-unlocked';
  const SAVE_PHASE13_KEY = 'temporary-platforms-phase13-unlocked';
  const SAVE_PHASE14_KEY = 'temporary-platforms-phase14-unlocked';
  const SAVE_PHASE15_KEY = 'temporary-platforms-phase15-unlocked';
  const SAVE_PHASE16_KEY = 'temporary-platforms-phase16-unlocked';
  const SAVE_PHASE17_KEY = 'temporary-platforms-phase17-unlocked';
  const SAVE_PHASE18_KEY = 'temporary-platforms-phase18-unlocked';
  const SAVE_PHASE19_KEY = 'temporary-platforms-phase19-unlocked';
  const SAVE_PHASE20_KEY = 'temporary-platforms-phase20-unlocked';
  const SAVE_PHASE21_KEY = 'temporary-platforms-phase21-unlocked';
  const SAVE_PHASE22_KEY = 'temporary-platforms-phase22-unlocked';
  const SAVE_PHASE23_KEY = 'temporary-platforms-phase23-unlocked';
  const SAVE_PHASE24_KEY = 'temporary-platforms-phase24-unlocked';
  const SAVE_PHASE25_KEY = 'temporary-platforms-phase25-unlocked';
  const SAVE_PHASE26_KEY = 'temporary-platforms-phase26-unlocked';
  const SAVE_PHASE27_KEY = 'temporary-platforms-phase27-unlocked';
  const SAVE_PHASE28_KEY = 'temporary-platforms-phase28-unlocked';
  const SAVE_PHASE29_KEY = 'temporary-platforms-phase29-unlocked';
  const SAVE_PHASE30_KEY = 'temporary-platforms-phase30-unlocked';
  const SAVE_PHASE31_KEY = 'temporary-platforms-phase31-unlocked';
  const SAVE_PHASE32_KEY = 'temporary-platforms-phase32-unlocked';
  const SAVE_PHASE33_KEY = 'temporary-platforms-phase33-unlocked';
  const SAVE_PHASE34_KEY = 'temporary-platforms-phase34-unlocked';
  const SAVE_PHASE35_KEY = 'temporary-platforms-phase35-unlocked';
  const SAVE_GAME_COMPLETE_KEY = 'temporary-platforms-game-completed';

  const ground = [
    { x: 0, w: 790 }, { x: 930, w: 690 }, { x: 1780, w: 740 },
    { x: 2690, w: 700 }, { x: 3560, w: 1140 }
  ];
  const platforms = [
    { x: 370, y: 365, w: 150, h: 18 }, { x: 625, y: 315, w: 126, h: 18 },
    { x: 1050, y: 355, w: 150, h: 18 }, { x: 1370, y: 300, w: 150, h: 18 },
    { x: 1900, y: 360, w: 148, h: 18 }, { x: 2180, y: 305, w: 142, h: 18 },
    { x: 2800, y: 350, w: 155, h: 18 }, { x: 3110, y: 300, w: 140, h: 18 },
    { x: 3700, y: 360, w: 150, h: 18 }, { x: 4010, y: 305, w: 145, h: 18 }
  ];
  const crates = [
    { x: 570, y: FLOOR_Y - 42, w: 42, h: 42, color: '#f4a261' },
    { x: 1205, y: FLOOR_Y - 38, w: 38, h: 38, color: '#f4a261' },
    { x: 1515, y: FLOOR_Y - 48, w: 48, h: 48, color: '#ef8b67' },
    { x: 2015, y: FLOOR_Y - 40, w: 40, h: 40, color: '#f4a261' },
    { x: 2390, y: FLOOR_Y - 44, w: 44, h: 44, color: '#ef8b67' },
    { x: 2950, y: FLOOR_Y - 40, w: 40, h: 40, color: '#f4a261' },
    { x: 3250, y: FLOOR_Y - 46, w: 46, h: 46, color: '#ef8b67' },
    { x: 3870, y: FLOOR_Y - 40, w: 40, h: 40, color: '#f4a261' },
    { x: 4250, y: FLOOR_Y - 44, w: 44, h: 44, color: '#ef8b67' }
  ];
  const spikes = [
    { x: 705, y: FLOOR_Y - 22, w: 54, h: 22 }, { x: 1450, y: FLOOR_Y - 22, w: 55, h: 22 },
    { x: 2305, y: FLOOR_Y - 22, w: 58, h: 22 }, { x: 3180, y: FLOOR_Y - 22, w: 55, h: 22 },
    { x: 4105, y: FLOOR_Y - 22, w: 54, h: 22 }
  ];
  const phase1Coins = [
    { x: 245, y: 395 }, { x: 420, y: 325 }, { x: 685, y: 273 }, { x: 1005, y: 397 },
    { x: 1120, y: 315 }, { x: 1445, y: 260 }, { x: 1850, y: 397 }, { x: 1975, y: 320 },
    { x: 2250, y: 265 }, { x: 2735, y: 397 }, { x: 2870, y: 310 }, { x: 3160, y: 260 },
    { x: 3620, y: 397 }, { x: 3770, y: 320 }, { x: 4075, y: 265 }, { x: 4360, y: 397 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));

  const phase2Ground = [
    { x: 0, w: 570 }, { x: 735, w: 475 }, { x: 1395, w: 430 },
    { x: 2005, w: 435 }, { x: 2620, w: 410 }, { x: 3210, w: 390 },
    { x: 3790, w: 425 }, { x: 4400, w: 800 }
  ];
  const phase2Platforms = [
    { x: 455, y: 365, w: 112, h: 18, temporary: true, used: false, fade: 0 },
    { x: 620, y: 397, w: 100, h: 18, temporary: true, used: false, fade: 0 },
    { x: 850, y: 355, w: 120, h: 18, temporary: true, used: false, fade: 0 },
    { x: 1060, y: 310, w: 128, h: 18 },
    { x: 1510, y: 355, w: 112, h: 18, temporary: true, used: false, fade: 0 },
    { x: 1690, y: 315, w: 112, h: 18, temporary: true, used: false, fade: 0 },
    { x: 2110, y: 360, w: 116, h: 18, temporary: true, used: false, fade: 0 },
    { x: 2310, y: 320, w: 112, h: 18, temporary: true, used: false, fade: 0 },
    { x: 2725, y: 355, w: 110, h: 18, temporary: true, used: false, fade: 0 },
    { x: 2900, y: 305, w: 130, h: 18 },
    { x: 3320, y: 355, w: 112, h: 18, temporary: true, used: false, fade: 0 },
    { x: 3505, y: 315, w: 110, h: 18, temporary: true, used: false, fade: 0 },
    { x: 3905, y: 355, w: 118, h: 18, temporary: true, used: false, fade: 0 },
    { x: 4115, y: 310, w: 122, h: 18, temporary: true, used: false, fade: 0 },
    { x: 4620, y: 350, w: 135, h: 18 }
  ];
  const phase2Spikes = [
    { x: 465, y: FLOOR_Y - 22, w: 70, h: 22 }, { x: 855, y: FLOOR_Y - 22, w: 62, h: 22 },
    { x: 1575, y: FLOOR_Y - 22, w: 75, h: 22 }, { x: 2180, y: FLOOR_Y - 22, w: 66, h: 22 },
    { x: 2785, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 3380, y: FLOOR_Y - 22, w: 68, h: 22 },
    { x: 3970, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 4700, y: FLOOR_Y - 22, w: 68, h: 22 }
  ];
  const phase2Coins = [
    { x: 205, y: 395 }, { x: 495, y: 325 }, { x: 675, y: 355 }, { x: 905, y: 315 },
    { x: 1130, y: 270 }, { x: 1460, y: 320 }, { x: 1740, y: 270 }, { x: 2070, y: 320 },
    { x: 2355, y: 275 }, { x: 2665, y: 315 }, { x: 2965, y: 265 }, { x: 3260, y: 315 },
    { x: 3555, y: 270 }, { x: 3840, y: 315 }, { x: 4160, y: 265 }, { x: 4470, y: 395 },
    { x: 4675, y: 310 }, { x: 4890, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase2MovingObstacles = [
    { startX: 1015, x: 1015, y: 398, w: 42, h: 28, range: 74, speed: 1.6, phase: .3 },
    { startX: 1870, x: 1870, y: 391, w: 44, h: 30, range: 82, speed: 1.3, phase: 2.2 },
    { startX: 2460, x: 2460, y: 395, w: 46, h: 30, range: 66, speed: 1.8, phase: 4.1 },
    { startX: 3675, x: 3675, y: 392, w: 44, h: 30, range: 76, speed: 1.5, phase: 1.2 },
    { startX: 4280, x: 4280, y: 393, w: 46, h: 30, range: 68, speed: 1.7, phase: 3.4 }
  ];

  const phase3Ground = [
    { x: 0, w: 520 }, { x: 720, w: 350 }, { x: 1270, w: 420 },
    { x: 1890, w: 330 }, { x: 2430, w: 390 }, { x: 3020, w: 330 },
    { x: 3540, w: 410 }, { x: 4160, w: 360 }, { x: 4730, w: 470 },
    { x: 5400, w: 780 }
  ];
  const phase3Platforms = [
    { x: 430, y: 350, w: 105, h: 18, temporary: true, used: false, fade: 0 },
    { x: 560, y: 285, w: 100, h: 18, temporary: true, used: false, fade: 0 },
    { x: 780, y: 350, w: 118, h: 18 },
    { x: 1010, y: 285, w: 112, h: 18, temporary: true, used: false, fade: 0 },
    { x: 1335, y: 330, w: 120, h: 18 },
    { x: 1510, y: 260, w: 112, h: 18, temporary: true, used: false, fade: 0 },
    { x: 1705, y: 205, w: 105, h: 18, temporary: true, used: false, fade: 0 },
    { x: 1960, y: 335, w: 118, h: 18, temporary: true, used: false, fade: 0 },
    { x: 2150, y: 260, w: 112, h: 18 },
    { x: 2490, y: 320, w: 115, h: 18, temporary: true, used: false, fade: 0 },
    { x: 2685, y: 245, w: 108, h: 18, temporary: true, used: false, fade: 0 },
    { x: 3060, y: 330, w: 120, h: 18 },
    { x: 3290, y: 255, w: 108, h: 18, temporary: true, used: false, fade: 0 },
    { x: 3605, y: 340, w: 118, h: 18, temporary: true, used: false, fade: 0 },
    { x: 3800, y: 270, w: 110, h: 18, temporary: true, used: false, fade: 0 },
    { x: 3985, y: 205, w: 105, h: 18, temporary: true, used: false, fade: 0 },
    { x: 4220, y: 330, w: 125, h: 18 },
    { x: 4435, y: 255, w: 110, h: 18, temporary: true, used: false, fade: 0 },
    { x: 4790, y: 340, w: 125, h: 18, temporary: true, used: false, fade: 0 },
    { x: 5010, y: 265, w: 112, h: 18, temporary: true, used: false, fade: 0 },
    { x: 5480, y: 320, w: 130, h: 18 }
  ];
  const phase3Spikes = [
    { x: 340, y: FLOOR_Y - 22, w: 62, h: 22 }, { x: 840, y: FLOOR_Y - 22, w: 58, h: 22 },
    { x: 1380, y: FLOOR_Y - 22, w: 68, h: 22 }, { x: 1985, y: FLOOR_Y - 22, w: 64, h: 22 },
    { x: 2560, y: FLOOR_Y - 22, w: 70, h: 22 }, { x: 3130, y: FLOOR_Y - 22, w: 62, h: 22 },
    { x: 3660, y: FLOOR_Y - 22, w: 68, h: 22 }, { x: 4280, y: FLOOR_Y - 22, w: 65, h: 22 },
    { x: 4860, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 5520, y: FLOOR_Y - 22, w: 68, h: 22 }
  ];
  const phase3Coins = [
    { x: 240, y: 395 }, { x: 480, y: 310 }, { x: 615, y: 245 }, { x: 825, y: 310 },
    { x: 1065, y: 245 }, { x: 1390, y: 290 }, { x: 1560, y: 220 }, { x: 1755, y: 165 },
    { x: 2010, y: 295 }, { x: 2205, y: 220 }, { x: 2540, y: 280 }, { x: 2735, y: 205 },
    { x: 3110, y: 290 }, { x: 3340, y: 215 }, { x: 3655, y: 300 }, { x: 3850, y: 230 },
    { x: 4035, y: 165 }, { x: 4270, y: 290 }, { x: 4485, y: 215 }, { x: 4840, y: 300 },
    { x: 5060, y: 225 }, { x: 5535, y: 280 }, { x: 5820, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase3MovingObstacles = [
    { startX: 900, x: 900, y: 390, w: 48, h: 32, range: 95, speed: 1.9, phase: .4, vertical: false },
    { startX: 1460, x: 1460, y: 390, w: 48, h: 32, range: 70, speed: 2.2, phase: 2.1, vertical: true },
    { startX: 2090, x: 2090, y: 388, w: 50, h: 34, range: 92, speed: 1.7, phase: 4.2, vertical: false },
    { startX: 2890, x: 2890, y: 392, w: 48, h: 32, range: 88, speed: 2.0, phase: 1.5, vertical: true },
    { startX: 3440, x: 3440, y: 388, w: 50, h: 34, range: 100, speed: 1.8, phase: 3.1, vertical: false },
    { startX: 4540, x: 4540, y: 390, w: 48, h: 32, range: 90, speed: 2.3, phase: 5.2, vertical: true },
    { startX: 5140, x: 5140, y: 388, w: 52, h: 34, range: 105, speed: 1.9, phase: 2.8, vertical: false }
  ];

  const phase4Ground = [
    { x: 0, w: 480 }, { x: 650, w: 360 }, { x: 1180, w: 300 },
    { x: 1660, w: 380 }, { x: 2230, w: 310 }, { x: 2720, w: 390 },
    { x: 3300, w: 320 }, { x: 3800, w: 360 }, { x: 4340, w: 310 },
    { x: 4820, w: 380 }, { x: 5360, w: 300 }, { x: 5840, w: 820 }
  ];
  const phase4Platforms = [
    { x: 380, y: 355, w: 82, h: 16, temporary: true, used: false, fade: 0 },
    { x: 510, y: 300, w: 80, h: 16, temporary: true, used: false, fade: 0 },
    { x: 700, y: 350, w: 90, h: 16 },
    { x: 910, y: 285, w: 78, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1230, y: 340, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1410, y: 270, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1700, y: 355, w: 92, h: 16 },
    { x: 1900, y: 290, w: 78, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2290, y: 330, w: 84, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2470, y: 260, w: 72, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2760, y: 350, w: 88, h: 16 },
    { x: 2950, y: 280, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 3340, y: 330, w: 82, h: 16, temporary: true, used: false, fade: 0 },
    { x: 3515, y: 255, w: 70, h: 16, temporary: true, used: false, fade: 0 },
    { x: 3840, y: 350, w: 90, h: 16 },
    { x: 4050, y: 275, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4380, y: 330, w: 84, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4560, y: 255, w: 72, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4860, y: 350, w: 90, h: 16 },
    { x: 5060, y: 285, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 5400, y: 330, w: 82, h: 16, temporary: true, used: false, fade: 0 },
    { x: 5560, y: 260, w: 72, h: 16, temporary: true, used: false, fade: 0 },
    { x: 5920, y: 330, w: 95, h: 16 }
  ];
  const phase4Traps = [
    { x: 260, y: FLOOR_Y - 18, w: 90, h: 18, trap: true },
    { x: 700, y: FLOOR_Y - 18, w: 84, h: 18, trap: true },
    { x: 1260, y: FLOOR_Y - 18, w: 105, h: 18, trap: true },
    { x: 1740, y: FLOOR_Y - 18, w: 92, h: 18, trap: true },
    { x: 2320, y: FLOOR_Y - 18, w: 110, h: 18, trap: true },
    { x: 2780, y: FLOOR_Y - 18, w: 96, h: 18, trap: true },
    { x: 3370, y: FLOOR_Y - 18, w: 108, h: 18, trap: true },
    { x: 3880, y: FLOOR_Y - 18, w: 100, h: 18, trap: true },
    { x: 4420, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 4900, y: FLOOR_Y - 18, w: 98, h: 18, trap: true },
    { x: 5440, y: FLOOR_Y - 18, w: 104, h: 18, trap: true }
  ];
  const phase4Coins = [
    { x: 180, y: 395 }, { x: 420, y: 315 }, { x: 560, y: 260 }, { x: 735, y: 310 },
    { x: 950, y: 245 }, { x: 1265, y: 300 }, { x: 1450, y: 230 }, { x: 1740, y: 315 },
    { x: 1940, y: 250 }, { x: 2330, y: 290 }, { x: 2510, y: 220 }, { x: 2800, y: 310 },
    { x: 2990, y: 240 }, { x: 3380, y: 290 }, { x: 3555, y: 215 }, { x: 3880, y: 310 },
    { x: 4090, y: 235 }, { x: 4420, y: 290 }, { x: 4600, y: 215 }, { x: 4900, y: 310 },
    { x: 5100, y: 245 }, { x: 5440, y: 290 }, { x: 5600, y: 220 }, { x: 5970, y: 290 },
    { x: 6260, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase4MovingObstacles = [
    { startX: 580, x: 580, y: 370, w: 46, h: 30, range: 75, speed: 2.3, phase: .2, vertical: false },
    { startX: 1030, x: 1030, y: 300, w: 44, h: 28, range: 60, speed: 2.1, phase: 1.8, vertical: true },
    { startX: 1575, x: 1575, y: 380, w: 48, h: 30, range: 72, speed: 2.5, phase: 3.4, vertical: false },
    { startX: 2020, x: 2020, y: 290, w: 46, h: 30, range: 58, speed: 2.2, phase: 5.1, vertical: true },
    { startX: 2630, x: 2630, y: 375, w: 48, h: 32, range: 82, speed: 2.6, phase: 2.2, vertical: false },
    { startX: 3190, x: 3190, y: 300, w: 46, h: 30, range: 64, speed: 2.4, phase: 4.5, vertical: true },
    { startX: 3690, x: 3690, y: 378, w: 50, h: 32, range: 78, speed: 2.7, phase: 1.1, vertical: false },
    { startX: 4210, x: 4210, y: 290, w: 46, h: 30, range: 68, speed: 2.5, phase: 3.8, vertical: true },
    { startX: 4680, x: 4680, y: 375, w: 50, h: 32, range: 84, speed: 2.8, phase: 5.7, vertical: false },
    { startX: 5190, x: 5190, y: 300, w: 48, h: 30, range: 70, speed: 2.6, phase: 2.9, vertical: true },
    { startX: 5760, x: 5760, y: 375, w: 52, h: 34, range: 86, speed: 2.9, phase: 4.8, vertical: false }
  ];

  const phase5Ground = [
    { x: 0, w: 420 }, { x: 590, w: 300 }, { x: 1040, w: 300 },
    { x: 1510, w: 270 }, { x: 1970, w: 290 }, { x: 2440, w: 260 },
    { x: 2920, w: 300 }, { x: 3400, w: 260 }, { x: 3860, w: 290 },
    { x: 4350, w: 250 }, { x: 4810, w: 280 }, { x: 5290, w: 260 },
    { x: 5780, w: 260 }, { x: 6260, w: 820 }
  ];
  const phase5Platforms = [
    { x: 330, y: 350, w: 72, h: 14, temporary: true, used: false, fade: 0 },
    { x: 450, y: 290, w: 70, h: 14, temporary: true, used: false, fade: 0 },
    { x: 620, y: 350, w: 82, h: 14 },
    { x: 790, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 1090, y: 335, w: 76, h: 14, temporary: true, used: false, fade: 0 },
    { x: 1260, y: 260, w: 66, h: 14, temporary: true, used: false, fade: 0 },
    { x: 1545, y: 345, w: 78, h: 14 },
    { x: 1730, y: 275, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2010, y: 330, w: 74, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2180, y: 250, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2480, y: 340, w: 80, h: 14 },
    { x: 2640, y: 270, w: 66, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2960, y: 330, w: 74, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3130, y: 255, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3440, y: 340, w: 78, h: 14 },
    { x: 3620, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3900, y: 330, w: 74, h: 14, temporary: true, used: false, fade: 0 },
    { x: 4080, y: 255, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 4385, y: 340, w: 80, h: 14 },
    { x: 4560, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 4850, y: 330, w: 76, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5030, y: 255, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5330, y: 340, w: 78, h: 14 },
    { x: 5510, y: 270, w: 66, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5820, y: 330, w: 76, h: 14, temporary: true, used: false, fade: 0 },
    { x: 6000, y: 255, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 6370, y: 325, w: 92, h: 14 }
  ];
  const phase5Traps = [
    { x: 210, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 650, y: FLOOR_Y - 18, w: 95, h: 18, trap: true },
    { x: 1120, y: FLOOR_Y - 18, w: 110, h: 18, trap: true },
    { x: 1580, y: FLOOR_Y - 18, w: 115, h: 18, trap: true },
    { x: 2040, y: FLOOR_Y - 18, w: 108, h: 18, trap: true },
    { x: 2495, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 2980, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 3470, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 3920, y: FLOOR_Y - 18, w: 115, h: 18, trap: true },
    { x: 4410, y: FLOOR_Y - 18, w: 122, h: 18, trap: true },
    { x: 4880, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 5360, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 5840, y: FLOOR_Y - 18, w: 118, h: 18, trap: true }
  ];
  const phase5Coins = [
    { x: 165, y: 395 }, { x: 375, y: 310 }, { x: 500, y: 250 }, { x: 660, y: 310 },
    { x: 830, y: 230 }, { x: 1080, y: 295 }, { x: 1300, y: 220 }, { x: 1560, y: 305 },
    { x: 1770, y: 235 }, { x: 2030, y: 290 }, { x: 2220, y: 210 }, { x: 2500, y: 300 },
    { x: 2680, y: 230 }, { x: 2990, y: 290 }, { x: 3170, y: 215 }, { x: 3460, y: 300 },
    { x: 3660, y: 230 }, { x: 3920, y: 290 }, { x: 4120, y: 215 }, { x: 4400, y: 300 },
    { x: 4600, y: 230 }, { x: 4870, y: 290 }, { x: 5070, y: 215 }, { x: 5350, y: 300 },
    { x: 5550, y: 230 }, { x: 5840, y: 290 }, { x: 6040, y: 215 }, { x: 6400, y: 285 },
    { x: 6620, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase5MovingObstacles = [
    { startX: 500, x: 500, y: 370, w: 44, h: 30, range: 92, speed: 3.1, phase: .3, vertical: false },
    { startX: 920, x: 920, y: 290, w: 42, h: 28, range: 76, speed: 3.3, phase: 1.7, vertical: true },
    { startX: 1440, x: 1440, y: 375, w: 46, h: 30, range: 98, speed: 3.4, phase: 3.2, vertical: false },
    { startX: 1860, x: 1860, y: 290, w: 44, h: 28, range: 72, speed: 3.5, phase: 5.2, vertical: true },
    { startX: 2320, x: 2320, y: 375, w: 46, h: 30, range: 102, speed: 3.6, phase: 2.1, vertical: false },
    { startX: 2800, x: 2800, y: 290, w: 44, h: 28, range: 78, speed: 3.7, phase: 4.4, vertical: true },
    { startX: 3280, x: 3280, y: 375, w: 48, h: 32, range: 106, speed: 3.8, phase: 1.2, vertical: false },
    { startX: 3740, x: 3740, y: 290, w: 46, h: 30, range: 82, speed: 3.9, phase: 5.8, vertical: true },
    { startX: 4240, x: 4240, y: 375, w: 48, h: 32, range: 108, speed: 4.0, phase: 2.8, vertical: false },
    { startX: 4720, x: 4720, y: 290, w: 46, h: 30, range: 84, speed: 4.1, phase: 4.9, vertical: true },
    { startX: 5200, x: 5200, y: 375, w: 50, h: 32, range: 112, speed: 4.2, phase: 1.9, vertical: false },
    { startX: 5680, x: 5680, y: 290, w: 48, h: 30, range: 88, speed: 4.3, phase: 3.7, vertical: true },
    { startX: 6160, x: 6160, y: 375, w: 52, h: 34, range: 118, speed: 4.4, phase: 5.4, vertical: false }
  ];
  const phase6Ground = [
    { x: 0, w: 410 }, { x: 625, w: 280 }, { x: 1120, w: 285 },
    { x: 1625, w: 290 }, { x: 2150, w: 280 }, { x: 2665, w: 290 },
    { x: 3190, w: 280 }, { x: 3705, w: 290 }, { x: 4230, w: 280 },
    { x: 4745, w: 290 }, { x: 5260, w: 290 }, { x: 5775, w: 280 },
    { x: 6280, w: 900 }
  ];
  const phase6Platforms = [
    { x: 340, y: 355, w: 76, h: 15, temporary: true, disappearAfterLanding: .72, collapseTimer: null, used: false, fade: 0 },
    { x: 475, y: 300, w: 70, h: 15, temporary: true, disappearAfterLanding: .58, collapseTimer: null, used: false, fade: 0 },
    { x: 665, y: 355, w: 82, h: 15 },
    { x: 835, y: 280, w: 68, h: 15, temporary: true, disappearAfterLanding: .62, collapseTimer: null, used: false, fade: 0 },
    { x: 1160, y: 350, w: 78, h: 15, temporary: true, disappearAfterLanding: .65, collapseTimer: null, used: false, fade: 0 },
    { x: 1330, y: 275, w: 68, h: 15, temporary: true, disappearAfterLanding: .52, collapseTimer: null, used: false, fade: 0 },
    { x: 1665, y: 355, w: 82, h: 15 },
    { x: 1840, y: 290, w: 68, h: 15, temporary: true, disappearAfterLanding: .58, collapseTimer: null, used: false, fade: 0 },
    { x: 2190, y: 350, w: 74, h: 15, temporary: true, disappearAfterLanding: .6, collapseTimer: null, used: false, fade: 0 },
    { x: 2360, y: 270, w: 64, h: 15, temporary: true, disappearAfterLanding: .48, collapseTimer: null, used: false, fade: 0 },
    { x: 2705, y: 350, w: 80, h: 15 },
    { x: 2885, y: 280, w: 66, h: 15, temporary: true, disappearAfterLanding: .56, collapseTimer: null, used: false, fade: 0 },
    { x: 3230, y: 350, w: 74, h: 15, temporary: true, disappearAfterLanding: .58, collapseTimer: null, used: false, fade: 0 },
    { x: 3400, y: 265, w: 64, h: 15, temporary: true, disappearAfterLanding: .46, collapseTimer: null, used: false, fade: 0 },
    { x: 3745, y: 350, w: 80, h: 15 },
    { x: 3925, y: 275, w: 66, h: 15, temporary: true, disappearAfterLanding: .52, collapseTimer: null, used: false, fade: 0 },
    { x: 4270, y: 350, w: 74, h: 15, temporary: true, disappearAfterLanding: .55, collapseTimer: null, used: false, fade: 0 },
    { x: 4440, y: 265, w: 64, h: 15, temporary: true, disappearAfterLanding: .44, collapseTimer: null, used: false, fade: 0 },
    { x: 4785, y: 350, w: 80, h: 15 },
    { x: 4965, y: 280, w: 66, h: 15, temporary: true, disappearAfterLanding: .52, collapseTimer: null, used: false, fade: 0 },
    { x: 5300, y: 350, w: 74, h: 15, temporary: true, disappearAfterLanding: .5, collapseTimer: null, used: false, fade: 0 },
    { x: 5470, y: 270, w: 64, h: 15, temporary: true, disappearAfterLanding: .42, collapseTimer: null, used: false, fade: 0 },
    { x: 5815, y: 350, w: 80, h: 15 },
    { x: 5990, y: 275, w: 66, h: 15, temporary: true, disappearAfterLanding: .48, collapseTimer: null, used: false, fade: 0 },
    { x: 6315, y: 350, w: 82, h: 15, temporary: true, disappearAfterLanding: .5, collapseTimer: null, used: false, fade: 0 },
    { x: 6490, y: 275, w: 70, h: 15, temporary: true, disappearAfterLanding: .42, collapseTimer: null, used: false, fade: 0 }
  ];
  const phase6Traps = [
    { x: 220, y: FLOOR_Y - 18, w: 110, h: 18, trap: true },
    { x: 680, y: FLOOR_Y - 18, w: 100, h: 18, trap: true },
    { x: 1170, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 1690, y: FLOOR_Y - 18, w: 115, h: 18, trap: true },
    { x: 2190, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 2720, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 3230, y: FLOOR_Y - 18, w: 115, h: 18, trap: true },
    { x: 3760, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 4280, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 4800, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 5320, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 5830, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 6370, y: FLOOR_Y - 18, w: 120, h: 18, trap: true }
  ];
  const phase6Coins = [
    { x: 165, y: 395 }, { x: 370, y: 310 }, { x: 510, y: 255 }, { x: 700, y: 310 },
    { x: 870, y: 235 }, { x: 1195, y: 305 }, { x: 1355, y: 230 }, { x: 1705, y: 310 },
    { x: 1875, y: 245 }, { x: 2225, y: 305 }, { x: 2390, y: 220 }, { x: 2740, y: 305 },
    { x: 2920, y: 230 }, { x: 3260, y: 305 }, { x: 3430, y: 215 }, { x: 3785, y: 305 },
    { x: 3960, y: 225 }, { x: 4310, y: 305 }, { x: 4470, y: 215 }, { x: 4830, y: 305 },
    { x: 5000, y: 230 }, { x: 5350, y: 305 }, { x: 5510, y: 220 }, { x: 5870, y: 305 },
    { x: 6025, y: 225 }, { x: 6410, y: 305 }, { x: 6540, y: 220 }, { x: 6660, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase6MovingObstacles = [
    { startX: 540, x: 540, y: 380, w: 46, h: 30, range: 94, speed: 2.7, phase: .3, vertical: false },
    { startX: 970, x: 970, y: 295, w: 44, h: 30, range: 72, speed: 2.5, phase: 1.4, vertical: true },
    { startX: 1470, x: 1470, y: 380, w: 48, h: 32, range: 100, speed: 2.9, phase: 3.2, vertical: false },
    { startX: 1985, x: 1985, y: 295, w: 44, h: 30, range: 76, speed: 2.7, phase: 5.1, vertical: true },
    { startX: 2490, x: 2490, y: 380, w: 48, h: 32, range: 104, speed: 3.1, phase: 2.2, vertical: false },
    { startX: 3000, x: 3000, y: 295, w: 46, h: 30, range: 78, speed: 2.9, phase: 4.4, vertical: true },
    { startX: 3520, x: 3520, y: 380, w: 50, h: 32, range: 108, speed: 3.2, phase: 1.3, vertical: false },
    { startX: 4030, x: 4030, y: 295, w: 46, h: 30, range: 82, speed: 3.1, phase: 5.8, vertical: true },
    { startX: 4550, x: 4550, y: 380, w: 50, h: 32, range: 110, speed: 3.3, phase: 2.8, vertical: false },
    { startX: 5070, x: 5070, y: 295, w: 48, h: 30, range: 86, speed: 3.2, phase: 4.8, vertical: true },
    { startX: 5580, x: 5580, y: 380, w: 52, h: 34, range: 114, speed: 3.5, phase: 1.8, vertical: false },
    { startX: 6100, x: 6100, y: 295, w: 48, h: 30, range: 90, speed: 3.4, phase: 3.7, vertical: true },
    { startX: 6610, x: 6610, y: 380, w: 54, h: 34, range: 120, speed: 3.6, phase: 5.4, vertical: false }
  ];
  const phase7Ground = [
    { x: 0, w: 390 }, { x: 590, w: 250 }, { x: 1040, w: 260 },
    { x: 1510, w: 240 }, { x: 1960, w: 250 }, { x: 2420, w: 240 },
    { x: 2870, w: 250 }, { x: 3330, w: 230 }, { x: 3770, w: 250 },
    { x: 4230, w: 230 }, { x: 4670, w: 250 }, { x: 5130, w: 230 },
    { x: 5570, w: 250 }, { x: 6030, w: 230 }, { x: 6470, w: 250 },
    { x: 6930, w: 230 }, { x: 7370, w: 1000 }
  ];
  const phase7Platforms = [
    { x: 320, y: 350, w: 68, h: 14, temporary: true, disappearAfterLanding: .48, collapseTimer: null, used: false, fade: 0 },
    { x: 440, y: 285, w: 62, h: 14, temporary: true, disappearAfterLanding: .34, collapseTimer: null, used: false, fade: 0 },
    { x: 620, y: 340, w: 76, h: 14 },
    { x: 770, y: 260, w: 60, h: 14, temporary: true, disappearAfterLanding: .42, collapseTimer: null, used: false, fade: 0 },
    { x: 1070, y: 345, w: 68, h: 14, temporary: true, disappearAfterLanding: .38, collapseTimer: null, used: false, fade: 0 },
    { x: 1225, y: 255, w: 60, h: 14, temporary: true, disappearAfterLanding: .3, collapseTimer: null, used: false, fade: 0 },
    { x: 1540, y: 340, w: 74, h: 14 },
    { x: 1690, y: 270, w: 60, h: 14, temporary: true, disappearAfterLanding: .36, collapseTimer: null, used: false, fade: 0 },
    { x: 1995, y: 335, w: 66, h: 14, temporary: true, disappearAfterLanding: .4, collapseTimer: null, used: false, fade: 0 },
    { x: 2150, y: 250, w: 58, h: 14, temporary: true, disappearAfterLanding: .28, collapseTimer: null, used: false, fade: 0 },
    { x: 2450, y: 340, w: 72, h: 14 },
    { x: 2600, y: 260, w: 60, h: 14, temporary: true, disappearAfterLanding: .34, collapseTimer: null, used: false, fade: 0 },
    { x: 2905, y: 335, w: 66, h: 14, temporary: true, disappearAfterLanding: .38, collapseTimer: null, used: false, fade: 0 },
    { x: 3060, y: 250, w: 58, h: 14, temporary: true, disappearAfterLanding: .27, collapseTimer: null, used: false, fade: 0 },
    { x: 3360, y: 335, w: 70, h: 14 },
    { x: 3510, y: 255, w: 58, h: 14, temporary: true, disappearAfterLanding: .32, collapseTimer: null, used: false, fade: 0 },
    { x: 3800, y: 340, w: 66, h: 14, temporary: true, disappearAfterLanding: .36, collapseTimer: null, used: false, fade: 0 },
    { x: 3955, y: 250, w: 58, h: 14, temporary: true, disappearAfterLanding: .26, collapseTimer: null, used: false, fade: 0 },
    { x: 4260, y: 335, w: 70, h: 14 },
    { x: 4410, y: 255, w: 58, h: 14, temporary: true, disappearAfterLanding: .3, collapseTimer: null, used: false, fade: 0 },
    { x: 4700, y: 335, w: 66, h: 14, temporary: true, disappearAfterLanding: .34, collapseTimer: null, used: false, fade: 0 },
    { x: 4855, y: 245, w: 58, h: 14, temporary: true, disappearAfterLanding: .25, collapseTimer: null, used: false, fade: 0 },
    { x: 5160, y: 335, w: 68, h: 14 },
    { x: 5310, y: 250, w: 58, h: 14, temporary: true, disappearAfterLanding: .29, collapseTimer: null, used: false, fade: 0 },
    { x: 5600, y: 335, w: 66, h: 14, temporary: true, disappearAfterLanding: .33, collapseTimer: null, used: false, fade: 0 },
    { x: 5755, y: 250, w: 58, h: 14, temporary: true, disappearAfterLanding: .24, collapseTimer: null, used: false, fade: 0 },
    { x: 6060, y: 335, w: 68, h: 14 },
    { x: 6210, y: 250, w: 58, h: 14, temporary: true, disappearAfterLanding: .28, collapseTimer: null, used: false, fade: 0 },
    { x: 6500, y: 335, w: 66, h: 14, temporary: true, disappearAfterLanding: .32, collapseTimer: null, used: false, fade: 0 },
    { x: 6655, y: 245, w: 58, h: 14, temporary: true, disappearAfterLanding: .23, collapseTimer: null, used: false, fade: 0 },
    { x: 6960, y: 335, w: 68, h: 14 },
    { x: 7110, y: 250, w: 60, h: 14, temporary: true, disappearAfterLanding: .26, collapseTimer: null, used: false, fade: 0 },
    { x: 7440, y: 335, w: 90, h: 14 }
  ];
  const phase7Traps = [
    { x: 200, y: FLOOR_Y - 18, w: 108, h: 18, trap: true },
    { x: 650, y: FLOOR_Y - 18, w: 96, h: 18, trap: true },
    { x: 1100, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 1570, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 2010, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 2480, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 2920, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 3390, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 3830, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 4300, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 4740, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 5200, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 5650, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 6100, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 6540, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 7010, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 7490, y: FLOOR_Y - 18, w: 130, h: 18, trap: true }
  ];
  const phase7Coins = [
    { x: 160, y: 395 }, { x: 365, y: 305 }, { x: 470, y: 235 }, { x: 655, y: 300 },
    { x: 800, y: 215 }, { x: 1100, y: 300 }, { x: 1250, y: 210 }, { x: 1575, y: 295 },
    { x: 1715, y: 225 }, { x: 2020, y: 290 }, { x: 2175, y: 205 }, { x: 2490, y: 295 },
    { x: 2625, y: 215 }, { x: 2940, y: 290 }, { x: 3085, y: 205 }, { x: 3400, y: 290 },
    { x: 3540, y: 210 }, { x: 3840, y: 295 }, { x: 3985, y: 205 }, { x: 4300, y: 290 },
    { x: 4440, y: 210 }, { x: 4740, y: 290 }, { x: 4885, y: 200 }, { x: 5200, y: 290 },
    { x: 5340, y: 205 }, { x: 5650, y: 290 }, { x: 5790, y: 205 }, { x: 6100, y: 290 },
    { x: 6240, y: 205 }, { x: 6540, y: 290 }, { x: 6680, y: 200 }, { x: 7010, y: 290 },
    { x: 7160, y: 205 }, { x: 7480, y: 290 }, { x: 7750, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase7MovingObstacles = [
    { startX: 520, x: 520, y: 375, w: 48, h: 32, range: 105, speed: 4.1, phase: .3, vertical: false },
    { startX: 930, x: 930, y: 285, w: 46, h: 30, range: 80, speed: 4.2, phase: 1.4, vertical: true },
    { startX: 1430, x: 1430, y: 375, w: 50, h: 32, range: 112, speed: 4.3, phase: 3.2, vertical: false },
    { startX: 1880, x: 1880, y: 285, w: 46, h: 30, range: 84, speed: 4.4, phase: 5.1, vertical: true },
    { startX: 2340, x: 2340, y: 375, w: 50, h: 32, range: 116, speed: 4.5, phase: 2.2, vertical: false },
    { startX: 2790, x: 2790, y: 285, w: 48, h: 30, range: 88, speed: 4.6, phase: 4.4, vertical: true },
    { startX: 3250, x: 3250, y: 375, w: 52, h: 34, range: 120, speed: 4.7, phase: 1.3, vertical: false },
    { startX: 3700, x: 3700, y: 285, w: 48, h: 30, range: 92, speed: 4.8, phase: 5.8, vertical: true },
    { startX: 4150, x: 4150, y: 375, w: 52, h: 34, range: 124, speed: 4.9, phase: 2.8, vertical: false },
    { startX: 4600, x: 4600, y: 285, w: 48, h: 30, range: 96, speed: 5.0, phase: 4.9, vertical: true },
    { startX: 5050, x: 5050, y: 375, w: 54, h: 34, range: 128, speed: 5.1, phase: 1.9, vertical: false },
    { startX: 5500, x: 5500, y: 285, w: 50, h: 32, range: 100, speed: 5.2, phase: 3.7, vertical: true },
    { startX: 5950, x: 5950, y: 375, w: 54, h: 34, range: 132, speed: 5.3, phase: 5.4, vertical: false },
    { startX: 6400, x: 6400, y: 285, w: 50, h: 32, range: 104, speed: 5.4, phase: 2.4, vertical: true },
    { startX: 6850, x: 6850, y: 375, w: 56, h: 36, range: 136, speed: 5.5, phase: 4.6, vertical: false },
    { startX: 7300, x: 7300, y: 285, w: 52, h: 32, range: 108, speed: 5.6, phase: 1.7, vertical: true }
  ];
  const phase8Ground = [
    { x: 0, w: 560 }, { x: 760, w: 500 }, { x: 1480, w: 430 },
    { x: 2130, w: 430 }, { x: 2780, w: 420 }, { x: 3420, w: 420 },
    { x: 4060, w: 430 }, { x: 4710, w: 410 }, { x: 5340, w: 430 },
    { x: 5990, w: 410 }, { x: 6620, w: 920 }
  ];
  const phase8Platforms = [
    { x: 390, y: 350, w: 104, h: 16, moving: true, startX: 390, startY: 350, rangeX: 48, rangeY: 0, speed: 1.35, phase: .2 },
    { x: 590, y: 285, w: 88, h: 15, temporary: true, used: false, fade: 0 },
    { x: 850, y: 355, w: 112, h: 16, moving: true, startX: 850, startY: 355, rangeX: 0, rangeY: 52, speed: 1.1, phase: 1.3 },
    { x: 1090, y: 275, w: 92, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1535, y: 345, w: 110, h: 16, moving: true, startX: 1535, startY: 345, rangeX: 56, rangeY: 0, speed: 1.55, phase: 2.2 },
    { x: 1740, y: 265, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2180, y: 350, w: 108, h: 16, moving: true, startX: 2180, startY: 350, rangeX: 0, rangeY: 60, speed: 1.25, phase: 3.1 },
    { x: 2390, y: 265, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2825, y: 345, w: 108, h: 16, moving: true, startX: 2825, startY: 345, rangeX: 62, rangeY: 0, speed: 1.7, phase: .9 },
    { x: 3030, y: 260, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3465, y: 350, w: 106, h: 16, moving: true, startX: 3465, startY: 350, rangeX: 0, rangeY: 58, speed: 1.45, phase: 2.7 },
    { x: 3675, y: 265, w: 82, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4105, y: 345, w: 110, h: 16, moving: true, startX: 4105, startY: 345, rangeX: 68, rangeY: 0, speed: 1.8, phase: 4.1 },
    { x: 4320, y: 255, w: 82, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4755, y: 350, w: 106, h: 16, moving: true, startX: 4755, startY: 350, rangeX: 0, rangeY: 64, speed: 1.6, phase: 5.2 },
    { x: 4965, y: 260, w: 82, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5385, y: 345, w: 108, h: 16, moving: true, startX: 5385, startY: 345, rangeX: 72, rangeY: 0, speed: 1.9, phase: 3.7 },
    { x: 5590, y: 255, w: 80, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6030, y: 350, w: 104, h: 16, moving: true, startX: 6030, startY: 350, rangeX: 0, rangeY: 68, speed: 1.7, phase: 1.8 },
    { x: 6240, y: 260, w: 82, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6660, y: 345, w: 108, h: 16, moving: true, startX: 6660, startY: 345, rangeX: 78, rangeY: 0, speed: 2.0, phase: 2.4 },
    { x: 6870, y: 255, w: 82, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7150, y: 330, w: 120, h: 16, moving: true, startX: 7150, startY: 330, rangeX: 0, rangeY: 52, speed: 1.4, phase: 4.5 }
  ];
  const phase8Traps = [
    { x: 200, y: FLOOR_Y - 18, w: 100, h: 18, trap: true },
    { x: 850, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 1560, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 2200, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 2860, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 3500, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 4140, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 4780, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 5420, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 6060, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 6700, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 7240, y: FLOOR_Y - 18, w: 126, h: 18, trap: true }
  ];
  const phase8Coins = [
    { x: 160, y: 395 }, { x: 440, y: 305 }, { x: 630, y: 235 }, { x: 900, y: 300 },
    { x: 1130, y: 225 }, { x: 1580, y: 295 }, { x: 1780, y: 215 }, { x: 2230, y: 295 },
    { x: 2430, y: 215 }, { x: 2870, y: 290 }, { x: 3070, y: 210 }, { x: 3510, y: 295 },
    { x: 3700, y: 210 }, { x: 4150, y: 290 }, { x: 4345, y: 205 }, { x: 4790, y: 295 },
    { x: 4990, y: 210 }, { x: 5430, y: 290 }, { x: 5610, y: 205 }, { x: 6070, y: 295 },
    { x: 6265, y: 210 }, { x: 6710, y: 290 }, { x: 6890, y: 205 }, { x: 7270, y: 280 },
    { x: 7440, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase8MovingObstacles = [
    { startX: 680, x: 680, y: 375, w: 48, h: 32, range: 100, speed: 3.4, phase: .4, vertical: false },
    { startX: 1320, x: 1320, y: 285, w: 46, h: 30, range: 76, speed: 3.2, phase: 1.5, vertical: true },
    { startX: 1960, x: 1960, y: 375, w: 50, h: 32, range: 108, speed: 3.6, phase: 3.2, vertical: false },
    { startX: 2600, x: 2600, y: 285, w: 46, h: 30, range: 80, speed: 3.4, phase: 5.1, vertical: true },
    { startX: 3250, x: 3250, y: 375, w: 50, h: 32, range: 112, speed: 3.8, phase: 2.2, vertical: false },
    { startX: 3890, x: 3890, y: 285, w: 48, h: 30, range: 84, speed: 3.6, phase: 4.4, vertical: true },
    { startX: 4540, x: 4540, y: 375, w: 52, h: 34, range: 116, speed: 4.0, phase: 1.3, vertical: false },
    { startX: 5180, x: 5180, y: 285, w: 48, h: 30, range: 88, speed: 3.8, phase: 5.8, vertical: true },
    { startX: 5820, x: 5820, y: 375, w: 52, h: 34, range: 120, speed: 4.2, phase: 2.8, vertical: false },
    { startX: 6460, x: 6460, y: 285, w: 48, h: 30, range: 92, speed: 4.0, phase: 4.9, vertical: true },
    { startX: 7100, x: 7100, y: 375, w: 54, h: 34, range: 124, speed: 4.4, phase: 1.9, vertical: false }
  ];
  const phase9Ground = [
    { x: 0, w: 560 }, { x: 760, w: 460 }, { x: 1410, w: 440 },
    { x: 2040, w: 430 }, { x: 2660, w: 440 }, { x: 3290, w: 420 },
    { x: 3900, w: 450 }, { x: 4540, w: 420 }, { x: 5150, w: 450 },
    { x: 5790, w: 420 }, { x: 6400, w: 450 }, { x: 7040, w: 420 },
    { x: 7650, w: 450 }, { x: 8290, w: 850 }
  ];
  const phase9Platforms = [
    { x: 360, y: 350, w: 84, h: 15 },
    { x: 560, y: 280, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 830, y: 340, w: 92, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1010, y: 265, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 1470, y: 345, w: 88, h: 15 },
    { x: 1660, y: 270, w: 66, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2100, y: 345, w: 88, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2290, y: 265, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2720, y: 345, w: 90, h: 15 },
    { x: 2910, y: 265, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3350, y: 340, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3530, y: 260, w: 62, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3960, y: 345, w: 88, h: 15 },
    { x: 4150, y: 265, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 4600, y: 340, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4780, y: 255, w: 62, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5200, y: 345, w: 88, h: 15 },
    { x: 5390, y: 260, w: 62, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5840, y: 340, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6020, y: 255, w: 62, h: 14, temporary: true, used: false, fade: 0 },
    { x: 6450, y: 345, w: 88, h: 15 },
    { x: 6640, y: 260, w: 62, h: 14, temporary: true, used: false, fade: 0 },
    { x: 7090, y: 340, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7270, y: 255, w: 62, h: 14, temporary: true, used: false, fade: 0 },
    { x: 7700, y: 340, w: 90, h: 15 },
    { x: 7890, y: 260, w: 64, h: 14, temporary: true, used: false, fade: 0 },
    { x: 8350, y: 335, w: 100, h: 15 }
  ];
  const phase9Traps = [
    { x: 190, y: FLOOR_Y - 18, w: 105, h: 18, trap: true },
    { x: 850, y: FLOOR_Y - 18, w: 110, h: 18, trap: true },
    { x: 1500, y: FLOOR_Y - 18, w: 115, h: 18, trap: true },
    { x: 2130, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 2750, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 3370, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 3980, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 4620, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 5260, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 5900, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 6510, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 7150, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 7790, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 8400, y: FLOOR_Y - 18, w: 130, h: 18, trap: true }
  ];
  const phase9Coins = [
    { x: 150, y: 395 }, { x: 390, y: 305 }, { x: 590, y: 230 }, { x: 850, y: 295 },
    { x: 1040, y: 215 }, { x: 1490, y: 295 }, { x: 1690, y: 220 }, { x: 2130, y: 295 },
    { x: 2320, y: 215 }, { x: 2740, y: 290 }, { x: 2940, y: 215 }, { x: 3390, y: 290 },
    { x: 3570, y: 205 }, { x: 4000, y: 290 }, { x: 4200, y: 205 }, { x: 4640, y: 290 },
    { x: 4830, y: 200 }, { x: 5260, y: 290 }, { x: 5450, y: 205 }, { x: 5900, y: 290 },
    { x: 6090, y: 205 }, { x: 6540, y: 290 }, { x: 6730, y: 205 }, { x: 7150, y: 290 },
    { x: 7330, y: 205 }, { x: 7790, y: 290 }, { x: 7980, y: 205 }, { x: 8430, y: 290 },
    { x: 8710, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase9Lasers = [
    { startX: 640, startY: 350, x: 640, y: 350, w: 180, h: 9, axis: 'horizontal', moving: false, period: 2.4, phase: .2 },
    { startX: 1135, startY: 250, x: 1135, y: 250, w: 10, h: 112, axis: 'vertical', moving: true, rangeX: 24, rangeY: 0, period: 2.1, phase: 1.2 },
    { startX: 1840, startY: 335, x: 1840, y: 335, w: 190, h: 9, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 26, period: 2.3, phase: 2.2 },
    { startX: 2485, startY: 245, x: 2485, y: 245, w: 10, h: 128, axis: 'vertical', moving: true, rangeX: 28, rangeY: 0, period: 1.9, phase: 4.1 },
    { startX: 3100, startY: 345, x: 3100, y: 345, w: 195, h: 9, axis: 'horizontal', moving: false, period: 1.8, phase: 3.4 },
    { startX: 3740, startY: 245, x: 3740, y: 245, w: 10, h: 130, axis: 'vertical', moving: true, rangeX: 26, rangeY: 0, period: 2.2, phase: 5.3 },
    { startX: 4370, startY: 330, x: 4370, y: 330, w: 190, h: 9, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 30, period: 2, phase: .9 },
    { startX: 4990, startY: 240, x: 4990, y: 240, w: 10, h: 135, axis: 'vertical', moving: true, rangeX: 32, rangeY: 0, period: 1.7, phase: 2.8 },
    { startX: 5630, startY: 340, x: 5630, y: 340, w: 200, h: 9, axis: 'horizontal', moving: false, period: 2.3, phase: 4.7 },
    { startX: 6270, startY: 240, x: 6270, y: 240, w: 10, h: 138, axis: 'vertical', moving: true, rangeX: 28, rangeY: 0, period: 1.8, phase: 1.5 },
    { startX: 6910, startY: 330, x: 6910, y: 330, w: 198, h: 9, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 32, period: 1.9, phase: 3.3 },
    { startX: 7550, startY: 238, x: 7550, y: 238, w: 10, h: 140, axis: 'vertical', moving: true, rangeX: 30, rangeY: 0, period: 1.6, phase: 5.1 },
    { startX: 8160, startY: 335, x: 8160, y: 335, w: 198, h: 9, axis: 'horizontal', moving: false, period: 2.2, phase: 2.5 }
  ];
  const phase9MovingObstacles = [
    { startX: 980, x: 980, y: 378, w: 46, h: 30, range: 78, speed: 3.8, phase: .5, vertical: false },
    { startX: 1940, x: 1940, y: 286, w: 44, h: 28, range: 68, speed: 3.6, phase: 1.4, vertical: true },
    { startX: 3220, x: 3220, y: 376, w: 48, h: 32, range: 86, speed: 4.0, phase: 3.2, vertical: false },
    { startX: 4500, x: 4500, y: 285, w: 46, h: 30, range: 72, speed: 3.8, phase: 5.1, vertical: true },
    { startX: 5780, x: 5780, y: 376, w: 50, h: 32, range: 90, speed: 4.2, phase: 2.2, vertical: false },
    { startX: 7060, x: 7060, y: 285, w: 48, h: 30, range: 76, speed: 4.0, phase: 4.4, vertical: true },
    { startX: 8300, x: 8300, y: 376, w: 52, h: 34, range: 94, speed: 4.4, phase: 1.3, vertical: false }
  ];
  const phase10Ground = [
    { x: 0, w: 465 }, { x: 635, w: 330 }, { x: 1135, w: 340 },
    { x: 1645, w: 335 }, { x: 2150, w: 340 }, { x: 2660, w: 335 },
    { x: 3170, w: 350 }, { x: 3690, w: 340 }, { x: 4205, w: 350 },
    { x: 4725, w: 340 }, { x: 5235, w: 350 }, { x: 5755, w: 340 },
    { x: 6265, w: 350 }, { x: 6785, w: 340 }, { x: 7295, w: 350 },
    { x: 7815, w: 340 }, { x: 8325, w: 350 }, { x: 8845, w: 340 },
    { x: 9365, w: 800 }
  ];
  const phase10Platforms = [
    { x: 350, y: 350, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 520, y: 295, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 800, y: 350, w: 82, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1020, y: 285, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 1310, y: 345, w: 82, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1525, y: 280, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 1825, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2045, y: 275, w: 66, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2330, y: 345, w: 82, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2540, y: 275, w: 66, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2840, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3050, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3355, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3570, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3865, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4080, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 4380, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4595, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 4900, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5105, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5410, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5620, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5920, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6135, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 6440, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6650, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 6950, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7165, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 7460, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7680, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 7975, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8190, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 8485, y: 345, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8700, y: 270, w: 68, h: 14, temporary: true, used: false, fade: 0 },
    { x: 9010, y: 345, w: 88, h: 15, temporary: true, used: false, fade: 0 },
    { x: 9230, y: 285, w: 92, h: 15 }
  ];
  const phase10Traps = [
    { x: 170, y: FLOOR_Y - 18, w: 110, h: 18, trap: true },
    { x: 700, y: FLOOR_Y - 18, w: 115, h: 18, trap: true },
    { x: 1210, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 1715, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 2220, y: FLOOR_Y - 18, w: 120, h: 18, trap: true },
    { x: 2730, y: FLOOR_Y - 18, w: 122, h: 18, trap: true },
    { x: 3240, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 3760, y: FLOOR_Y - 18, w: 122, h: 18, trap: true },
    { x: 4275, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 4790, y: FLOOR_Y - 18, w: 122, h: 18, trap: true },
    { x: 5300, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 5820, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 6330, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 6850, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 7360, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 7880, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 8390, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 8910, y: FLOOR_Y - 18, w: 126, h: 18, trap: true }
  ];
  const phase10Coins = [
    { x: 145, y: 395 }, { x: 390, y: 300 }, { x: 550, y: 240 }, { x: 820, y: 300 },
    { x: 1050, y: 230 }, { x: 1320, y: 295 }, { x: 1555, y: 225 }, { x: 1835, y: 295 },
    { x: 2070, y: 220 }, { x: 2345, y: 295 }, { x: 2570, y: 220 }, { x: 2850, y: 295 },
    { x: 3080, y: 215 }, { x: 3370, y: 295 }, { x: 3600, y: 215 }, { x: 3880, y: 295 },
    { x: 4110, y: 215 }, { x: 4400, y: 295 }, { x: 4625, y: 215 }, { x: 4920, y: 295 },
    { x: 5140, y: 215 }, { x: 5430, y: 295 }, { x: 5655, y: 215 }, { x: 5940, y: 295 },
    { x: 6170, y: 215 }, { x: 6460, y: 295 }, { x: 6680, y: 215 }, { x: 6970, y: 295 },
    { x: 7200, y: 215 }, { x: 7480, y: 295 }, { x: 7720, y: 215 }, { x: 8000, y: 295 },
    { x: 8230, y: 215 }, { x: 8510, y: 295 }, { x: 8740, y: 215 }, { x: 9050, y: 295 },
    { x: 9500, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase10MovingObstacles = [
    { startX: 520, x: 520, y: 378, w: 48, h: 34, range: 78, speed: 4.6, phase: .2, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 1035, x: 1035, y: 265, startY: 265, w: 44, h: 32, range: 40, rangeY: 46, speed: 3.4, phase: 1.4, pattern: 'hover', enemy: true, color: '#54e8ff' },
    { startX: 1540, x: 1540, y: 370, w: 50, h: 36, range: 92, speed: 4.9, phase: 3.1, pattern: 'patrol', enemy: true, color: '#bd78ff' },
    { startX: 2075, x: 2075, y: 250, startY: 250, w: 46, h: 34, range: 54, rangeY: 34, speed: 3.8, phase: 5.2, pattern: 'zigzag', enemy: true, color: '#ffae4a' },
    { startX: 2580, x: 2580, y: 375, w: 50, h: 36, range: 96, speed: 5.1, phase: 2.2, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 3090, x: 3090, y: 245, startY: 245, w: 46, h: 34, range: 48, rangeY: 42, speed: 3.7, phase: 4.3, pattern: 'hover', enemy: true, color: '#54e8ff' },
    { startX: 3610, x: 3610, y: 372, w: 52, h: 36, range: 100, speed: 5.2, phase: 1.1, pattern: 'patrol', enemy: true, color: '#bd78ff' },
    { startX: 4120, x: 4120, y: 250, startY: 250, w: 46, h: 34, range: 56, rangeY: 38, speed: 4.1, phase: 5.8, pattern: 'zigzag', enemy: true, color: '#ffae4a' },
    { startX: 4635, x: 4635, y: 375, w: 52, h: 36, range: 102, speed: 5.4, phase: 2.7, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 5150, x: 5150, y: 245, startY: 245, w: 46, h: 34, range: 52, rangeY: 42, speed: 4.0, phase: 4.8, pattern: 'hover', enemy: true, color: '#54e8ff' },
    { startX: 5665, x: 5665, y: 372, w: 52, h: 36, range: 106, speed: 5.5, phase: 1.7, pattern: 'patrol', enemy: true, color: '#bd78ff' },
    { startX: 6180, x: 6180, y: 245, startY: 245, w: 46, h: 34, range: 60, rangeY: 40, speed: 4.2, phase: 3.9, pattern: 'zigzag', enemy: true, color: '#ffae4a' },
    { startX: 6690, x: 6690, y: 375, w: 54, h: 38, range: 108, speed: 5.7, phase: 5.1, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 7210, x: 7210, y: 245, startY: 245, w: 48, h: 34, range: 54, rangeY: 44, speed: 4.3, phase: 2.1, pattern: 'hover', enemy: true, color: '#54e8ff' },
    { startX: 7725, x: 7725, y: 372, w: 54, h: 38, range: 112, speed: 5.8, phase: 3.5, pattern: 'patrol', enemy: true, color: '#bd78ff' },
    { startX: 8235, x: 8235, y: 245, startY: 245, w: 48, h: 34, range: 62, rangeY: 42, speed: 4.4, phase: 5.5, pattern: 'zigzag', enemy: true, color: '#ffae4a' },
    { startX: 8750, x: 8750, y: 375, w: 54, h: 38, range: 110, speed: 5.9, phase: 1.4, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 2930, x: 2930, y: 350, w: 26, h: 76, range: 72, speed: 2.8, phase: 1.1, pattern: 'sweep', barrier: true, color: '#44edff' },
    { startX: 5480, x: 5480, y: 350, w: 26, h: 76, range: 78, speed: 3.1, phase: 4.2, pattern: 'sweep', barrier: true, color: '#ac79ff' },
    { startX: 8040, x: 8040, y: 350, w: 26, h: 76, range: 82, speed: 3.3, phase: 2.5, pattern: 'sweep', barrier: true, color: '#ff548d' }
  ];
  const phase11Ground = [
    { x: 0, w: 550 }, { x: 720, w: 420 }, { x: 1320, w: 420 },
    { x: 1920, w: 420 }, { x: 2520, w: 420 }, { x: 3120, w: 420 },
    { x: 3720, w: 420 }, { x: 4320, w: 420 }, { x: 4920, w: 420 },
    { x: 5520, w: 420 }, { x: 6120, w: 420 }, { x: 6720, w: 420 },
    { x: 7320, w: 420 }, { x: 7920, w: 420 }, { x: 8520, w: 420 },
    { x: 9120, w: 420 }, { x: 9720, w: 420 }, { x: 10320, w: 700 }
  ];
  const phase11Platforms = [
    { x: 390, y: 355, w: 90, h: 16, temporary: true, used: false, fade: 0 },
    { x: 565, y: 320, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 865, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1080, y: 315, w: 76, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1460, y: 350, w: 90, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1680, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2050, y: 350, w: 90, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2280, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2660, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2885, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3260, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 3480, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3860, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4080, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4460, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4680, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5060, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 5280, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5660, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 5880, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6260, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6480, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6860, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 7080, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7460, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 7680, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8060, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 8280, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8660, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 8880, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 9260, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 9480, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 9860, y: 350, w: 88, h: 16, temporary: true, used: false, fade: 0 },
    { x: 10080, y: 310, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 10460, y: 345, w: 94, h: 16, temporary: true, used: false, fade: 0 }
  ];
  const phase11Traps = [
    { x: 185, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 930, y: FLOOR_Y - 18, w: 122, h: 18, trap: true },
    { x: 1570, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 2170, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 2780, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 3380, y: FLOOR_Y - 18, w: 130, h: 18, trap: true },
    { x: 3990, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 4520, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 5770, y: FLOOR_Y - 18, w: 130, h: 18, trap: true },
    { x: 6380, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 6980, y: FLOOR_Y - 18, w: 130, h: 18, trap: true },
    { x: 7580, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 8780, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 9380, y: FLOOR_Y - 18, w: 130, h: 18, trap: true },
    { x: 9980, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 10560, y: FLOOR_Y - 18, w: 138, h: 18, trap: true }
  ];
  const phase11Coins = [
    { x: 150, y: 395 }, { x: 430, y: 300 }, { x: 600, y: 270 }, { x: 875, y: 295 },
    { x: 1105, y: 265 }, { x: 1480, y: 295 }, { x: 1710, y: 265 }, { x: 2070, y: 295 },
    { x: 2310, y: 265 }, { x: 2690, y: 295 }, { x: 2910, y: 265 }, { x: 3290, y: 295 },
    { x: 3510, y: 265 }, { x: 3890, y: 295 }, { x: 4110, y: 265 }, { x: 4490, y: 295 },
    { x: 4710, y: 265 }, { x: 5090, y: 295 }, { x: 5310, y: 265 }, { x: 5690, y: 295 },
    { x: 5910, y: 265 }, { x: 6290, y: 295 }, { x: 6510, y: 265 }, { x: 6890, y: 295 },
    { x: 7110, y: 265 }, { x: 7490, y: 295 }, { x: 7710, y: 265 }, { x: 8090, y: 295 },
    { x: 8310, y: 265 }, { x: 8690, y: 295 }, { x: 8910, y: 265 }, { x: 9290, y: 295 },
    { x: 9510, y: 265 }, { x: 9890, y: 295 }, { x: 10110, y: 265 }, { x: 10700, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase11Keys = [
    { id: 'key-aurora', x: 2100, y: 395, collected: false, phase: .4, color: '#63f1ff' },
    { id: 'key-violet', x: 4700, y: 395, collected: false, phase: 2.2, color: '#d38aff' },
    { id: 'key-solar', x: 7380, y: 395, collected: false, phase: 4.1, color: '#ffd166' }
  ];
  const phase11Doors = [
    { id: 'gate-alpha', x: 2590, y: 230, w: 40, h: 220, requiredKey: 'key-aurora', open: false, color: '#63f1ff' },
    { id: 'gate-beta', x: 5190, y: 230, w: 40, h: 220, requiredKey: 'key-violet', open: false, color: '#d38aff' },
    { id: 'gate-gamma', x: 8050, y: 230, w: 40, h: 220, requiredKey: 'key-solar', open: false, color: '#ffd166' }
  ];
  const phase11MovingObstacles = [
    { startX: 1110, x: 1110, y: 376, w: 52, h: 36, range: 92, speed: 5.2, phase: .6, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 1770, x: 1770, y: 265, startY: 265, w: 48, h: 34, range: 46, rangeY: 44, speed: 4.4, phase: 1.8, pattern: 'hover', enemy: true, color: '#54e8ff' },
    { startX: 3050, x: 3050, y: 372, w: 54, h: 38, range: 104, speed: 5.6, phase: 3.3, pattern: 'patrol', enemy: true, color: '#bd78ff' },
    { startX: 3680, x: 3680, y: 250, startY: 250, w: 48, h: 34, range: 58, rangeY: 40, speed: 4.5, phase: 4.2, pattern: 'zigzag', enemy: true, color: '#ffae4a' },
    { startX: 4280, x: 4280, y: 375, w: 54, h: 38, range: 108, speed: 5.8, phase: 1.2, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 4880, x: 4880, y: 250, startY: 250, w: 48, h: 34, range: 60, rangeY: 42, speed: 4.7, phase: 2.8, pattern: 'hover', enemy: true, color: '#54e8ff' },
    { startX: 6080, x: 6080, y: 375, w: 54, h: 38, range: 112, speed: 6.0, phase: 5.2, pattern: 'patrol', enemy: true, color: '#bd78ff' },
    { startX: 6680, x: 6680, y: 250, startY: 250, w: 48, h: 34, range: 62, rangeY: 42, speed: 4.8, phase: 3.6, pattern: 'zigzag', enemy: true, color: '#ffae4a' },
    { startX: 7280, x: 7280, y: 375, w: 56, h: 38, range: 116, speed: 6.1, phase: 2.4, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 8480, x: 8480, y: 250, startY: 250, w: 50, h: 34, range: 64, rangeY: 44, speed: 4.9, phase: 5.5, pattern: 'hover', enemy: true, color: '#54e8ff' },
    { startX: 9080, x: 9080, y: 375, w: 56, h: 38, range: 118, speed: 6.2, phase: 1.4, pattern: 'patrol', enemy: true, color: '#bd78ff' },
    { startX: 9680, x: 9680, y: 250, startY: 250, w: 50, h: 34, range: 66, rangeY: 42, speed: 5.0, phase: 4.4, pattern: 'zigzag', enemy: true, color: '#ffae4a' },
    { startX: 10300, x: 10300, y: 375, w: 56, h: 38, range: 120, speed: 6.4, phase: 2.8, pattern: 'sweep', enemy: true, color: '#ff5c8a' },
    { startX: 3440, x: 3440, y: 350, w: 28, h: 76, range: 82, speed: 3.4, phase: .9, pattern: 'sweep', barrier: true, color: '#54e8ff' },
    { startX: 6380, x: 6380, y: 350, w: 28, h: 76, range: 86, speed: 3.6, phase: 2.7, pattern: 'sweep', barrier: true, color: '#d38aff' },
    { startX: 9380, x: 9380, y: 350, w: 28, h: 76, range: 90, speed: 3.8, phase: 4.6, pattern: 'sweep', barrier: true, color: '#ff5c8a' }
  ];
  const phase12Ground = [
    { x: 0, w: 450 }, { x: 630, w: 380 }, { x: 1160, w: 360 },
    { x: 1710, w: 380 }, { x: 2260, w: 340 }, { x: 2780, w: 360 },
    { x: 3320, w: 350 }, { x: 3850, w: 350 }, { x: 4380, w: 350 },
    { x: 4910, w: 360 }, { x: 5450, w: 340 }, { x: 5970, w: 360 },
    { x: 6510, w: 350 }, { x: 7040, w: 350 }, { x: 7570, w: 360 },
    { x: 8110, w: 350 }, { x: 8640, w: 350 }, { x: 9170, w: 360 },
    { x: 9710, w: 350 }, { x: 10240, w: 350 }, { x: 10770, w: 1000 }
  ];
  const phase12Platforms = [
    { x: 335, y: 355, w: 58, h: 15, temporary: true, used: false, fade: 0 },
    { x: 520, y: 330, w: 48, h: 14, temporary: true, used: false, fade: 0 },
    { x: 770, y: 350, w: 56, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1040, y: 325, w: 48, h: 14, temporary: true, used: false, fade: 0 },
    { x: 1310, y: 350, w: 54, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1570, y: 320, w: 46, h: 14, temporary: true, used: false, fade: 0 },
    { x: 1850, y: 350, w: 54, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2110, y: 315, w: 46, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2390, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2640, y: 315, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 2920, y: 350, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3180, y: 315, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3460, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3720, y: 310, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 3990, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4250, y: 310, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 4520, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4780, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5050, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5310, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 5590, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5850, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 6130, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6390, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 6670, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6930, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 7200, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7460, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 7730, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7990, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 8270, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8530, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 8800, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 9060, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 9340, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 9600, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 9870, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 10130, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 },
    { x: 10400, y: 345, w: 52, h: 15, temporary: true, used: false, fade: 0 },
    { x: 10660, y: 305, w: 44, h: 14, temporary: true, used: false, fade: 0 }
  ];
  const phase12Traps = [
    { x: 165, y: FLOOR_Y - 18, w: 118, h: 18, trap: true },
    { x: 790, y: FLOOR_Y - 18, w: 124, h: 18, trap: true },
    { x: 1330, y: FLOOR_Y - 18, w: 128, h: 18, trap: true },
    { x: 1850, y: FLOOR_Y - 18, w: 126, h: 18, trap: true },
    { x: 2380, y: FLOOR_Y - 18, w: 132, h: 18, trap: true },
    { x: 2940, y: FLOOR_Y - 18, w: 128, h: 18, trap: true },
    { x: 3460, y: FLOOR_Y - 18, w: 132, h: 18, trap: true },
    { x: 3990, y: FLOOR_Y - 18, w: 128, h: 18, trap: true },
    { x: 4520, y: FLOOR_Y - 18, w: 134, h: 18, trap: true },
    { x: 5050, y: FLOOR_Y - 18, w: 130, h: 18, trap: true },
    { x: 5590, y: FLOOR_Y - 18, w: 132, h: 18, trap: true },
    { x: 6130, y: FLOOR_Y - 18, w: 130, h: 18, trap: true },
    { x: 6670, y: FLOOR_Y - 18, w: 134, h: 18, trap: true },
    { x: 7200, y: FLOOR_Y - 18, w: 132, h: 18, trap: true },
    { x: 7730, y: FLOOR_Y - 18, w: 134, h: 18, trap: true },
    { x: 8270, y: FLOOR_Y - 18, w: 132, h: 18, trap: true },
    { x: 8800, y: FLOOR_Y - 18, w: 134, h: 18, trap: true },
    { x: 9340, y: FLOOR_Y - 18, w: 132, h: 18, trap: true },
    { x: 9870, y: FLOOR_Y - 18, w: 134, h: 18, trap: true },
    { x: 10400, y: FLOOR_Y - 18, w: 136, h: 18, trap: true }
  ];
  const phase12Coins = [
    { x: 135, y: 395 }, { x: 365, y: 300 }, { x: 545, y: 280 }, { x: 800, y: 295 },
    { x: 1060, y: 270 }, { x: 1340, y: 295 }, { x: 1590, y: 265 }, { x: 1870, y: 295 },
    { x: 2130, y: 260 }, { x: 2400, y: 290 }, { x: 2660, y: 260 }, { x: 2940, y: 290 },
    { x: 3200, y: 260 }, { x: 3480, y: 290 }, { x: 3740, y: 255 }, { x: 4010, y: 290 },
    { x: 4270, y: 255 }, { x: 4540, y: 290 }, { x: 4800, y: 255 }, { x: 5070, y: 290 },
    { x: 5330, y: 255 }, { x: 5610, y: 290 }, { x: 5870, y: 255 }, { x: 6150, y: 290 },
    { x: 6410, y: 255 }, { x: 6690, y: 290 }, { x: 6950, y: 255 }, { x: 7220, y: 290 },
    { x: 7480, y: 255 }, { x: 7750, y: 290 }, { x: 8010, y: 255 }, { x: 8290, y: 290 },
    { x: 8550, y: 255 }, { x: 8820, y: 290 }, { x: 9080, y: 255 }, { x: 9360, y: 290 },
    { x: 9620, y: 255 }, { x: 9890, y: 290 }, { x: 10150, y: 255 }, { x: 10420, y: 290 },
    { x: 10900, y: 395 }, { x: 11400, y: 395 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase12Lasers = [
    { startX: 340, startY: 375, x: 340, y: 375, w: 100, h: 8, axis: 'horizontal', moving: false, period: 1.8, phase: .2 },
    { startX: 850, startY: 285, x: 850, y: 285, w: 9, h: 100, axis: 'vertical', moving: true, rangeX: 26, rangeY: 0, period: 1.7, phase: 1.1 },
    { startX: 1370, startY: 350, x: 1370, y: 350, w: 130, h: 8, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 18, period: 1.6, phase: 2.4 },
    { startX: 1930, startY: 245, x: 1930, y: 245, w: 9, h: 132, axis: 'vertical', moving: true, rangeX: 22, rangeY: 0, period: 1.5, phase: .8 },
    { startX: 2470, startY: 350, x: 2470, y: 350, w: 138, h: 9, axis: 'horizontal', moving: false, period: 1.7, phase: 3.1 },
    { startX: 3000, startY: 230, x: 3000, y: 230, w: 9, h: 145, axis: 'vertical', moving: true, rangeX: 28, rangeY: 0, period: 1.4, phase: 4.3 },
    { startX: 3540, startY: 340, x: 3540, y: 340, w: 138, h: 8, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 22, period: 1.5, phase: 2.1 },
    { startX: 4070, startY: 235, x: 4070, y: 235, w: 9, h: 145, axis: 'vertical', moving: true, rangeX: 25, rangeY: 0, period: 1.35, phase: 5.2 },
    { startX: 4600, startY: 345, x: 4600, y: 345, w: 138, h: 9, axis: 'horizontal', moving: false, period: 1.55, phase: 1.8 },
    { startX: 5120, startY: 230, x: 5120, y: 230, w: 9, h: 145, axis: 'vertical', moving: true, rangeX: 28, rangeY: 0, period: 1.35, phase: 2.9 },
    { startX: 5660, startY: 340, x: 5660, y: 340, w: 142, h: 8, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 24, period: 1.4, phase: 4.7 },
    { startX: 6200, startY: 230, x: 6200, y: 230, w: 9, h: 145, axis: 'vertical', moving: true, rangeX: 30, rangeY: 0, period: 1.3, phase: 1.5 },
    { startX: 6740, startY: 340, x: 6740, y: 340, w: 140, h: 9, axis: 'horizontal', moving: false, period: 1.5, phase: 3.7 },
    { startX: 7270, startY: 225, x: 7270, y: 225, w: 9, h: 150, axis: 'vertical', moving: true, rangeX: 28, rangeY: 0, period: 1.25, phase: 4.8 },
    { startX: 7800, startY: 340, x: 7800, y: 340, w: 145, h: 8, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 24, period: 1.35, phase: .5 },
    { startX: 8340, startY: 225, x: 8340, y: 225, w: 9, h: 150, axis: 'vertical', moving: true, rangeX: 30, rangeY: 0, period: 1.2, phase: 3.2 },
    { startX: 8870, startY: 340, x: 8870, y: 340, w: 144, h: 9, axis: 'horizontal', moving: false, period: 1.4, phase: 5.4 },
    { startX: 9410, startY: 225, x: 9410, y: 225, w: 9, h: 150, axis: 'vertical', moving: true, rangeX: 30, rangeY: 0, period: 1.15, phase: 2.5 },
    { startX: 9940, startY: 340, x: 9940, y: 340, w: 144, h: 8, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 26, period: 1.3, phase: 4.1 },
    { startX: 10470, startY: 225, x: 10470, y: 225, w: 9, h: 150, axis: 'vertical', moving: true, rangeX: 32, rangeY: 0, period: 1.1, phase: .9 }
  ];
  const phase12RotatingHazards = [
    { x: 1020, y: 340, radius: 34, angle: 0, startAngle: 0, speed: 3.8, phase: .2, color: '#42f7ff' },
    { x: 2190, y: 325, radius: 38, angle: .5, startAngle: .5, speed: -4.1, phase: 1.4, color: '#a474ff' },
    { x: 3260, y: 335, radius: 36, angle: 0, startAngle: 0, speed: 4.4, phase: 2.2, color: '#42f7ff' },
    { x: 4320, y: 315, radius: 40, angle: .8, startAngle: .8, speed: -4.6, phase: 4.1, color: '#ff4fbd' },
    { x: 5380, y: 340, radius: 36, angle: 0, startAngle: 0, speed: 4.8, phase: 3.5, color: '#42f7ff' },
    { x: 6440, y: 320, radius: 40, angle: .3, startAngle: .3, speed: -5.0, phase: 5.1, color: '#a474ff' },
    { x: 7500, y: 335, radius: 38, angle: 0, startAngle: 0, speed: 5.2, phase: 1.7, color: '#ff4fbd' },
    { x: 8560, y: 315, radius: 42, angle: .6, startAngle: .6, speed: -5.4, phase: 2.8, color: '#42f7ff' },
    { x: 9620, y: 340, radius: 38, angle: 0, startAngle: 0, speed: 5.6, phase: 4.6, color: '#a474ff' },
    { x: 10680, y: 320, radius: 42, angle: .4, startAngle: .4, speed: -5.8, phase: .9, color: '#ff4fbd' }
  ];
  const phase13Ground = [
    { x: 0, w: 690 }, { x: 920, w: 740 }, { x: 1890, w: 740 },
    { x: 2860, w: 720 }, { x: 3810, w: 720 }, { x: 4760, w: 720 },
    { x: 5710, w: 720 }, { x: 6660, w: 720 }, { x: 7610, w: 720 },
    { x: 8560, w: 930 }
  ];
  const phase13Platforms = [
    { x: 330, y: 350, w: 72, h: 16, temporary: true, used: false, fade: 0 },
    { x: 650, y: 315, w: 62, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1070, y: 340, w: 72, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1420, y: 310, w: 62, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2010, y: 345, w: 70, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2340, y: 305, w: 60, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2980, y: 340, w: 70, h: 16, temporary: true, used: false, fade: 0 },
    { x: 3310, y: 300, w: 60, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3930, y: 340, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4250, y: 300, w: 60, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4880, y: 340, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 5200, y: 300, w: 60, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5830, y: 340, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6150, y: 300, w: 60, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6780, y: 340, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 7100, y: 300, w: 60, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7730, y: 340, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 8050, y: 300, w: 60, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8700, y: 340, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 9030, y: 305, w: 60, h: 15, temporary: true, used: false, fade: 0 }
  ];
  const phase13Traps = [
    { x: 1120, y: FLOOR_Y - 18, w: 108, h: 18, trap: true },
    { x: 2045, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 3000, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 3970, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 4920, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 5870, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 6820, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 7770, y: FLOOR_Y - 18, w: 116, h: 18, trap: true },
    { x: 8720, y: FLOOR_Y - 18, w: 120, h: 18, trap: true }
  ];
  const phase13Coins = [
    { x: 130, y: 390 }, { x: 370, y: 300 }, { x: 610, y: 275 }, { x: 1010, y: 390 },
    { x: 1150, y: 285 }, { x: 1510, y: 270 }, { x: 1985, y: 390 }, { x: 2090, y: 285 },
    { x: 2430, y: 270 }, { x: 2950, y: 390 }, { x: 3050, y: 285 }, { x: 3400, y: 270 },
    { x: 3900, y: 390 }, { x: 4020, y: 285 }, { x: 4350, y: 270 }, { x: 4850, y: 390 },
    { x: 4970, y: 285 }, { x: 5300, y: 270 }, { x: 5800, y: 390 }, { x: 5920, y: 285 },
    { x: 6250, y: 270 }, { x: 6750, y: 390 }, { x: 6870, y: 285 }, { x: 7200, y: 270 },
    { x: 7700, y: 390 }, { x: 7820, y: 285 }, { x: 8150, y: 270 }, { x: 8650, y: 390 },
    { x: 8780, y: 285 }, { x: 9160, y: 390 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase13MovingObstacles = [
    { startX: 1260, x: 1260, y: 245, startY: 245, w: 48, h: 34, range: 48, rangeY: 38, speed: 2.8, phase: 1.5, pattern: 'hover', enemy: true, color: '#bd86ff' },
    { startX: 2220, x: 2220, y: 370, w: 50, h: 38, range: 104, speed: 3.4, phase: 2.2, pattern: 'patrol', enemy: true, color: '#ff68c8' },
    { startX: 3180, x: 3180, y: 245, startY: 245, w: 48, h: 34, range: 52, rangeY: 42, speed: 3.0, phase: 3.1, pattern: 'zigzag', enemy: true, color: '#55f4ff' },
    { startX: 4140, x: 4140, y: 370, w: 50, h: 38, range: 110, speed: 3.5, phase: 4.4, pattern: 'sweep', enemy: true, color: '#bd86ff' },
    { startX: 5090, x: 5090, y: 245, startY: 245, w: 48, h: 34, range: 52, rangeY: 40, speed: 3.1, phase: 5.2, pattern: 'hover', enemy: true, color: '#ff68c8' },
    { startX: 6040, x: 6040, y: 370, w: 50, h: 38, range: 112, speed: 3.6, phase: 1.9, pattern: 'patrol', enemy: true, color: '#55f4ff' },
    { startX: 7000, x: 7000, y: 245, startY: 245, w: 48, h: 34, range: 54, rangeY: 42, speed: 3.2, phase: 2.7, pattern: 'zigzag', enemy: true, color: '#bd86ff' },
    { startX: 7950, x: 7950, y: 370, w: 50, h: 38, range: 114, speed: 3.7, phase: 3.8, pattern: 'sweep', enemy: true, color: '#ff68c8' },
    { startX: 8910, x: 8910, y: 245, startY: 245, w: 48, h: 34, range: 56, rangeY: 42, speed: 3.3, phase: 4.9, pattern: 'hover', enemy: true, color: '#55f4ff' }
  ];
  const phase13Portals = [
    { id: 'portal-13-a', targetId: 'portal-13-b', label: 'A', x: 590, y: FLOOR_Y - 122, w: 48, h: 122, color: '#41f3ff' },
    { id: 'portal-13-b', targetId: 'portal-13-a', label: 'A', x: 920, y: FLOOR_Y - 122, w: 48, h: 122, color: '#a66bff' },
    { id: 'portal-13-c', targetId: 'portal-13-d', label: 'B', x: 1590, y: FLOOR_Y - 122, w: 48, h: 122, color: '#ff65ce' },
    { id: 'portal-13-d', targetId: 'portal-13-c', label: 'B', x: 1890, y: FLOOR_Y - 122, w: 48, h: 122, color: '#41f3ff' },
    { id: 'portal-13-e', targetId: 'portal-13-f', label: 'C', x: 2560, y: FLOOR_Y - 122, w: 48, h: 122, color: '#a66bff' },
    { id: 'portal-13-f', targetId: 'portal-13-e', label: 'C', x: 2860, y: FLOOR_Y - 122, w: 48, h: 122, color: '#ff65ce' },
    { id: 'portal-13-g', targetId: 'portal-13-h', label: 'D', x: 3510, y: FLOOR_Y - 122, w: 48, h: 122, color: '#41f3ff' },
    { id: 'portal-13-h', targetId: 'portal-13-g', label: 'D', x: 3810, y: FLOOR_Y - 122, w: 48, h: 122, color: '#a66bff' },
    { id: 'portal-13-i', targetId: 'portal-13-j', label: 'E', x: 4460, y: FLOOR_Y - 122, w: 48, h: 122, color: '#ff65ce' },
    { id: 'portal-13-j', targetId: 'portal-13-i', label: 'E', x: 4760, y: FLOOR_Y - 122, w: 48, h: 122, color: '#41f3ff' },
    { id: 'portal-13-k', targetId: 'portal-13-l', label: 'F', x: 5410, y: FLOOR_Y - 122, w: 48, h: 122, color: '#a66bff' },
    { id: 'portal-13-l', targetId: 'portal-13-k', label: 'F', x: 5710, y: FLOOR_Y - 122, w: 48, h: 122, color: '#ff65ce' },
    { id: 'portal-13-m', targetId: 'portal-13-n', label: 'G', x: 6360, y: FLOOR_Y - 122, w: 48, h: 122, color: '#41f3ff' },
    { id: 'portal-13-n', targetId: 'portal-13-m', label: 'G', x: 6660, y: FLOOR_Y - 122, w: 48, h: 122, color: '#a66bff' },
    { id: 'portal-13-o', targetId: 'portal-13-p', label: 'H', x: 7310, y: FLOOR_Y - 122, w: 48, h: 122, color: '#ff65ce' },
    { id: 'portal-13-p', targetId: 'portal-13-o', label: 'H', x: 7610, y: FLOOR_Y - 122, w: 48, h: 122, color: '#41f3ff' }
  ];
  const phase14Ground = [
    { x: 0, w: 740 }, { x: 950, w: 950 }, { x: 2110, w: 950 },
    { x: 3270, w: 950 }, { x: 4430, w: 950 }, { x: 5590, w: 950 },
    { x: 6750, w: 950 }, { x: 7910, w: 1000 }
  ];
  const phase14Ceilings = [
    { x: 680, y: 72, w: 1240, h: 20 },
    { x: 3040, y: 72, w: 1200, h: 20 },
    { x: 5360, y: 72, w: 1200, h: 20 },
    { x: 7680, y: 72, w: 900, h: 20 }
  ];
  const phase14GravityZones = [
    { x: 700, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 1880, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' },
    { x: 3060, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 4200, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' },
    { x: 5380, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 6520, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' },
    { x: 7700, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 8480, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' }
  ];
  const phase14Platforms = [
    { x: 360, y: 350, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 790, y: 300, w: 64, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1160, y: 305, w: 72, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1530, y: 330, w: 66, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2210, y: 350, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1970, y: 260, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2650, y: 300, w: 64, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3370, y: 350, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4290, y: 260, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 3810, y: 300, w: 64, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4530, y: 350, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4970, y: 300, w: 64, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5690, y: 350, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6130, y: 300, w: 64, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6850, y: 350, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6610, y: 260, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 7290, y: 300, w: 64, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8010, y: 350, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 8450, y: 300, w: 64, h: 15, temporary: true, used: false, fade: 0 }
  ];
  const phase14Traps = [
    { x: 1130, y: FLOOR_Y - 18, w: 100, h: 18, trap: true },
    { x: 2240, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 3400, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 4560, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 5720, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 6880, y: FLOOR_Y - 18, w: 112, h: 18, trap: true },
    { x: 8040, y: FLOOR_Y - 18, w: 112, h: 18, trap: true }
  ];
  const phase14Coins = [
    { x: 140, y: 390 }, { x: 390, y: 300 }, { x: 820, y: 245 }, { x: 1110, y: 150 },
    { x: 1510, y: 150 }, { x: 1980, y: 390 }, { x: 2250, y: 285 }, { x: 2680, y: 245 },
    { x: 3170, y: 150 }, { x: 3580, y: 150 }, { x: 4300, y: 390 }, { x: 4570, y: 285 },
    { x: 5000, y: 245 }, { x: 5490, y: 150 }, { x: 5900, y: 150 }, { x: 6620, y: 390 },
    { x: 6890, y: 285 }, { x: 7320, y: 245 }, { x: 7810, y: 150 }, { x: 8230, y: 150 },
    { x: 8650, y: 390 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase14MovingObstacles = [
    { startX: 1260, x: 1260, y: 245, startY: 245, w: 48, h: 34, range: 48, rangeY: 38, speed: 2.8, phase: .7, pattern: 'hover', enemy: true, color: '#57efff' },
    { startX: 2420, x: 2420, y: 370, w: 52, h: 38, range: 105, speed: 3.2, phase: 1.6, pattern: 'sweep', enemy: true, color: '#c486ff' },
    { startX: 3550, x: 3550, y: 245, startY: 245, w: 48, h: 34, range: 52, rangeY: 40, speed: 3.0, phase: 2.5, pattern: 'zigzag', enemy: true, color: '#ff68c8' },
    { startX: 4700, x: 4700, y: 370, w: 52, h: 38, range: 110, speed: 3.4, phase: 3.3, pattern: 'patrol', enemy: true, color: '#57efff' },
    { startX: 5860, x: 5860, y: 245, startY: 245, w: 48, h: 34, range: 54, rangeY: 42, speed: 3.1, phase: 4.2, pattern: 'hover', enemy: true, color: '#c486ff' },
    { startX: 7020, x: 7020, y: 370, w: 52, h: 38, range: 114, speed: 3.5, phase: 5.1, pattern: 'sweep', enemy: true, color: '#ff68c8' },
    { startX: 8170, x: 8170, y: 245, startY: 245, w: 48, h: 34, range: 56, rangeY: 44, speed: 3.2, phase: 1.9, pattern: 'zigzag', enemy: true, color: '#57efff' }
  ];
  const phase15Ground = [
    { x: 0, w: 700, slippery: true }, { x: 900, w: 900, slippery: true },
    { x: 2000, w: 900, slippery: true }, { x: 3100, w: 900, slippery: true },
    { x: 4200, w: 900, slippery: true }, { x: 5300, w: 900, slippery: true },
    { x: 6400, w: 900, slippery: true }, { x: 7500, w: 1100, slippery: true }
  ];
  const phase15Platforms = [
    { x: 340, y: 350, w: 82, h: 17, temporary: true, used: false, fade: 0, slippery: true },
    { x: 680, y: 310, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1080, y: 350, w: 78, h: 17, temporary: true, used: false, fade: 0, slippery: true },
    { x: 1490, y: 305, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2180, y: 350, w: 78, h: 17, temporary: true, used: false, fade: 0, slippery: true },
    { x: 2580, y: 305, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 3280, y: 350, w: 78, h: 17, temporary: true, used: false, fade: 0, slippery: true },
    { x: 3680, y: 305, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4380, y: 350, w: 78, h: 17, temporary: true, used: false, fade: 0, slippery: true },
    { x: 4780, y: 305, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 5480, y: 350, w: 78, h: 17, temporary: true, used: false, fade: 0, slippery: true },
    { x: 5880, y: 305, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6580, y: 350, w: 78, h: 17, temporary: true, used: false, fade: 0, slippery: true },
    { x: 6980, y: 305, w: 68, h: 16, temporary: true, used: false, fade: 0 },
    { x: 7680, y: 350, w: 78, h: 17, temporary: true, used: false, fade: 0, slippery: true },
    { x: 8080, y: 305, w: 68, h: 16, temporary: true, used: false, fade: 0 }
  ];
  const phase15Traps = [
    { x: 1180, y: FLOOR_Y - 20, w: 112, h: 20, trap: true },
    { x: 2290, y: FLOOR_Y - 20, w: 118, h: 20, trap: true },
    { x: 3390, y: FLOOR_Y - 20, w: 118, h: 20, trap: true },
    { x: 4490, y: FLOOR_Y - 20, w: 118, h: 20, trap: true },
    { x: 5590, y: FLOOR_Y - 20, w: 118, h: 20, trap: true },
    { x: 6690, y: FLOOR_Y - 20, w: 118, h: 20, trap: true },
    { x: 7790, y: FLOOR_Y - 20, w: 118, h: 20, trap: true }
  ];
  const phase15Coins = [
    { x: 135, y: 390 }, { x: 380, y: 295 }, { x: 705, y: 260 }, { x: 980, y: 390 },
    { x: 1160, y: 285 }, { x: 1540, y: 260 }, { x: 2080, y: 390 }, { x: 2350, y: 285 },
    { x: 2630, y: 260 }, { x: 3180, y: 390 }, { x: 3450, y: 285 }, { x: 3730, y: 260 },
    { x: 4280, y: 390 }, { x: 4550, y: 285 }, { x: 4830, y: 260 }, { x: 5380, y: 390 },
    { x: 5650, y: 285 }, { x: 5930, y: 260 }, { x: 6480, y: 390 }, { x: 6750, y: 285 },
    { x: 7030, y: 260 }, { x: 7580, y: 390 }, { x: 7850, y: 285 }, { x: 8170, y: 390 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase15MovingObstacles = [
    { startX: 520, x: 520, y: 365, w: 50, h: 38, range: 95, speed: 3.1, phase: .4, pattern: 'sweep', enemy: true, color: '#7beaff' },
    { startX: 1360, x: 1360, y: 245, startY: 245, w: 48, h: 34, range: 48, rangeY: 42, speed: 2.8, phase: 1.5, pattern: 'hover', enemy: true, color: '#b5c8ff' },
    { startX: 2460, x: 2460, y: 365, w: 52, h: 38, range: 104, speed: 3.3, phase: 2.4, pattern: 'patrol', enemy: true, color: '#78e4ff' },
    { startX: 3560, x: 3560, y: 245, startY: 245, w: 48, h: 34, range: 54, rangeY: 44, speed: 3.0, phase: 3.2, pattern: 'zigzag', enemy: true, color: '#c5d5ff' },
    { startX: 4660, x: 4660, y: 365, w: 52, h: 38, range: 110, speed: 3.4, phase: 4.1, pattern: 'sweep', enemy: true, color: '#78e4ff' },
    { startX: 5760, x: 5760, y: 245, startY: 245, w: 48, h: 34, range: 56, rangeY: 46, speed: 3.1, phase: 5.0, pattern: 'hover', enemy: true, color: '#c5d5ff' },
    { startX: 6860, x: 6860, y: 365, w: 52, h: 38, range: 114, speed: 3.5, phase: 1.8, pattern: 'patrol', enemy: true, color: '#78e4ff' },
    { startX: 7960, x: 7960, y: 245, startY: 245, w: 48, h: 34, range: 58, rangeY: 46, speed: 3.2, phase: 2.8, pattern: 'zigzag', enemy: true, color: '#c5d5ff' }
  ];
  const phase15FallingBlocks = [
    { x: 1260, startX: 1260, y: 75, startY: 75, w: 52, h: 48, triggerRange: 170, triggered: false, warning: 0, falling: false, settled: false, vy: 0, settleTimer: 0 },
    { x: 2360, startX: 2360, y: 75, startY: 75, w: 54, h: 50, triggerRange: 180, triggered: false, warning: 0, falling: false, settled: false, vy: 0, settleTimer: 0 },
    { x: 3460, startX: 3460, y: 75, startY: 75, w: 54, h: 50, triggerRange: 180, triggered: false, warning: 0, falling: false, settled: false, vy: 0, settleTimer: 0 },
    { x: 4560, startX: 4560, y: 75, startY: 75, w: 54, h: 50, triggerRange: 180, triggered: false, warning: 0, falling: false, settled: false, vy: 0, settleTimer: 0 },
    { x: 5660, startX: 5660, y: 75, startY: 75, w: 54, h: 50, triggerRange: 180, triggered: false, warning: 0, falling: false, settled: false, vy: 0, settleTimer: 0 },
    { x: 6760, startX: 6760, y: 75, startY: 75, w: 54, h: 50, triggerRange: 180, triggered: false, warning: 0, falling: false, settled: false, vy: 0, settleTimer: 0 },
    { x: 7860, startX: 7860, y: 75, startY: 75, w: 56, h: 52, triggerRange: 180, triggered: false, warning: 0, falling: false, settled: false, vy: 0, settleTimer: 0 }
  ];
  const phase16Ground = [
    { x: 0, w: 650 }, { x: 900, w: 840 }, { x: 1980, w: 840 },
    { x: 3060, w: 840 }, { x: 4140, w: 840 }, { x: 5220, w: 840 },
    { x: 6300, w: 840 }, { x: 7380, w: 840 }, { x: 8460, w: 540 }
  ];
  const phase16Platforms = [
    { x: 600, y: 356, w: 88, h: 17, temporary: true, used: false, fade: 0 },
    { x: 760, y: 322, w: 104, h: 17, moving: true, startX: 760, startY: 322, rangeX: 28, rangeY: 12, speed: 1.5, phase: .4 },
    { x: 840, y: 366, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1690, y: 356, w: 88, h: 17, temporary: true, used: false, fade: 0 },
    { x: 1840, y: 318, w: 108, h: 17, moving: true, startX: 1840, startY: 318, rangeX: 32, rangeY: 14, speed: 1.7, phase: 1.2 },
    { x: 1925, y: 366, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2770, y: 356, w: 88, h: 17, temporary: true, used: false, fade: 0 },
    { x: 2920, y: 320, w: 104, h: 17, moving: true, startX: 2920, startY: 320, rangeX: 30, rangeY: 12, speed: 1.6, phase: 2.1 },
    { x: 3005, y: 366, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 3850, y: 356, w: 88, h: 17, temporary: true, used: false, fade: 0 },
    { x: 4000, y: 318, w: 108, h: 17, moving: true, startX: 4000, startY: 318, rangeX: 32, rangeY: 14, speed: 1.8, phase: 3.2 },
    { x: 4085, y: 366, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4930, y: 356, w: 88, h: 17, temporary: true, used: false, fade: 0 },
    { x: 5080, y: 322, w: 104, h: 17, moving: true, startX: 5080, startY: 322, rangeX: 30, rangeY: 12, speed: 1.6, phase: 4.1 },
    { x: 5165, y: 366, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6010, y: 356, w: 88, h: 17, temporary: true, used: false, fade: 0 },
    { x: 6160, y: 318, w: 108, h: 17, moving: true, startX: 6160, startY: 318, rangeX: 32, rangeY: 14, speed: 1.8, phase: 5.1 },
    { x: 6245, y: 366, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 7090, y: 356, w: 88, h: 17, temporary: true, used: false, fade: 0 },
    { x: 7240, y: 322, w: 104, h: 17, moving: true, startX: 7240, startY: 322, rangeX: 30, rangeY: 12, speed: 1.7, phase: 5.8 },
    { x: 7325, y: 366, w: 76, h: 16, temporary: true, used: false, fade: 0 },
    { x: 8170, y: 356, w: 88, h: 17, temporary: true, used: false, fade: 0 },
    { x: 8320, y: 320, w: 104, h: 17, moving: true, startX: 8320, startY: 320, rangeX: 28, rangeY: 12, speed: 1.6, phase: 2.8 }
  ];
  const phase16Traps = [
    { x: 1120, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 2260, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 3340, y: FLOOR_Y - 22, w: 74, h: 22 }, { x: 4420, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5500, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 6580, y: FLOOR_Y - 22, w: 74, h: 22 },
    { x: 7660, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 8590, y: FLOOR_Y - 22, w: 72, h: 22 }
  ];
  const phase16Coins = [
    { x: 160, y: 390 }, { x: 620, y: 315 }, { x: 1040, y: 390 }, { x: 1580, y: 280 },
    { x: 2120, y: 390 }, { x: 2660, y: 280 }, { x: 3200, y: 390 }, { x: 3740, y: 280 },
    { x: 4280, y: 390 }, { x: 4820, y: 280 }, { x: 5360, y: 390 }, { x: 5900, y: 280 },
    { x: 6440, y: 390 }, { x: 6980, y: 280 }, { x: 7520, y: 390 }, { x: 8060, y: 280 },
    { x: 8660, y: 390 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase16MovingObstacles = [
    { startX: 1280, x: 1280, y: 288, startY: 288, w: 42, h: 42, range: 24, rangeY: 48, speed: 2.6, phase: .5, pattern: 'hover', fire: true },
    { startX: 2460, x: 2460, y: 300, startY: 300, w: 44, h: 44, range: 76, rangeY: 22, speed: 2.9, phase: 1.7, pattern: 'sweep', fire: true },
    { startX: 3540, x: 3540, y: 278, startY: 278, w: 42, h: 42, range: 28, rangeY: 46, speed: 2.8, phase: 2.8, pattern: 'zigzag', fire: true },
    { startX: 4620, x: 4620, y: 300, startY: 300, w: 44, h: 44, range: 80, rangeY: 20, speed: 3.0, phase: 3.9, pattern: 'sweep', fire: true },
    { startX: 5700, x: 5700, y: 278, startY: 278, w: 42, h: 42, range: 28, rangeY: 46, speed: 2.9, phase: 4.8, pattern: 'hover', fire: true },
    { startX: 6780, x: 6780, y: 300, startY: 300, w: 44, h: 44, range: 84, rangeY: 20, speed: 3.1, phase: 5.6, pattern: 'sweep', fire: true },
    { startX: 7860, x: 7860, y: 278, startY: 278, w: 42, h: 42, range: 28, rangeY: 46, speed: 3.0, phase: 1.2, pattern: 'zigzag', fire: true }
  ];
  const phase16FireHazards = [
    { x: 480, y: FLOOR_Y - 90, w: 36, h: 90, period: 2.3, phase: .3, active: true },
    { x: 1510, y: FLOOR_Y - 118, w: 40, h: 118, period: 2.7, phase: 1.2, active: true },
    { x: 2550, y: FLOOR_Y - 92, w: 36, h: 92, period: 2.4, phase: 2.3, active: true },
    { x: 3630, y: FLOOR_Y - 122, w: 42, h: 122, period: 2.9, phase: .8, active: true },
    { x: 4710, y: FLOOR_Y - 96, w: 38, h: 96, period: 2.5, phase: 1.8, active: true },
    { x: 5790, y: FLOOR_Y - 122, w: 42, h: 122, period: 2.8, phase: 2.9, active: true },
    { x: 6870, y: FLOOR_Y - 94, w: 38, h: 94, period: 2.4, phase: .6, active: true },
    { x: 7950, y: FLOOR_Y - 120, w: 42, h: 120, period: 2.8, phase: 1.6, active: true }
  ];
  const phase16Lava = { y: VIEW_H - 5, startY: VIEW_H - 5, minY: FLOOR_Y + 5, riseSpeed: 3.8 };
  const phase17Ground = [
    { x: 0, w: 650 }, { x: 900, w: 1740 }, { x: 2860, w: 1740 },
    { x: 4820, w: 1740 }, { x: 6780, w: 1740 }, { x: 8740, w: 520 }
  ];
  const phase17Platforms = [
    { x: 600, y: 354, w: 78, h: 16, temporary: true, used: false, fade: 0 },
    { x: 740, y: 316, w: 104, h: 17, moving: true, startX: 740, startY: 316, rangeX: 36, rangeY: 18, speed: 1.8, phase: .2 },
    { x: 830, y: 360, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1660, y: 354, w: 78, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1810, y: 300, w: 96, h: 17, moving: true, startX: 1810, startY: 300, rangeX: 42, rangeY: 25, speed: 1.7, phase: 1.4 },
    { x: 1900, y: 360, w: 72, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2640, y: 354, w: 78, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2800, y: 312, w: 100, h: 17, moving: true, startX: 2800, startY: 312, rangeX: 38, rangeY: 20, speed: 1.9, phase: 2.7 },
    { x: 2885, y: 360, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4600, y: 354, w: 78, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4760, y: 300, w: 98, h: 17, moving: true, startX: 4760, startY: 300, rangeX: 42, rangeY: 24, speed: 1.8, phase: 3.4 },
    { x: 4845, y: 360, w: 72, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6560, y: 354, w: 78, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6720, y: 312, w: 100, h: 17, moving: true, startX: 6720, startY: 312, rangeX: 40, rangeY: 20, speed: 2, phase: 4.5 },
    { x: 6805, y: 360, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 8520, y: 354, w: 78, h: 16, temporary: true, used: false, fade: 0 },
    { x: 8680, y: 300, w: 100, h: 17, moving: true, startX: 8680, startY: 300, rangeX: 38, rangeY: 22, speed: 1.8, phase: 5.2 }
  ];
  const phase17Traps = [
    { x: 1120, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 2260, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 3340, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 4420, y: FLOOR_Y - 22, w: 84, h: 22 },
    { x: 5500, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 6580, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 7660, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 8740, y: FLOOR_Y - 22, w: 80, h: 22 }
  ];
  const phase17Coins = [
    { x: 180, y: 390 }, { x: 620, y: 308 }, { x: 1030, y: 390 }, { x: 1600, y: 280 },
    { x: 2140, y: 390 }, { x: 2680, y: 290 }, { x: 3220, y: 390 }, { x: 3760, y: 280 },
    { x: 4300, y: 390 }, { x: 4840, y: 290 }, { x: 5380, y: 390 }, { x: 5920, y: 280 },
    { x: 6460, y: 390 }, { x: 7000, y: 290 }, { x: 7540, y: 390 }, { x: 8080, y: 280 },
    { x: 8640, y: 390 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase17FloatingObstacles = [
    { startX: 670, x: 670, y: 274, startY: 274, w: 50, h: 40, range: 72, rangeY: 42, speed: 2.1, phase: .4, pattern: 'hover', floating: true },
    { startX: 1390, x: 1390, y: 252, startY: 252, w: 52, h: 42, range: 64, rangeY: 48, speed: 2.4, phase: 1.3, pattern: 'zigzag', floating: true },
    { startX: 2380, x: 2380, y: 275, startY: 275, w: 48, h: 40, range: 80, rangeY: 38, speed: 2.2, phase: 2.5, pattern: 'sweep', floating: true },
    { startX: 3340, x: 3340, y: 245, startY: 245, w: 54, h: 44, range: 68, rangeY: 50, speed: 2.5, phase: 3.1, pattern: 'zigzag', floating: true },
    { startX: 4340, x: 4340, y: 270, startY: 270, w: 50, h: 42, range: 76, rangeY: 42, speed: 2.3, phase: 4.3, pattern: 'hover', floating: true },
    { startX: 5320, x: 5320, y: 246, startY: 246, w: 54, h: 44, range: 68, rangeY: 48, speed: 2.6, phase: 5.1, pattern: 'zigzag', floating: true },
    { startX: 6300, x: 6300, y: 273, startY: 273, w: 50, h: 40, range: 80, rangeY: 40, speed: 2.4, phase: 1.8, pattern: 'sweep', floating: true },
    { startX: 7280, x: 7280, y: 248, startY: 248, w: 54, h: 44, range: 70, rangeY: 48, speed: 2.7, phase: 2.9, pattern: 'zigzag', floating: true },
    { startX: 8260, x: 8260, y: 270, startY: 270, w: 50, h: 42, range: 74, rangeY: 42, speed: 2.5, phase: 4.6, pattern: 'hover', floating: true }
  ];
  const phase17WindZones = [
    { x: 420, y: 80, w: 470, h: 370, forceX: 620, forceY: -2200, label: 'TAILWIND', inside: false },
    { x: 1510, y: 80, w: 450, h: 370, forceX: -820, forceY: 900, label: 'HEADWIND', inside: false },
    { x: 2580, y: 80, w: 470, h: 370, forceX: 720, forceY: -2450, label: 'UPDRAFT', inside: false },
    { x: 3660, y: 80, w: 450, h: 370, forceX: -850, forceY: -650, label: 'CROSSWIND', inside: false },
    { x: 4740, y: 80, w: 470, h: 370, forceX: 760, forceY: 1100, label: 'GUST LANE', inside: false },
    { x: 5820, y: 80, w: 450, h: 370, forceX: -850, forceY: -2500, label: 'UPDRAFT', inside: false },
    { x: 6900, y: 80, w: 470, h: 370, forceX: 700, forceY: -2100, label: 'TAILWIND', inside: false },
    { x: 7980, y: 80, w: 450, h: 370, forceX: -820, forceY: 900, label: 'HEADWIND', inside: false }
  ];
  const phase18Ground = [
    { x: 0, w: 700 }, { x: 900, w: 920 }, { x: 2020, w: 920 },
    { x: 3140, w: 920 }, { x: 4260, w: 920 }, { x: 5380, w: 920 },
    { x: 6500, w: 920 }, { x: 7620, w: 920 }, { x: 8740, w: 560 }
  ];
  const phase18Platforms = [
    { x: 650, y: 356, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 770, y: 316, w: 104, h: 17, moving: true, startX: 770, startY: 316, rangeX: 30, rangeY: 22, speed: 1.5, phase: .3, floating: true },
    { x: 850, y: 360, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 1120, y: 338, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 1765, y: 354, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 1885, y: 300, w: 102, h: 17, moving: true, startX: 1885, startY: 300, rangeX: 34, rangeY: 26, speed: 1.7, phase: 1.4, floating: true },
    { x: 1965, y: 358, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 2885, y: 354, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 3005, y: 312, w: 104, h: 17, moving: true, startX: 3005, startY: 312, rangeX: 34, rangeY: 22, speed: 1.6, phase: 2.5, floating: true },
    { x: 3085, y: 358, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 4005, y: 354, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 4125, y: 300, w: 102, h: 17, moving: true, startX: 4125, startY: 300, rangeX: 36, rangeY: 27, speed: 1.8, phase: 3.3, floating: true },
    { x: 4205, y: 358, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 5125, y: 354, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 5245, y: 312, w: 104, h: 17, moving: true, startX: 5245, startY: 312, rangeX: 34, rangeY: 23, speed: 1.7, phase: 4.2, floating: true },
    { x: 5325, y: 358, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 6245, y: 354, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 6365, y: 300, w: 102, h: 17, moving: true, startX: 6365, startY: 300, rangeX: 36, rangeY: 26, speed: 1.9, phase: 5.2, floating: true },
    { x: 6445, y: 358, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 7365, y: 354, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 7485, y: 312, w: 104, h: 17, moving: true, startX: 7485, startY: 312, rangeX: 34, rangeY: 23, speed: 1.7, phase: 5.9, floating: true },
    { x: 7565, y: 358, w: 74, h: 16, temporary: true, used: false, fade: 0 },
    { x: 8485, y: 354, w: 82, h: 16, temporary: true, used: false, fade: 0, floating: true },
    { x: 8605, y: 308, w: 104, h: 17, moving: true, startX: 8605, startY: 308, rangeX: 32, rangeY: 24, speed: 1.6, phase: 2.2, floating: true }
  ];
  const phase18Traps = [
    { x: 1120, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 2250, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 3370, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 4490, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 5610, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 6730, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 7850, y: FLOOR_Y - 22, w: 78, h: 22 }, { x: 8890, y: FLOOR_Y - 22, w: 82, h: 22 }
  ];
  const phase18Coins = [
    { x: 160, y: 390 }, { x: 670, y: 320 }, { x: 1030, y: 390 }, { x: 1570, y: 280 },
    { x: 2130, y: 390 }, { x: 2690, y: 285 }, { x: 3250, y: 390 }, { x: 3810, y: 280 },
    { x: 4370, y: 390 }, { x: 4930, y: 285 }, { x: 5490, y: 390 }, { x: 6050, y: 280 },
    { x: 6610, y: 390 }, { x: 7170, y: 285 }, { x: 7730, y: 390 }, { x: 8290, y: 280 },
    { x: 8890, y: 390 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase18MovingObstacles = [
    { startX: 620, x: 620, y: 308, startY: 308, w: 44, h: 30, range: 60, rangeY: 28, speed: 2.1, phase: .5, pattern: 'hover', underwater: true },
    { startX: 1450, x: 1450, y: 352, startY: 352, w: 46, h: 30, range: 78, rangeY: 22, speed: 2.5, phase: 1.6, pattern: 'sweep', underwater: true },
    { startX: 2520, x: 2520, y: 296, startY: 296, w: 44, h: 30, range: 62, rangeY: 32, speed: 2.2, phase: 2.4, pattern: 'zigzag', underwater: true },
    { startX: 3600, x: 3600, y: 350, startY: 350, w: 48, h: 32, range: 82, rangeY: 24, speed: 2.6, phase: 3.2, pattern: 'sweep', underwater: true },
    { startX: 4680, x: 4680, y: 300, startY: 300, w: 44, h: 30, range: 64, rangeY: 30, speed: 2.3, phase: 4.1, pattern: 'hover', underwater: true },
    { startX: 5760, x: 5760, y: 354, startY: 354, w: 48, h: 32, range: 82, rangeY: 24, speed: 2.7, phase: 5.0, pattern: 'sweep', underwater: true },
    { startX: 6840, x: 6840, y: 298, startY: 298, w: 44, h: 30, range: 66, rangeY: 32, speed: 2.4, phase: 1.8, pattern: 'zigzag', underwater: true },
    { startX: 7920, x: 7920, y: 350, startY: 350, w: 48, h: 32, range: 82, rangeY: 24, speed: 2.8, phase: 2.7, pattern: 'sweep', underwater: true },
    { startX: 8700, x: 8700, y: 300, startY: 300, w: 44, h: 30, range: 56, rangeY: 30, speed: 2.5, phase: 4.7, pattern: 'hover', underwater: true }
  ];
  const phase18WaterZones = [
    { x: 260, w: 970, baseY: 330, amplitude: 58, period: 6.4, phase: .3, y: 330, h: FLOOR_Y - 330 },
    { x: 1320, w: 970, baseY: 295, amplitude: 68, period: 7.6, phase: 1.2, y: 295, h: FLOOR_Y - 295 },
    { x: 2380, w: 970, baseY: 340, amplitude: 55, period: 6.1, phase: 2.1, y: 340, h: FLOOR_Y - 340 },
    { x: 3440, w: 970, baseY: 300, amplitude: 72, period: 8.2, phase: 3, y: 300, h: FLOOR_Y - 300 },
    { x: 4500, w: 970, baseY: 335, amplitude: 58, period: 6.8, phase: 4.2, y: 335, h: FLOOR_Y - 335 },
    { x: 5560, w: 970, baseY: 295, amplitude: 68, period: 7.4, phase: 5, y: 295, h: FLOOR_Y - 295 },
    { x: 6620, w: 970, baseY: 338, amplitude: 60, period: 6.6, phase: 1.6, y: 338, h: FLOOR_Y - 338 },
    { x: 7680, w: 970, baseY: 300, amplitude: 70, period: 8, phase: 2.6, y: 300, h: FLOOR_Y - 300 },
    { x: 8500, w: 800, baseY: 335, amplitude: 54, period: 6.7, phase: 4.4, y: 335, h: FLOOR_Y - 335 }
  ];
  const phase19Ground = [
    { x: 0, w: 620 }, { x: 820, w: 960 }, { x: 1980, w: 960 },
    { x: 3140, w: 960 }, { x: 4300, w: 960 }, { x: 5460, w: 960 },
    { x: 6620, w: 960 }, { x: 7780, w: 960 }, { x: 8940, w: 360 }
  ];
  const phase19Platforms = [
    { x: 640, y: 366, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 730, y: 318, w: 76, h: 15, invisible: true },
    { x: 760, y: 284, w: 90, h: 16, moving: true, startX: 760, startY: 284, rangeX: 34, rangeY: 18, speed: 1.8, phase: .4 },
    { x: 1080, y: 344, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1320, y: 292, w: 88, h: 16, moving: true, startX: 1320, startY: 292, rangeX: 52, rangeY: 24, speed: 1.6, phase: 1.2 },
    { x: 1725, y: 356, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1800, y: 332, w: 78, h: 15, invisible: true },
    { x: 1840, y: 300, w: 92, h: 16, moving: true, startX: 1840, startY: 300, rangeX: 32, rangeY: 20, speed: 1.9, phase: 2.1 },
    { x: 2240, y: 350, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2480, y: 286, w: 92, h: 16, moving: true, startX: 2480, startY: 286, rangeX: 48, rangeY: 24, speed: 1.7, phase: 3.2 },
    { x: 2885, y: 356, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 2960, y: 326, w: 78, h: 15, invisible: true },
    { x: 3000, y: 292, w: 90, h: 16, moving: true, startX: 3000, startY: 292, rangeX: 36, rangeY: 22, speed: 1.8, phase: 4.3 },
    { x: 3400, y: 346, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3640, y: 286, w: 92, h: 16, moving: true, startX: 3640, startY: 286, rangeX: 52, rangeY: 26, speed: 1.6, phase: 5.1 },
    { x: 4045, y: 356, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4120, y: 330, w: 78, h: 15, invisible: true },
    { x: 4160, y: 296, w: 92, h: 16, moving: true, startX: 4160, startY: 296, rangeX: 34, rangeY: 20, speed: 1.9, phase: .8 },
    { x: 4560, y: 350, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4800, y: 284, w: 92, h: 16, moving: true, startX: 4800, startY: 284, rangeX: 50, rangeY: 24, speed: 1.7, phase: 2.8 },
    { x: 5205, y: 356, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5280, y: 324, w: 78, h: 15, invisible: true },
    { x: 5320, y: 290, w: 92, h: 16, moving: true, startX: 5320, startY: 290, rangeX: 36, rangeY: 22, speed: 1.8, phase: 3.9 },
    { x: 5720, y: 346, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5960, y: 282, w: 92, h: 16, moving: true, startX: 5960, startY: 282, rangeX: 52, rangeY: 26, speed: 1.6, phase: 4.8 },
    { x: 6365, y: 356, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6440, y: 330, w: 78, h: 15, invisible: true },
    { x: 6480, y: 296, w: 92, h: 16, moving: true, startX: 6480, startY: 296, rangeX: 34, rangeY: 20, speed: 1.9, phase: 1.6 },
    { x: 6880, y: 350, w: 84, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7120, y: 284, w: 92, h: 16, moving: true, startX: 7120, startY: 284, rangeX: 50, rangeY: 24, speed: 1.7, phase: 3.5 },
    { x: 7525, y: 356, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7600, y: 324, w: 78, h: 15, invisible: true },
    { x: 7640, y: 290, w: 92, h: 16, moving: true, startX: 7640, startY: 290, rangeX: 36, rangeY: 22, speed: 1.8, phase: 5.2 },
    { x: 8040, y: 346, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8280, y: 282, w: 92, h: 16, moving: true, startX: 8280, startY: 282, rangeX: 50, rangeY: 26, speed: 1.6, phase: .9 },
    { x: 8685, y: 356, w: 78, h: 15, temporary: true, used: false, fade: 0 },
    { x: 8760, y: 326, w: 78, h: 15, invisible: true },
    { x: 8800, y: 292, w: 92, h: 16, moving: true, startX: 8800, startY: 292, rangeX: 34, rangeY: 20, speed: 1.9, phase: 2.6 }
  ];
  const phase19Traps = [
    { x: 1060, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 2220, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 3380, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 4540, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 5700, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 6860, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 8020, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 9180, y: FLOOR_Y - 22, w: 82, h: 22 }
  ];
  const phase19Coins = [
    { x: 190, y: 390 }, { x: 680, y: 324 }, { x: 1010, y: 388 }, { x: 1510, y: 250 },
    { x: 2140, y: 390 }, { x: 2670, y: 245 }, { x: 3300, y: 390 }, { x: 3830, y: 245 },
    { x: 4460, y: 390 }, { x: 4990, y: 245 }, { x: 5620, y: 390 }, { x: 6150, y: 245 },
    { x: 6780, y: 390 }, { x: 7310, y: 245 }, { x: 7940, y: 390 }, { x: 8470, y: 245 },
    { x: 9060, y: 390 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase19MovingObstacles = [
    { startX: 1300, x: 1300, y: 292, startY: 292, w: 48, h: 34, range: 48, rangeY: 20, speed: 2.1, phase: .5, pattern: 'hover', shadow: true },
    { startX: 1450, x: 1450, y: 352, startY: 352, w: 52, h: 34, range: 70, rangeY: 18, speed: 2.4, phase: 1.6, pattern: 'sweep', shadow: true },
    { startX: 2540, x: 2540, y: 276, startY: 276, w: 48, h: 36, range: 54, rangeY: 28, speed: 2.2, phase: 2.4, pattern: 'zigzag', shadow: true },
    { startX: 3700, x: 3700, y: 346, startY: 346, w: 52, h: 34, range: 74, rangeY: 20, speed: 2.6, phase: 3.2, pattern: 'sweep', shadow: true },
    { startX: 4860, x: 4860, y: 282, startY: 282, w: 48, h: 36, range: 56, rangeY: 28, speed: 2.3, phase: 4.1, pattern: 'hover', shadow: true },
    { startX: 6020, x: 6020, y: 350, startY: 350, w: 52, h: 34, range: 72, rangeY: 20, speed: 2.7, phase: 5, pattern: 'sweep', shadow: true },
    { startX: 7180, x: 7180, y: 278, startY: 278, w: 48, h: 36, range: 56, rangeY: 28, speed: 2.4, phase: 1.8, pattern: 'zigzag', shadow: true },
    { startX: 8340, x: 8340, y: 348, startY: 348, w: 52, h: 34, range: 72, rangeY: 20, speed: 2.8, phase: 2.7, pattern: 'sweep', shadow: true },
    { startX: 8920, x: 8920, y: 282, startY: 282, w: 48, h: 36, range: 46, rangeY: 28, speed: 2.5, phase: 4.7, pattern: 'hover', shadow: true }
  ];
  const phase20Ground = [
    { x: 0, w: 680 }, { x: 860, w: 1040 }, { x: 2080, w: 1040 },
    { x: 3300, w: 1040 }, { x: 4520, w: 1040 }, { x: 5740, w: 1040 },
    { x: 6960, w: 1040 }, { x: 8180, w: 1040 }, { x: 9400, w: 600 }
  ];
  const phase20Platforms = [
    { x: 665, y: 350, w: 88, h: 16, magnetPolarity: 'attract', magnetRange: 220, magnetStrength: 1850 },
    { x: 770, y: 292, w: 96, h: 17, moving: true, startX: 770, startY: 292, rangeX: 34, rangeY: 20, speed: 1.7, phase: .4, magnetPolarity: 'repel', magnetRange: 185, magnetStrength: 2350 },
    { x: 840, y: 358, w: 82, h: 15, temporary: true, used: false, fade: 0, magnetPolarity: 'attract', magnetRange: 175, magnetStrength: 1650 },
    { x: 1080, y: 340, w: 98, h: 16, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1800 },
    { x: 1410, y: 282, w: 92, h: 17, moving: true, startX: 1410, startY: 282, rangeX: 46, rangeY: 25, speed: 1.6, phase: 1.3, magnetPolarity: 'repel', magnetRange: 180, magnetStrength: 2300 },
    { x: 1640, y: 352, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 1885, y: 350, w: 88, h: 16, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { x: 1990, y: 296, w: 96, h: 17, moving: true, startX: 1990, startY: 296, rangeX: 32, rangeY: 20, speed: 1.8, phase: 2.2, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1850 },
    { x: 2060, y: 358, w: 82, h: 15, temporary: true, used: false, fade: 0, magnetPolarity: 'repel', magnetRange: 175, magnetStrength: 2200 },
    { x: 2300, y: 338, w: 98, h: 16, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1750 },
    { x: 2630, y: 280, w: 92, h: 17, moving: true, startX: 2630, startY: 280, rangeX: 48, rangeY: 26, speed: 1.7, phase: 3.1, magnetPolarity: 'repel', magnetRange: 180, magnetStrength: 2350 },
    { x: 2860, y: 350, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 3105, y: 352, w: 88, h: 16, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1850 },
    { x: 3210, y: 298, w: 96, h: 17, moving: true, startX: 3210, startY: 298, rangeX: 34, rangeY: 22, speed: 1.9, phase: 4.1, magnetPolarity: 'repel', magnetRange: 180, magnetStrength: 2350 },
    { x: 3280, y: 360, w: 82, h: 15, temporary: true, used: false, fade: 0, magnetPolarity: 'attract', magnetRange: 175, magnetStrength: 1650 },
    { x: 3520, y: 340, w: 98, h: 16, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { x: 3850, y: 278, w: 92, h: 17, moving: true, startX: 3850, startY: 278, rangeX: 48, rangeY: 26, speed: 1.7, phase: 5, magnetPolarity: 'attract', magnetRange: 205, magnetStrength: 1800 },
    { x: 4080, y: 350, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 4325, y: 348, w: 88, h: 16, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1850 },
    { x: 4430, y: 294, w: 96, h: 17, moving: true, startX: 4430, startY: 294, rangeX: 34, rangeY: 20, speed: 1.8, phase: .9, magnetPolarity: 'repel', magnetRange: 180, magnetStrength: 2350 },
    { x: 4500, y: 358, w: 82, h: 15, temporary: true, used: false, fade: 0, magnetPolarity: 'attract', magnetRange: 175, magnetStrength: 1650 },
    { x: 4740, y: 338, w: 98, h: 16, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { x: 5070, y: 276, w: 92, h: 17, moving: true, startX: 5070, startY: 276, rangeX: 48, rangeY: 26, speed: 1.7, phase: 2.9, magnetPolarity: 'attract', magnetRange: 205, magnetStrength: 1800 },
    { x: 5300, y: 348, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 5545, y: 350, w: 88, h: 16, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1850 },
    { x: 5650, y: 296, w: 96, h: 17, moving: true, startX: 5650, startY: 296, rangeX: 34, rangeY: 22, speed: 1.9, phase: 3.9, magnetPolarity: 'repel', magnetRange: 180, magnetStrength: 2350 },
    { x: 5720, y: 360, w: 82, h: 15, temporary: true, used: false, fade: 0, magnetPolarity: 'attract', magnetRange: 175, magnetStrength: 1650 },
    { x: 5960, y: 340, w: 98, h: 16, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { x: 6290, y: 278, w: 92, h: 17, moving: true, startX: 6290, startY: 278, rangeX: 48, rangeY: 26, speed: 1.7, phase: 4.7, magnetPolarity: 'attract', magnetRange: 205, magnetStrength: 1800 },
    { x: 6520, y: 350, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 6765, y: 352, w: 88, h: 16, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1850 },
    { x: 6870, y: 298, w: 96, h: 17, moving: true, startX: 6870, startY: 298, rangeX: 34, rangeY: 20, speed: 1.8, phase: 1.6, magnetPolarity: 'repel', magnetRange: 180, magnetStrength: 2350 },
    { x: 6940, y: 360, w: 82, h: 15, temporary: true, used: false, fade: 0, magnetPolarity: 'attract', magnetRange: 175, magnetStrength: 1650 },
    { x: 7180, y: 340, w: 98, h: 16, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { x: 7510, y: 278, w: 92, h: 17, moving: true, startX: 7510, startY: 278, rangeX: 48, rangeY: 26, speed: 1.7, phase: 3.5, magnetPolarity: 'attract', magnetRange: 205, magnetStrength: 1800 },
    { x: 7740, y: 350, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 7985, y: 348, w: 88, h: 16, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1850 },
    { x: 8090, y: 294, w: 96, h: 17, moving: true, startX: 8090, startY: 294, rangeX: 34, rangeY: 22, speed: 1.9, phase: .8, magnetPolarity: 'repel', magnetRange: 180, magnetStrength: 2350 },
    { x: 8160, y: 358, w: 82, h: 15, temporary: true, used: false, fade: 0, magnetPolarity: 'attract', magnetRange: 175, magnetStrength: 1650 },
    { x: 8400, y: 338, w: 98, h: 16, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { x: 8730, y: 276, w: 92, h: 17, moving: true, startX: 8730, startY: 276, rangeX: 48, rangeY: 26, speed: 1.7, phase: 2.5, magnetPolarity: 'attract', magnetRange: 205, magnetStrength: 1800 },
    { x: 8960, y: 348, w: 86, h: 15, temporary: true, used: false, fade: 0 },
    { x: 9185, y: 350, w: 88, h: 16, magnetPolarity: 'attract', magnetRange: 210, magnetStrength: 1850 },
    { x: 9290, y: 296, w: 96, h: 17, moving: true, startX: 9290, startY: 296, rangeX: 34, rangeY: 20, speed: 1.8, phase: 4.2, magnetPolarity: 'repel', magnetRange: 180, magnetStrength: 2350 },
    { x: 9360, y: 358, w: 82, h: 15, temporary: true, used: false, fade: 0, magnetPolarity: 'attract', magnetRange: 175, magnetStrength: 1650 }
  ];
  const phase20Traps = [
    { x: 1280, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 2500, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 3720, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 4940, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 6160, y: FLOOR_Y - 22, w: 76, h: 22 }, { x: 7380, y: FLOOR_Y - 22, w: 82, h: 22 },
    { x: 8600, y: FLOOR_Y - 22, w: 76, h: 22 }
  ];
  const phase20Coins = [
    { x: 190, y: 390 }, { x: 720, y: 310 }, { x: 1040, y: 390 }, { x: 1530, y: 245 },
    { x: 2260, y: 390 }, { x: 2750, y: 245 }, { x: 3480, y: 390 }, { x: 3970, y: 245 },
    { x: 4700, y: 390 }, { x: 5190, y: 245 }, { x: 5920, y: 390 }, { x: 6410, y: 245 },
    { x: 7140, y: 390 }, { x: 7630, y: 245 }, { x: 8360, y: 390 }, { x: 8850, y: 245 },
    { x: 9550, y: 390 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));
  const phase20MagneticObstacles = [
    { startX: 1180, x: 1180, y: 294, startY: 294, w: 46, h: 40, range: 58, rangeY: 25, speed: 2.1, phase: .4, pattern: 'hover', magnetic: true, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { startX: 2380, x: 2380, y: 330, startY: 330, w: 50, h: 42, range: 72, rangeY: 28, speed: 2.4, phase: 1.5, pattern: 'sweep', magnetic: true, magnetPolarity: 'attract', magnetRange: 180, magnetStrength: 1700 },
    { startX: 3600, x: 3600, y: 270, startY: 270, w: 46, h: 40, range: 56, rangeY: 30, speed: 2.2, phase: 2.6, pattern: 'zigzag', magnetic: true, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { startX: 4820, x: 4820, y: 326, startY: 326, w: 50, h: 42, range: 70, rangeY: 26, speed: 2.5, phase: 3.4, pattern: 'sweep', magnetic: true, magnetPolarity: 'attract', magnetRange: 180, magnetStrength: 1700 },
    { startX: 6040, x: 6040, y: 276, startY: 276, w: 46, h: 40, range: 58, rangeY: 28, speed: 2.3, phase: 4.2, pattern: 'hover', magnetic: true, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { startX: 7260, x: 7260, y: 328, startY: 328, w: 50, h: 42, range: 72, rangeY: 26, speed: 2.6, phase: 5.1, pattern: 'sweep', magnetic: true, magnetPolarity: 'attract', magnetRange: 180, magnetStrength: 1700 },
    { startX: 8480, x: 8480, y: 274, startY: 274, w: 46, h: 40, range: 58, rangeY: 28, speed: 2.4, phase: 1.9, pattern: 'zigzag', magnetic: true, magnetPolarity: 'repel', magnetRange: 190, magnetStrength: 2200 },
    { startX: 9280, x: 9280, y: 326, startY: 326, w: 50, h: 42, range: 54, rangeY: 26, speed: 2.7, phase: 2.8, pattern: 'sweep', magnetic: true, magnetPolarity: 'attract', magnetRange: 180, magnetStrength: 1700 }
  ];
  const phase21Ground = [
    { x: 0, w: 850 }, { x: 1030, w: 920 }, { x: 2130, w: 920 },
    { x: 3230, w: 920 }, { x: 4330, w: 920 }, { x: 5430, w: 920 },
    { x: 6530, w: 920 }, { x: 7630, w: 920 }, { x: 8730, w: 1270 }
  ];
  const phase21Platforms = [];
  for (let index = 0; index < 8; index++) {
    const gapStart = 850 + index * 1100;
    const phase = index * .83;
    phase21Platforms.push(
      { x: gapStart + 8, y: 348, w: 94, h: 16, moving: true, floating: true, startX: gapStart + 8, startY: 348, rangeX: 22, rangeY: 12, speed: 1.15, phase },
      { x: gapStart + 100, y: 290, w: 92, h: 16, moving: true, floating: true, startX: gapStart + 100, startY: 290, rangeX: 30, rangeY: 18, speed: 1.3, phase: phase + .6 },
      { x: gapStart + 164, y: 354, w: 88, h: 15, temporary: true, used: false, fade: 0, moving: true, floating: true, startX: gapStart + 164, startY: 354, rangeX: 12, rangeY: 8, speed: 1.1, phase: phase + 1.2 }
    );
  }

  function applyBlackHoleEffects(dt) {
    const playerCenterX = player.x + PLAYER_W / 2;
    const playerCenterY = player.y + PLAYER_H / 2;
    let nearestHole = null;
    let nearestDistance = Infinity;
    for (const hole of activeBlackHoles) {
      const dx = hole.x - playerCenterX;
      const dy = hole.y - playerCenterY;
      const distance = Math.hypot(dx, dy);
      if (distance < hole.radius && distance < nearestDistance) {
        nearestHole = hole;
        nearestDistance = distance;
      }
      if (distance < hole.eventRadius && player.invulnerable <= 0) {
        respawn();
        gameMessage.innerHTML = '<span class="message-dot"></span> The black hole pulled you in — escape the event horizon!';
        return;
      }
    }
    if (!nearestHole) return;
    const dx = nearestHole.x - playerCenterX;
    const dy = nearestHole.y - playerCenterY;
    const distance = Math.max(1, nearestDistance);
    const influence = Math.pow(1 - distance / nearestHole.radius, 2);
    const pull = nearestHole.pullStrength * influence;
    player.vx += dx / distance * pull * dt;
    player.vy += dy / distance * pull * dt;
    if (nearestHole !== player.blackHole) {
      player.blackHole = nearestHole;
      gameMessage.innerHTML = '<span class="message-dot"></span> Black-hole gravity detected — fight the pull!';
    }
  }
  for (let index = 1; index < 8; index++) {
    const sectionStart = 1030 + (index - 1) * 1100;
    phase21Platforms.push({
      x: sectionStart + 350, y: 278 + index % 3 * 18, w: 106, h: 16,
      moving: true, floating: true, startX: sectionStart + 350, startY: 278 + index % 3 * 18,
      rangeX: 34, rangeY: 20, speed: 1.05 + index % 2 * .12, phase: index * 1.37
    });
  }

  function drawBlackHole(hole) {
    const x = hole.x - cameraX;
    if (x + hole.radius < -20 || x - hole.radius > VIEW_W + 20) return;
    ctx.save();
    ctx.translate(x, hole.y);
    ctx.rotate(now * .16);
    const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, hole.radius);
    glow.addColorStop(0, 'rgba(0,0,0,1)');
    glow.addColorStop(.18, 'rgba(0,0,0,.98)');
    glow.addColorStop(.28, 'rgba(164,104,255,.78)');
    glow.addColorStop(.48, 'rgba(97,66,190,.28)');
    glow.addColorStop(1, 'rgba(57,37,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, hole.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.rotate(-now * .34);
    ctx.strokeStyle = 'rgba(211,174,255,.72)';
    ctx.lineWidth = 3;
    ctx.setLineDash([18, 10]);
    ctx.beginPath();
    ctx.ellipse(0, 0, hole.radius * .64, hole.radius * .22, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(0, 0, hole.radius * .16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const phase21Traps = [
    { x: 1240, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 3140, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 5040, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 6940, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 8840, y: FLOOR_Y - 22, w: 72, h: 22 }
  ];
  const phase21Coins = Array.from({ length: 17 }, (_, index) => ({
    x: 190 + index * 570,
    y: index % 2 ? 252 : 390,
    collected: false,
    phase: index * .72
  }));
  const phase21Asteroids = Array.from({ length: 5 }, (_, index) => {
    const x = 560 + index * 1900;
    const y = index % 2 ? 300 : 264;
    return {
      startX: x, x, y, startY: y, w: 48, h: 42, range: 60, rangeY: 24,
      speed: 1.65 + index % 3 * .22, phase: index * .91,
      pattern: index % 2 ? 'zigzag' : 'hover', asteroid: true, rotationSpeed: index % 2 ? -.65 : .48
    };
  });
  const phase21SpaceObstacles = Array.from({ length: 5 }, (_, index) => {
    const x = 1610 + index * 1900;
    return {
      startX: x, x, y: 326, startY: 326, w: 44, h: 44, range: 70, rangeY: 30,
      speed: 2.05 + index % 2 * .25, phase: index * 1.14,
      pattern: 'sweep', spaceMine: true, rotationSpeed: index % 2 ? .72 : -.58
    };
  });
  const phase21MovingObstacles = [...phase21Asteroids, ...phase21SpaceObstacles];
  const phase22Ground = [
    { x: 0, w: 760 }, { x: 930, w: 770 }, { x: 1880, w: 770 },
    { x: 2830, w: 770 }, { x: 3780, w: 770 }, { x: 4730, w: 770 },
    { x: 5680, w: 770 }, { x: 6630, w: 770 }, { x: 7580, w: 770 },
    { x: 8530, w: 1470 }
  ];
  const phase22Platforms = [];
  for (let index = 0; index < 9; index++) {
    const gapStart = 760 + index * 950;
    const phase = index * .72;
    phase22Platforms.push(
      { x: gapStart + 8, y: 352, w: 92, h: 18, rocketBoost: true, boostStrength: 960 },
      { x: gapStart + 98, y: 286, w: 88, h: 16, moving: true, startX: gapStart + 98, startY: 286, rangeX: 28, rangeY: 16, speed: 1.35, phase },
      { x: gapStart + 162, y: 358, w: 82, h: 15, temporary: true, used: false, fade: 0, moving: true, startX: gapStart + 162, startY: 358, rangeX: 18, rangeY: 10, speed: 1.2, phase: phase + .55 }
    );
  }
  for (let index = 0; index < 8; index++) {
    const sectionStart = 930 + index * 950;
    phase22Platforms.push({
      x: sectionStart + 290, y: 268 + index % 3 * 22, w: 104, h: 16,
      moving: true, startX: sectionStart + 290, startY: 268 + index % 3 * 22,
      rangeX: 38, rangeY: 22, speed: 1.18 + index % 2 * .15, phase: index * 1.08
    });
  }
  const phase22Traps = [
    { x: 1280, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 2230, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 3180, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 4130, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 5080, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 6030, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 6980, y: FLOOR_Y - 22, w: 72, h: 22 }, { x: 7930, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 8880, y: FLOOR_Y - 22, w: 72, h: 22 }
  ];
  const phase22Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 535,
    y: index % 2 ? 252 : 390,
    collected: false,
    phase: index * .63
  }));
  const phase22MovingObstacles = Array.from({ length: 9 }, (_, index) => {
    const x = 620 + index * 1100;
    return {
      startX: x, x, y: index % 2 ? 292 : 248, startY: index % 2 ? 292 : 248,
      w: 52, h: 46, range: 68, rangeY: 30,
      speed: 1.7 + index % 3 * .18, phase: index * .77,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      asteroid: true, rotationSpeed: index % 2 ? -.72 : .58
    };
  });
  const phase23Ground = [
    { x: 0, w: 790 }, { x: 940, w: 820 }, { x: 1930, w: 850 },
    { x: 2950, w: 850 }, { x: 3970, w: 850 }, { x: 4990, w: 850 },
    { x: 6010, w: 850 }, { x: 7030, w: 850 }, { x: 8050, w: 850 },
    { x: 9070, w: 930 }
  ];
  const phase23Ceilings = [
    { x: 700, y: 72, w: 1120, h: 20 },
    { x: 2910, y: 72, w: 1120, h: 20 },
    { x: 5120, y: 72, w: 1120, h: 20 },
    { x: 7330, y: 72, w: 1120, h: 20 },
    { x: 8910, y: 72, w: 1090, h: 20 }
  ];
  const phase23GravityZones = [
    { x: 720, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 1770, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' },
    { x: 2930, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 3830, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' },
    { x: 5140, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 5870, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' },
    { x: 7350, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 7970, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' },
    { x: 8930, y: 30, w: 74, h: 440, direction: -1, label: 'INVERT' },
    { x: 9700, y: 30, w: 74, h: 440, direction: 1, label: 'NORMAL' }
  ];
  const phase23Platforms = [];
  const phase23GapStarts = [790, 1760, 2780, 3800, 4820, 5840, 6860, 7880, 8900];
  phase23GapStarts.forEach((gapStart, index) => {
    const phase = index * .82;
    phase23Platforms.push(
      {
        x: gapStart + 10, y: 350, w: 94, h: 18,
        gravitySwitch: -1, switchLabel: 'GRAVITY',
        temporary: index % 2 === 0, used: false, fade: 0
      },
      {
        x: gapStart + 104, y: 286, w: 88, h: 16,
        moving: true, startX: gapStart + 104, startY: 286,
        rangeX: 28, rangeY: 18, speed: 1.42, phase
      },
      {
        x: gapStart + 172, y: 350, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 172, startY: 350,
        rangeX: 18, rangeY: 10, speed: 1.25, phase: phase + .55
      }
    );
  });
  const phase23Traps = [
    { x: 1110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 2140, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 3160, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 4180, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5200, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 6220, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 7240, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 8260, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 9280, y: FLOOR_Y - 22, w: 78, h: 22 }
  ];
  const phase23Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 185 + index * 530,
    y: index % 2 ? 250 : 390,
    collected: false,
    phase: index * .71
  }));
  const phase23MovingObstacles = Array.from({ length: 10 }, (_, index) => {
    const x = 530 + index * 960;
    return {
      startX: x, x, y: index % 2 ? 286 : 240, startY: index % 2 ? 286 : 240,
      w: index % 2 ? 50 : 56, h: index % 2 ? 44 : 50,
      range: 70, rangeY: 34, speed: 1.55 + index % 3 * .19,
      phase: index * .83, pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      asteroid: index % 2 === 0, spaceMine: index % 2 === 1,
      rotationSpeed: index % 2 ? -.72 : .58
    };
  });
  const phase24Ground = [
    { x: 0, w: 820 }, { x: 980, w: 820 }, { x: 1960, w: 820 },
    { x: 2940, w: 820 }, { x: 3920, w: 820 }, { x: 4900, w: 820 },
    { x: 5880, w: 820 }, { x: 6860, w: 820 }, { x: 7840, w: 820 },
    { x: 8820, w: 1180 }
  ];
  const phase24Platforms = [];
  const phase24GapStarts = [820, 1800, 2780, 3760, 4740, 5720, 6700, 7680, 8660];
  phase24GapStarts.forEach((gapStart, index) => {
    const phase = index * .74;
    phase24Platforms.push(
      {
        x: gapStart + 12, y: 345, w: 96, h: 18,
        temporary: true, used: false, fade: 0
      },
      {
        x: gapStart + 108, y: 278, w: 90, h: 16,
        moving: true, startX: gapStart + 108, startY: 278,
        rangeX: 32, rangeY: 20, speed: 1.35, phase
      },
      {
        x: gapStart + 176, y: 344, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 176, startY: 344,
        rangeX: 22, rangeY: 12, speed: 1.22, phase: phase + .45
      }
    );
  });
  const phase24Traps = [
    { x: 1120, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 2100, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 3080, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 4060, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 5040, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 6020, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 7000, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 7980, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 8960, y: FLOOR_Y - 22, w: 76, h: 22 }
  ];
  const phase24Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 195 + index * 540,
    y: index % 2 ? 250 : 390,
    collected: false,
    phase: index * .68
  }));
  const phase24MovingObstacles = Array.from({ length: 10 }, (_, index) => {
    const x = 620 + index * 970;
    return {
      startX: x, x, y: index % 2 ? 274 : 232, startY: index % 2 ? 274 : 232,
      w: index % 2 ? 50 : 58, h: index % 2 ? 44 : 50,
      range: 74, rangeY: 36, speed: 1.5 + index % 3 * .2,
      phase: index * .79, pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      asteroid: index % 2 === 0, spaceMine: index % 2 === 1,
      rotationSpeed: index % 2 ? -.68 : .54
    };
  });
  const phase24BlackHoles = [
    { x: 1500, y: 300, radius: 170, pullStrength: 1650, eventRadius: 28 },
    { x: 3390, y: 270, radius: 185, pullStrength: 1780, eventRadius: 30 },
    { x: 5320, y: 305, radius: 175, pullStrength: 1720, eventRadius: 29 },
    { x: 7280, y: 258, radius: 190, pullStrength: 1850, eventRadius: 31 },
    { x: 9180, y: 292, radius: 180, pullStrength: 1750, eventRadius: 30 }
  ];
  const phase25Ground = [
    { x: 0, w: 810 }, { x: 980, w: 820 }, { x: 1970, w: 830 },
    { x: 2970, w: 830 }, { x: 3970, w: 830 }, { x: 4970, w: 830 },
    { x: 5970, w: 830 }, { x: 6970, w: 830 }, { x: 7970, w: 830 },
    { x: 8970, w: 1030 }
  ];
  const phase25Platforms = [];
  const phase25GapStarts = [810, 1800, 2800, 3800, 4800, 5800, 6800, 7800, 8800];
  phase25GapStarts.forEach((gapStart, index) => {
    const phase = index * .78;
    phase25Platforms.push(
      {
        x: gapStart + 10, y: 352, w: 92, h: 18,
        rotating: true, angle: 0, rotationSpeed: 1.15 + index % 3 * .18,
        temporary: index % 2 === 0, used: false, fade: 0
      },
      {
        x: gapStart + 102, y: 300, w: 94, h: 17,
        moving: true, elevator: true, startX: gapStart + 102, startY: 300,
        rangeX: 0, rangeY: 78, speed: 1.28 + index % 2 * .14, phase
      },
      {
        x: gapStart + 178, y: 352, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 178, startY: 352,
        rangeX: 20, rangeY: 12, speed: 1.32, phase: phase + .52
      }
    );
  });
  const phase25Traps = [
    { x: 1110, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 2110, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 3110, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 4110, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 5110, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 6110, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 7110, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 8110, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 9110, y: FLOOR_Y - 22, w: 76, h: 22 }
  ];
  const phase25Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 535,
    y: index % 2 ? 245 : 390,
    collected: false,
    phase: index * .66
  }));
  const phase25Lasers = Array.from({ length: 9 }, (_, index) => {
    const x = 760 + index * 1000;
    return {
      startX: x, startY: index % 2 ? 250 : 330,
      x, y: index % 2 ? 250 : 330,
      w: index % 2 ? 10 : 180, h: index % 2 ? 128 : 9,
      axis: index % 2 ? 'vertical' : 'horizontal',
      moving: true, rangeX: index % 2 ? 26 : 0, rangeY: index % 2 ? 0 : 28,
      period: 2.1 + index % 3 * .22, phase: index * .83
    };
  });
  const phase25Drones = Array.from({ length: 10 }, (_, index) => {
    const x = 620 + index * 970;
    return {
      startX: x, x, y: index % 2 ? 272 : 226, startY: index % 2 ? 272 : 226,
      w: 48, h: 34, range: 72, rangeY: 38,
      speed: 3.5 + index % 3 * .32, phase: index * .87,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      enemy: true, color: index % 2 ? '#54e8ff' : '#b17cff'
    };
  });
  const phase26Ground = [
    { x: 0, w: 800 }, { x: 970, w: 820 }, { x: 1960, w: 820 },
    { x: 2950, w: 820 }, { x: 3940, w: 820 }, { x: 4930, w: 820 },
    { x: 5920, w: 820 }, { x: 6910, w: 820 }, { x: 7900, w: 820 },
    { x: 8890, w: 1110 }
  ];
  const phase26Platforms = [];
  const phase26GapStarts = [800, 1790, 2780, 3770, 4760, 5750, 6740, 7730, 8720];
  phase26GapStarts.forEach((gapStart, index) => {
    const phase = index * .83;
    phase26Platforms.push(
      {
        x: gapStart + 10, y: 350, w: 96, h: 18,
        temporary: true, used: false, fade: 0
      },
      {
        x: gapStart + 106, y: 282, w: 92, h: 16,
        moving: true, startX: gapStart + 106, startY: 282,
        rangeX: 30, rangeY: 22, speed: 1.38, phase
      },
      {
        x: gapStart + 178, y: 350, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 178, startY: 350,
        rangeX: 18, rangeY: 10, speed: 1.24, phase: phase + .5
      }
    );
  });
  const phase26Traps = [
    { x: 1110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 2100, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 3090, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 4080, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5070, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 6060, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 7050, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 8040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 9030, y: FLOOR_Y - 22, w: 78, h: 22 }
  ];
  const phase26Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 185 + index * 535,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .71
  }));
  const phase26Lasers = Array.from({ length: 9 }, (_, index) => {
    const x = 750 + index * 1000;
    return {
      startX: x, startY: index % 2 ? 252 : 328,
      x, y: index % 2 ? 252 : 328,
      w: index % 2 ? 10 : 170, h: index % 2 ? 126 : 9,
      axis: index % 2 ? 'vertical' : 'horizontal',
      moving: true, rangeX: index % 2 ? 30 : 0, rangeY: index % 2 ? 0 : 26,
      period: 1.9 + index % 3 * .22, phase: index * .79
    };
  });
  const phase26Meteors = Array.from({ length: 12 }, (_, index) => ({
    startX: 420 + index * 770,
    x: 420 + index * 770,
    startY: -90 - index % 4 * 90,
    y: -90 - index % 4 * 90,
    w: 52 + index % 3 * 8,
    h: 48 + index % 3 * 8,
    range: 70 + index % 3 * 18,
    speed: 140 + index % 4 * 26,
    phase: index * .91,
    fallingMeteor: true,
    asteroid: true,
    rotationSpeed: index % 2 ? -.84 : .68
  }));
  const phase27Ground = [
    { x: 0, w: 790 }, { x: 960, w: 820 }, { x: 1950, w: 830 },
    { x: 2950, w: 830 }, { x: 3950, w: 830 }, { x: 4950, w: 830 },
    { x: 5950, w: 830 }, { x: 6950, w: 830 }, { x: 7950, w: 830 },
    { x: 8950, w: 1050 }
  ];
  const phase27Platforms = [];
  const phase27GapStarts = [790, 1780, 2780, 3780, 4780, 5780, 6780, 7780, 8780];
  phase27GapStarts.forEach((gapStart, index) => {
    const phase = index * .76;
    phase27Platforms.push(
      {
        x: gapStart + 12, y: 348, w: 96, h: 18,
        temporary: true, used: false, fade: 0
      },
      {
        x: gapStart + 108, y: 286, w: 90, h: 16,
        moving: true, startX: gapStart + 108, startY: 286,
        rangeX: 34, rangeY: 24, speed: 1.42, phase
      },
      {
        x: gapStart + 176, y: 350, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 176, startY: 350,
        rangeX: 20, rangeY: 12, speed: 1.26, phase: phase + .48
      }
    );
  });
  const phase27Traps = [
    { x: 1090, y: FLOOR_Y - 22, w: 80, h: 22 },
    { x: 2090, y: FLOOR_Y - 22, w: 80, h: 22 },
    { x: 3090, y: FLOOR_Y - 22, w: 80, h: 22 },
    { x: 4090, y: FLOOR_Y - 22, w: 80, h: 22 },
    { x: 5090, y: FLOOR_Y - 22, w: 80, h: 22 },
    { x: 6090, y: FLOOR_Y - 22, w: 80, h: 22 },
    { x: 7090, y: FLOOR_Y - 22, w: 80, h: 22 },
    { x: 8090, y: FLOOR_Y - 22, w: 80, h: 22 },
    { x: 9090, y: FLOOR_Y - 22, w: 80, h: 22 }
  ];
  const phase27Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 540,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .67
  }));
  const phase27Creatures = Array.from({ length: 11 }, (_, index) => {
    const x = 590 + index * 890;
    return {
      startX: x, x, y: index % 2 ? 274 : 226, startY: index % 2 ? 274 : 226,
      w: 48 + index % 3 * 4, h: 38 + index % 3 * 4,
      range: 72 + index % 3 * 18, rangeY: 38 + index % 2 * 10,
      speed: 2.1 + index % 3 * .28, phase: index * .73,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      alien: true, color: index % 3 === 0 ? '#ff72c7' : (index % 2 ? '#78f4ff' : '#b7ef72')
    };
  });
  const phase27AlienPlants = Array.from({ length: 9 }, (_, index) => ({
    x: 1260 + index * 990,
    y: FLOOR_Y - 62,
    w: 52,
    h: 62,
    phase: index * .81,
    period: 2.1,
    active: true,
    alienPlant: true
  }));
  const phase28Ground = [
    { x: 0, w: 800 }, { x: 970, w: 820 }, { x: 1960, w: 830 },
    { x: 2960, w: 830 }, { x: 3960, w: 830 }, { x: 4960, w: 830 },
    { x: 5960, w: 830 }, { x: 6960, w: 830 }, { x: 7960, w: 830 },
    { x: 8960, w: 1040 }
  ];
  const phase28Platforms = [];
  const phase28GapStarts = [800, 1790, 2790, 3790, 4790, 5790, 6790, 7790, 8790];
  phase28GapStarts.forEach((gapStart, index) => {
    const phase = index * .78;
    phase28Platforms.push(
      {
        x: gapStart + 10, y: 350, w: 94, h: 18,
        temporary: true, used: false, fade: 0
      },
      {
        x: gapStart + 104, y: 294, w: 92, h: 17,
        moving: true, elevator: true, startX: gapStart + 104, startY: 294,
        rangeX: 0, rangeY: 82, speed: 1.32 + index % 2 * .12, phase
      },
      {
        x: gapStart + 176, y: 352, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 176, startY: 352,
        rangeX: 22, rangeY: 12, speed: 1.24, phase: phase + .52
      }
    );
  });
  const phase28Traps = [
    { x: 1110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 2110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 3110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 4110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 6110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 7110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 8110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 9110, y: FLOOR_Y - 22, w: 78, h: 22 }
  ];
  const phase28Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 535,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .69
  }));
  const phase28Lasers = Array.from({ length: 9 }, (_, index) => {
    const x = 755 + index * 1000;
    return {
      startX: x, startY: index % 2 ? 252 : 330,
      x, y: index % 2 ? 252 : 330,
      w: index % 2 ? 10 : 180, h: index % 2 ? 128 : 9,
      axis: index % 2 ? 'vertical' : 'horizontal',
      moving: true, rangeX: index % 2 ? 28 : 0, rangeY: index % 2 ? 0 : 28,
      period: 2 + index % 3 * .23, phase: index * .82
    };
  });
  const phase28Drones = Array.from({ length: 10 }, (_, index) => {
    const x = 610 + index * 970;
    return {
      startX: x, x, y: index % 2 ? 274 : 228, startY: index % 2 ? 274 : 228,
      w: 48, h: 34, range: 74, rangeY: 40,
      speed: 3.7 + index % 3 * .34, phase: index * .85,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      enemy: true, color: index % 2 ? '#42e5ff' : '#b06cff'
    };
  });
  const phase29Ground = [
    { x: 0, w: 790 }, { x: 970, w: 820 }, { x: 1960, w: 830 },
    { x: 2960, w: 830 }, { x: 3960, w: 830 }, { x: 4960, w: 830 },
    { x: 5960, w: 830 }, { x: 6960, w: 830 }, { x: 7960, w: 830 },
    { x: 8960, w: 1040 }
  ];
  const phase29Platforms = [];
  const phase29GapStarts = [790, 1790, 2790, 3790, 4790, 5790, 6790, 7790, 8790];
  phase29GapStarts.forEach((gapStart, index) => {
    const phase = index * .81;
    phase29Platforms.push(
      {
        x: gapStart + 10, y: 352, w: 96, h: 18,
        hologram: true, visible: true, pulsePhase: phase,
        temporary: index % 2 === 0, used: false, fade: 0
      },
      {
        x: gapStart + 106, y: 286, w: 92, h: 16,
        moving: true, startX: gapStart + 106, startY: 286,
        rangeX: 34, rangeY: 24, speed: 1.36, phase
      },
      {
        x: gapStart + 178, y: 352, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 178, startY: 352,
        rangeX: 20, rangeY: 12, speed: 1.22, phase: phase + .52
      }
    );
  });
  const phase29Traps = [
    { x: 1110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 2110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 3110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 4110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 6110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 7110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 8110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 9110, y: FLOOR_Y - 22, w: 78, h: 22 }
  ];
  const phase29Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 535,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .68
  }));
  const phase29Lasers = Array.from({ length: 9 }, (_, index) => {
    const x = 750 + index * 1000;
    return {
      startX: x, startY: index % 2 ? 250 : 330,
      x, y: index % 2 ? 250 : 330,
      w: index % 2 ? 10 : 180, h: index % 2 ? 128 : 9,
      axis: index % 2 ? 'vertical' : 'horizontal',
      moving: true, rangeX: index % 2 ? 30 : 0, rangeY: index % 2 ? 0 : 28,
      period: 2.1 + index % 3 * .21, phase: index * .84
    };
  });
  const phase29Enemies = Array.from({ length: 10 }, (_, index) => {
    const x = 620 + index * 970;
    return {
      startX: x, x, y: index % 2 ? 274 : 228, startY: index % 2 ? 274 : 228,
      w: 48, h: 34, range: 76, rangeY: 42,
      speed: 3.2 + index % 3 * .28, phase: index * .89,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      hologramEnemy: true, color: index % 2 ? '#61e7ff' : '#b08cff'
    };
  });
  const phase30Ground = [
    { x: 0, w: 800 }, { x: 970, w: 820 }, { x: 1960, w: 830 },
    { x: 2960, w: 830 }, { x: 3960, w: 830 }, { x: 4960, w: 830 },
    { x: 5960, w: 830 }, { x: 6960, w: 830 }, { x: 7960, w: 830 },
    { x: 8960, w: 1040 }
  ];
  const phase30Platforms = [];
  const phase30GapStarts = [800, 1790, 2790, 3790, 4790, 5790, 6790, 7790, 8790];
  phase30GapStarts.forEach((gapStart, index) => {
    const phase = index * .79;
    phase30Platforms.push(
      {
        x: gapStart + 10, y: 350, w: 94, h: 18,
        temporary: true, used: false, fade: 0
      },
      {
        x: gapStart + 104, y: 292, w: 92, h: 17,
        moving: true, startX: gapStart + 104, startY: 292,
        rangeX: 32, rangeY: 26, speed: 1.42, phase
      },
      {
        x: gapStart + 176, y: 352, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 176, startY: 352,
        rangeX: 20, rangeY: 12, speed: 1.24, phase: phase + .52
      }
    );
  });
  const phase30Traps = [
    { x: 1110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 2110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 3110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 4110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 6110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 7110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 8110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 9110, y: FLOOR_Y - 22, w: 78, h: 22 }
  ];
  const phase30Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 535,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .67
  }));
  const phase30Lasers = Array.from({ length: 9 }, (_, index) => {
    const x = 750 + index * 1000;
    return {
      startX: x, startY: index % 2 ? 252 : 330,
      x, y: index % 2 ? 252 : 330,
      w: index % 2 ? 10 : 180, h: index % 2 ? 128 : 9,
      axis: index % 2 ? 'vertical' : 'horizontal',
      moving: true, rangeX: index % 2 ? 30 : 0, rangeY: index % 2 ? 0 : 28,
      period: 2.1 + index % 3 * .21, phase: index * .84
    };
  });
  const phase30Robots = Array.from({ length: 11 }, (_, index) => {
    const x = 590 + index * 890;
    return {
      startX: x, x, y: index % 2 ? 274 : 228, startY: index % 2 ? 274 : 228,
      w: 50, h: 38, range: 76 + index % 3 * 18, rangeY: 40 + index % 2 * 12,
      speed: 3.2 + index % 3 * .28, phase: index * .87,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      robot: true, color: index % 2 ? '#58efc7' : '#69aaff'
    };
  });
  const phase30ElectricHazards = Array.from({ length: 9 }, (_, index) => ({
    x: 1260 + index * 990,
    y: FLOOR_Y - 56,
    w: 58,
    h: 56,
    phase: index * .79,
    period: 1.7,
    active: true,
    electric: true
  }));
  const phase31Ground = [
    { x: 0, w: 650 }, { x: 860, w: 850 }, { x: 1910, w: 850 },
    { x: 2960, w: 850 }, { x: 4010, w: 850 }, { x: 5060, w: 850 },
    { x: 6110, w: 850 }, { x: 7160, w: 850 }, { x: 8210, w: 850 },
    { x: 9260, w: 740 }
  ];
  const phase31Platforms = [];
  const phase31GapStarts = [650, 1710, 2760, 3810, 4860, 5910, 6960, 8010, 9060];
  phase31GapStarts.forEach((gapStart, index) => {
    const phase = index * .72;
    phase31Platforms.push(
      {
        x: gapStart + 10, y: 352, w: 92, h: 16,
        invisible: true
      },
      {
        x: gapStart + 102, y: 286, w: 92, h: 16,
        moving: true, startX: gapStart + 102, startY: 286,
        rangeX: 34, rangeY: 24, speed: 1.42, phase
      },
      {
        x: gapStart + 176, y: 352, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 176, startY: 352,
        rangeX: 18, rangeY: 10, speed: 1.26, phase: phase + .5
      }
    );
  });
  const phase31Traps = [
    { x: 1040, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 2090, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 3140, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 4190, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 5240, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 6290, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 7340, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 8390, y: FLOOR_Y - 22, w: 76, h: 22 },
    { x: 9440, y: FLOOR_Y - 22, w: 76, h: 22 }
  ];
  const phase31Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 185 + index * 535,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .68
  }));
  const phase31Keys = [
    { id: 'maze-key-cyan', x: 2380, y: 390, collected: false, phase: .4, color: '#55eaff' },
    { id: 'maze-key-violet', x: 4780, y: 390, collected: false, phase: 2.2, color: '#b585ff' },
    { id: 'maze-key-gold', x: 7180, y: 390, collected: false, phase: 4.1, color: '#ffd166' }
  ];
  const phase31Doors = [
    { id: 'maze-door-cyan', x: 2860, y: 230, w: 40, h: 220, requiredKey: 'maze-key-cyan', open: false, color: '#55eaff' },
    { id: 'maze-door-violet', x: 5260, y: 230, w: 40, h: 220, requiredKey: 'maze-key-violet', open: false, color: '#b585ff' },
    { id: 'maze-door-gold', x: 7660, y: 230, w: 40, h: 220, requiredKey: 'maze-key-gold', open: false, color: '#ffd166' }
  ];
  const phase31MovingObstacles = Array.from({ length: 10 }, (_, index) => {
    const x = 610 + index * 970;
    return {
      startX: x, x, y: index % 2 ? 274 : 228, startY: index % 2 ? 274 : 228,
      w: 48, h: 34, range: 76, rangeY: 40,
      speed: 3.2 + index % 3 * .28, phase: index * .87,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      enemy: true, color: index % 2 ? '#758cff' : '#b585ff'
    };
  });
  const phase32Ground = [
    { x: 0, w: 790 }, { x: 970, w: 820 }, { x: 1960, w: 830 },
    { x: 2960, w: 830 }, { x: 3960, w: 830 }, { x: 4960, w: 830 },
    { x: 5960, w: 830 }, { x: 6960, w: 830 }, { x: 7960, w: 830 },
    { x: 8960, w: 1040 }
  ];
  const phase32Platforms = [];
  const phase32GapStarts = [790, 1790, 2790, 3790, 4790, 5790, 6790, 7790, 8790];
  phase32GapStarts.forEach((gapStart, index) => {
    const phase = index * .77;
    phase32Platforms.push(
      {
        x: gapStart + 10, y: 350, w: 94, h: 18,
        temporary: true, used: false, fade: 0
      },
      {
        x: gapStart + 104, y: 292, w: 92, h: 17,
        moving: true, startX: gapStart + 104, startY: 292,
        rangeX: 32, rangeY: 26, speed: 1.44, phase
      },
      {
        x: gapStart + 176, y: 352, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 176, startY: 352,
        rangeX: 20, rangeY: 12, speed: 1.26, phase: phase + .52
      }
    );
  });
  const phase32Traps = [
    { x: 1110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 2110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 3110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 4110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 6110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 7110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 8110, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 9110, y: FLOOR_Y - 22, w: 78, h: 22 }
  ];
  const phase32Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 535,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .69
  }));
  const phase32Lasers = Array.from({ length: 9 }, (_, index) => {
    const x = 750 + index * 1000;
    return {
      startX: x, startY: index % 2 ? 250 : 330,
      x, y: index % 2 ? 250 : 330,
      w: index % 2 ? 10 : 180, h: index % 2 ? 128 : 9,
      axis: index % 2 ? 'vertical' : 'horizontal',
      moving: true, rangeX: index % 2 ? 32 : 0, rangeY: index % 2 ? 0 : 30,
      period: 1.9 + index % 3 * .19, phase: index * .83
    };
  });
  const phase32RotatingLasers = Array.from({ length: 9 }, (_, index) => ({
    x: 1260 + index * 990,
    y: 325 + index % 2 * 24,
    radius: 58 + index % 3 * 8,
    angle: index * .47,
    startAngle: index * .47,
    speed: index % 2 ? -3.6 : 3.6,
    phase: index * .63,
    color: index % 2 ? '#ff4d7d' : '#ffbd57',
    laserBarrier: true
  }));
  const phase32ElectricHazards = Array.from({ length: 9 }, (_, index) => ({
    x: 1510 + index * 990,
    y: FLOOR_Y - 56,
    w: 58,
    h: 56,
    phase: index * .79,
    period: 1.7,
    active: true,
    electric: true
  }));
  const phase33Ground = [
    { x: 0, w: 4300 }
  ];
  const phase33Platforms = [
    { x: 520, y: 350, w: 120, h: 18, temporary: true, used: false, fade: 0 },
    { x: 760, y: 286, w: 116, h: 17, moving: true, startX: 760, startY: 286, rangeX: 42, rangeY: 24, speed: 1.45, phase: .4 },
    { x: 1080, y: 350, w: 118, h: 18, temporary: true, used: false, fade: 0 },
    { x: 1320, y: 280, w: 112, h: 17, moving: true, startX: 1320, startY: 280, rangeX: 48, rangeY: 28, speed: 1.6, phase: 1.2 },
    { x: 1650, y: 348, w: 122, h: 18, temporary: true, used: false, fade: 0 },
    { x: 1920, y: 276, w: 116, h: 17, moving: true, startX: 1920, startY: 276, rangeX: 52, rangeY: 30, speed: 1.72, phase: 2.1 },
    { x: 2920, y: 348, w: 122, h: 18, temporary: true, used: false, fade: 0 },
    { x: 3190, y: 278, w: 116, h: 17, moving: true, startX: 3190, startY: 278, rangeX: 48, rangeY: 28, speed: 1.62, phase: 3.2 },
    { x: 3520, y: 350, w: 120, h: 18, temporary: true, used: false, fade: 0 }
  ];
  const phase33Traps = [
    { x: 700, y: FLOOR_Y - 24, w: 86, h: 24 },
    { x: 1450, y: FLOOR_Y - 24, w: 90, h: 24 },
    { x: 2840, y: FLOOR_Y - 24, w: 92, h: 24 },
    { x: 3420, y: FLOOR_Y - 24, w: 90, h: 24 }
  ];
  const phase33Coins = Array.from({ length: 12 }, (_, index) => ({
    x: 280 + index * 330,
    y: index % 2 ? 250 : 390,
    collected: false,
    phase: index * .75
  }));
  const phase33Lasers = [
    { startX: 2110, startY: 252, x: 2110, y: 252, w: 410, h: 9, axis: 'horizontal', moving: true, rangeX: 0, rangeY: 48, period: 1.8, phase: .4, followBoss: true },
    { startX: 2240, startY: 190, x: 2240, y: 190, w: 9, h: 210, axis: 'vertical', moving: true, rangeX: 42, rangeY: 0, period: 1.55, phase: 1.7, followBoss: true }
  ];
  const phase33ElectricHazards = [
    { x: 840, y: FLOOR_Y - 58, w: 62, h: 58, phase: .2, period: 1.6, active: true, electric: true },
    { x: 1680, y: FLOOR_Y - 58, w: 62, h: 58, phase: 1.1, period: 1.7, active: true, electric: true },
    { x: 3070, y: FLOOR_Y - 58, w: 62, h: 58, phase: 2.3, period: 1.65, active: true, electric: true },
    { x: 3700, y: FLOOR_Y - 58, w: 62, h: 58, phase: 3.2, period: 1.55, active: true, electric: true }
  ];
  const phase33Boss = {
    x: 2450, y: 252, startX: 2450, startY: 252,
    w: 132, h: 112, rangeX: 180, rangeY: 74,
    speed: 1.35, phase: .7, pattern: 'zigzag',
    health: 100, maxHealth: 100, hitCooldown: 0, hitFlash: 0
  };
  const phase34Ground = [
    { x: 0, w: 760 }, { x: 930, w: 820 }, { x: 1920, w: 820 },
    { x: 2910, w: 820 }, { x: 3900, w: 820 }, { x: 4890, w: 820 },
    { x: 5880, w: 820 }, { x: 6870, w: 820 }, { x: 7860, w: 820 },
    { x: 8850, w: 1150 }
  ];
  const phase34Platforms = [];
  const phase34GapStarts = [760, 1750, 2740, 3730, 4720, 5710, 6700, 7690, 8680];
  phase34GapStarts.forEach((gapStart, index) => {
    const phase = index * .81;
    phase34Platforms.push(
      {
        x: gapStart + 10, y: 350, w: 96, h: 18,
        temporary: true, used: false, fade: 0
      },
      {
        x: gapStart + 106, y: 286, w: 92, h: 16,
        moving: true, startX: gapStart + 106, startY: 286,
        rangeX: 34, rangeY: 24, speed: 1.46, phase
      },
      {
        x: gapStart + 178, y: 352, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 178, startY: 352,
        rangeX: 20, rangeY: 12, speed: 1.28, phase: phase + .52
      }
    );
  });
  const phase34Traps = [
    { x: 1090, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 2080, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 3070, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 4060, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5050, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 6040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 7030, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 8020, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 9010, y: FLOOR_Y - 22, w: 78, h: 22 }
  ];
  const phase34Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 535,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .68
  }));
  const phase34Lasers = Array.from({ length: 9 }, (_, index) => {
    const x = 740 + index * 1000;
    return {
      startX: x, startY: index % 2 ? 250 : 330,
      x, y: index % 2 ? 250 : 330,
      w: index % 2 ? 10 : 180, h: index % 2 ? 128 : 9,
      axis: index % 2 ? 'vertical' : 'horizontal',
      moving: true, rangeX: index % 2 ? 32 : 0, rangeY: index % 2 ? 0 : 30,
      period: 1.85 + index % 3 * .18, phase: index * .82
    };
  });
  const phase34ElectricHazards = Array.from({ length: 9 }, (_, index) => ({
    x: 1280 + index * 990,
    y: FLOOR_Y - 56,
    w: 58,
    h: 56,
    phase: index * .79,
    period: 1.65,
    active: true,
    electric: true
  }));
  const phase34MovingObstacles = Array.from({ length: 10 }, (_, index) => {
    const x = 620 + index * 970;
    return {
      startX: x, x, y: index % 2 ? 274 : 228, startY: index % 2 ? 274 : 228,
      w: 48, h: 34, range: 76, rangeY: 42,
      speed: 3.4 + index % 3 * .31, phase: index * .85,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      enemy: true, color: index % 2 ? '#ff704b' : '#ffbd57'
    };
  });
  const phase34ClosingGate = {
    x: 850, y: 70, w: 24, h: 380,
    startX: 850, startY: 70, speed: 34, closed: false
  };
  const phase35Ground = [
    { x: 0, w: 720 }, { x: 900, w: 820 }, { x: 1900, w: 820 },
    { x: 2900, w: 820 }, { x: 3900, w: 820 }, { x: 4900, w: 820 },
    { x: 5900, w: 820 }, { x: 6900, w: 820 }, { x: 7900, w: 820 },
    { x: 8900, w: 1100 }
  ];
  const phase35Platforms = [];
  const phase35GapStarts = [720, 1720, 2720, 3720, 4720, 5720, 6720, 7720, 8720];
  phase35GapStarts.forEach((gapStart, index) => {
    const phase = index * .79;
    phase35Platforms.push(
      {
        x: gapStart + 10, y: 352, w: 96, h: 18,
        temporary: true, used: false, fade: 0
      },
      {
        x: gapStart + 106, y: 286, w: 92, h: 16,
        moving: true, startX: gapStart + 106, startY: 286,
        rangeX: 38, rangeY: 28, speed: 1.52, phase
      },
      {
        x: gapStart + 178, y: 352, w: 82, h: 15,
        temporary: true, used: false, fade: 0,
        moving: true, startX: gapStart + 178, startY: 352,
        rangeX: 22, rangeY: 14, speed: 1.34, phase: phase + .52
      }
    );
  });
  const phase35Traps = [
    { x: 1040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 2040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 3040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 4040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 5040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 6040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 7040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 8040, y: FLOOR_Y - 22, w: 78, h: 22 },
    { x: 9040, y: FLOOR_Y - 22, w: 78, h: 22 }
  ];
  const phase35Coins = Array.from({ length: 18 }, (_, index) => ({
    x: 190 + index * 535,
    y: index % 2 ? 248 : 390,
    collected: false,
    phase: index * .69
  }));
  const phase35Lasers = Array.from({ length: 9 }, (_, index) => {
    const x = 700 + index * 1000;
    return {
      startX: x, startY: index % 2 ? 250 : 330,
      x, y: index % 2 ? 250 : 330,
      w: index % 2 ? 10 : 180, h: index % 2 ? 128 : 9,
      axis: index % 2 ? 'vertical' : 'horizontal',
      moving: true, rangeX: index % 2 ? 34 : 0, rangeY: index % 2 ? 0 : 32,
      period: 1.72 + index % 3 * .16, phase: index * .81
    };
  });
  const phase35ElectricHazards = Array.from({ length: 9 }, (_, index) => ({
    x: 1280 + index * 990,
    y: FLOOR_Y - 56,
    w: 58,
    h: 56,
    phase: index * .79,
    period: 1.55,
    active: true,
    electric: true
  }));
  const phase35MovingObstacles = Array.from({ length: 11 }, (_, index) => {
    const x = 610 + index * 890;
    return {
      startX: x, x, y: index % 2 ? 274 : 228, startY: index % 2 ? 274 : 228,
      w: 48, h: 34, range: 78, rangeY: 42,
      speed: 3.7 + index % 3 * .34, phase: index * .87,
      pattern: index % 3 === 0 ? 'zigzag' : (index % 2 ? 'sweep' : 'hover'),
      enemy: true, color: index % 2 ? '#ff704b' : '#ffd166'
    };
  });
  const phase35Boss = {
    x: 7600, y: 238, startX: 7600, startY: 238,
    w: 152, h: 126, rangeX: 220, rangeY: 82,
    speed: 1.55, phase: .8, pattern: 'zigzag',
    health: 100, maxHealth: 100, hitCooldown: 0, hitFlash: 0
  };

  let activeGround = ground;
  let activePlatforms = platforms;
  let activeCrates = crates;
  let activeSpikes = spikes;
  let activeCoins = phase1Coins;
  let activeMovingObstacles = [];
  let activeWaterZones = [];
  let activeLasers = [];
  let activeRotatingHazards = [];
  let activePortals = [];
  let activeCeilings = [];
  let activeGravityZones = [];
  let activeBlackHoles = [];
  let activeFallingBlocks = [];
  let activeFireHazards = [];
  let activeBoss = null;
  let activeClosingGate = null;
  let activeWindZones = [];
  let activeLava = null;
  let activeDoors = [];
  let activeKeys = [];
  let activeCheckpoints = [1250, 2170, 3020, 3910];
  let currentPhase = 1;

  const input = { left: false, right: false, jumpHeld: false, attackHeld: false };
  const player = { x: 72, y: FLOOR_Y - PLAYER_H, vx: 0, vy: 0, grounded: true, facing: 1, walkTime: 0, invulnerable: 0, supportPlatform: null, inWater: false, magnetStatus: '' };
  let cameraX = 0;
  let portalCooldown = 0;
  let gravityDirection = 1;
  let score = 0;
  let elapsed = 0;
  let escapeCountdown = 45;
  let started = false;
  let complete = false;
  let lastFrame = 0;
  let lastCheckpoint = 72;
  let lastCheckpointY = FLOOR_Y - PLAYER_H;
  let lastCheckpointGravity = 1;
  let now = 0;
  let phase2Unlocked = localStorage.getItem(SAVE_KEY) === 'true';
  let phase3Unlocked = localStorage.getItem(SAVE_PHASE3_KEY) === 'true';
  let phase4Unlocked = localStorage.getItem(SAVE_PHASE4_KEY) === 'true';
  let phase5Unlocked = localStorage.getItem(SAVE_PHASE5_KEY) === 'true';
  let phase6Unlocked = localStorage.getItem(SAVE_PHASE6_KEY) === 'true';
  let phase7Unlocked = localStorage.getItem(SAVE_PHASE7_KEY) === 'true';
  let level2Unlocked = localStorage.getItem(SAVE_LEVEL2_KEY) === 'true';
  let phase9Unlocked = localStorage.getItem(SAVE_PHASE9_KEY) === 'true';
  let phase10Unlocked = localStorage.getItem(SAVE_PHASE10_KEY) === 'true';
  let phase11Unlocked = localStorage.getItem(SAVE_PHASE11_KEY) === 'true';
  let phase12Unlocked = localStorage.getItem(SAVE_PHASE12_KEY) === 'true';
  let phase13Unlocked = localStorage.getItem(SAVE_PHASE13_KEY) === 'true';
  let phase14Unlocked = localStorage.getItem(SAVE_PHASE14_KEY) === 'true';
  let phase15Unlocked = localStorage.getItem(SAVE_PHASE15_KEY) === 'true';
  let phase16Unlocked = localStorage.getItem(SAVE_PHASE16_KEY) === 'true';
  let phase17Unlocked = localStorage.getItem(SAVE_PHASE17_KEY) === 'true';
  let phase18Unlocked = localStorage.getItem(SAVE_PHASE18_KEY) === 'true';
  let phase19Unlocked = localStorage.getItem(SAVE_PHASE19_KEY) === 'true';
  let phase20Unlocked = localStorage.getItem(SAVE_PHASE20_KEY) === 'true';
  let phase21Unlocked = localStorage.getItem(SAVE_PHASE21_KEY) === 'true';
  let phase22Unlocked = localStorage.getItem(SAVE_PHASE22_KEY) === 'true';
  let phase23Unlocked = localStorage.getItem(SAVE_PHASE23_KEY) === 'true';
  let phase24Unlocked = localStorage.getItem(SAVE_PHASE24_KEY) === 'true';
  let phase25Unlocked = localStorage.getItem(SAVE_PHASE25_KEY) === 'true';
  let phase26Unlocked = localStorage.getItem(SAVE_PHASE26_KEY) === 'true';
  let phase27Unlocked = localStorage.getItem(SAVE_PHASE27_KEY) === 'true';
  let phase28Unlocked = localStorage.getItem(SAVE_PHASE28_KEY) === 'true';
  let phase29Unlocked = localStorage.getItem(SAVE_PHASE29_KEY) === 'true';
  let phase30Unlocked = localStorage.getItem(SAVE_PHASE30_KEY) === 'true';
  let phase31Unlocked = localStorage.getItem(SAVE_PHASE31_KEY) === 'true';
  let phase32Unlocked = localStorage.getItem(SAVE_PHASE32_KEY) === 'true';
  let phase33Unlocked = localStorage.getItem(SAVE_PHASE33_KEY) === 'true';
  let phase34Unlocked = localStorage.getItem(SAVE_PHASE34_KEY) === 'true';
  let phase35Unlocked = localStorage.getItem(SAVE_PHASE35_KEY) === 'true';
  let gameCompleted = localStorage.getItem(SAVE_GAME_COMPLETE_KEY) === 'true';

  updatePhaseNavigation();

  function formatTime(seconds) {
    const whole = Math.max(0, Math.floor(seconds));
    return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
  }

  function updateHud() {
    timerEl.textContent = formatTime(elapsed);
    scoreEl.textContent = String(score).padStart(4, '0');
    progressFill.style.width = `${Math.min(100, (player.x / FINISH_X) * 100)}%`;
  }

  function updatePhaseNavigation() {
    phase2Button.hidden = !phase2Unlocked || currentPhase === 2;
    phase3Button.hidden = !phase3Unlocked || currentPhase === 3;
    phase4Button.hidden = !phase4Unlocked || currentPhase === 4;
    phase1Button.hidden = currentPhase === 1;
    phase5Button.hidden = !phase5Unlocked || currentPhase === 5;
    phase6Button.hidden = !phase6Unlocked || currentPhase === 6;
    phase7Button.hidden = !phase7Unlocked || currentPhase === 7;
    phase8Button.hidden = !level2Unlocked || currentPhase === 8;
    phase9Button.hidden = !phase9Unlocked || currentPhase === 9;
    phase10Button.hidden = !phase10Unlocked || currentPhase === 10;
    phase11Button.hidden = !phase11Unlocked || currentPhase === 11;
    phase12Button.hidden = !phase12Unlocked || currentPhase === 12;
    phase13Button.hidden = !phase13Unlocked || currentPhase === 13;
    phase14Button.hidden = !phase14Unlocked || currentPhase === 14;
    phase15Button.hidden = !phase15Unlocked || currentPhase === 15;
    phase16Button.hidden = !phase16Unlocked || currentPhase === 16;
    phase17Button.hidden = !phase17Unlocked || currentPhase === 17;
    phase18Button.hidden = !phase18Unlocked || currentPhase === 18;
    phase19Button.hidden = !phase19Unlocked || currentPhase === 19;
    phase20Button.hidden = !phase20Unlocked || currentPhase === 20;
    phase21Button.hidden = !phase21Unlocked || currentPhase === 21;
    phase22Button.hidden = !phase22Unlocked || currentPhase === 22;
    phase23Button.hidden = !phase23Unlocked || currentPhase === 23;
    phase24Button.hidden = !phase24Unlocked || currentPhase === 24;
    phase25Button.hidden = !phase25Unlocked || currentPhase === 25;
    phase26Button.hidden = !phase26Unlocked || currentPhase === 26;
    phase27Button.hidden = !phase27Unlocked || currentPhase === 27;
    phase28Button.hidden = !phase28Unlocked || currentPhase === 28;
    phase29Button.hidden = !phase29Unlocked || currentPhase === 29;
    phase30Button.hidden = !phase30Unlocked || currentPhase === 30;
    phase31Button.hidden = !phase31Unlocked || currentPhase === 31;
    phase32Button.hidden = !phase32Unlocked || currentPhase === 32;
    phase33Button.hidden = !phase33Unlocked || currentPhase === 33;
    phase34Button.hidden = !phase34Unlocked || currentPhase === 34;
    phase35Button.hidden = !phase35Unlocked || currentPhase === 35;
    if (currentPhase === 1) {
      phaseLock.textContent = phase2Unlocked ? '🔓 PHASE 2 UNLOCKED' : '🔒 PHASE 2 LOCKED';
    } else if (currentPhase === 2) {
      phaseLock.textContent = phase3Unlocked ? '🔓 PHASE 3 UNLOCKED' : '🔒 PHASE 3 LOCKED';
    } else if (currentPhase === 3) {
      phaseLock.textContent = phase4Unlocked ? '🔓 PHASE 4 UNLOCKED' : '🔒 PHASE 4 LOCKED';
    } else if (currentPhase === 4) {
      phaseLock.textContent = phase5Unlocked ? '🔓 PHASE 5 UNLOCKED' : '🔒 PHASE 5 LOCKED';
    } else if (currentPhase === 5) {
      phaseLock.textContent = phase6Unlocked ? '🔓 PHASE 6 UNLOCKED' : '🔒 PHASE 6 LOCKED';
    } else if (currentPhase === 6) {
      phaseLock.textContent = phase7Unlocked ? '🔓 PHASE 7 UNLOCKED' : '🔒 PHASE 7 LOCKED';
    } else if (currentPhase === 7) {
      phaseLock.textContent = level2Unlocked ? '🔓 LEVEL 2 UNLOCKED' : '🔒 LEVEL 2 LOCKED';
    } else if (currentPhase === 8) {
      phaseLock.textContent = phase9Unlocked ? '🔓 PHASE 9 UNLOCKED' : '🔒 PHASE 9 LOCKED';
    } else if (currentPhase === 9) {
      phaseLock.textContent = phase10Unlocked ? '🔓 PHASE 10 UNLOCKED' : '🔒 PHASE 10 LOCKED';
    } else if (currentPhase === 10) {
      phaseLock.textContent = phase11Unlocked ? '🔓 PHASE 11 UNLOCKED' : '🔒 PHASE 11 LOCKED';
    } else if (currentPhase === 11) {
      phaseLock.textContent = phase12Unlocked ? '🔓 PHASE 12 UNLOCKED' : '🔒 PHASE 12 LOCKED';
    } else if (currentPhase === 12) {
      phaseLock.textContent = phase13Unlocked ? '🔓 PHASE 13 UNLOCKED' : '🔒 PHASE 13 LOCKED';
    } else if (currentPhase === 13) {
      phaseLock.textContent = phase14Unlocked ? '🔓 PHASE 14 UNLOCKED' : '🔒 PHASE 14 LOCKED';
    } else if (currentPhase === 14) {
      phaseLock.textContent = phase15Unlocked ? '🔓 PHASE 15 UNLOCKED' : '🔒 PHASE 15 LOCKED';
    } else if (currentPhase === 15) {
      phaseLock.textContent = phase16Unlocked ? '🔓 PHASE 16 UNLOCKED' : '🔒 PHASE 16 LOCKED';
    } else if (currentPhase === 16) {
      phaseLock.textContent = phase17Unlocked ? '🔓 PHASE 17 UNLOCKED' : '🔒 PHASE 17 LOCKED';
    } else if (currentPhase === 17) {
      phaseLock.textContent = phase18Unlocked ? '🔓 PHASE 18 UNLOCKED' : '🔒 PHASE 18 LOCKED';
    } else if (currentPhase === 18) {
      phaseLock.textContent = phase19Unlocked ? '🔓 PHASE 19 UNLOCKED' : '🔒 PHASE 19 LOCKED';
    } else if (currentPhase === 19) {
      phaseLock.textContent = phase20Unlocked ? '🔓 PHASE 20 UNLOCKED' : '🔒 PHASE 20 LOCKED';
    } else if (currentPhase === 20) {
      phaseLock.textContent = phase21Unlocked ? '🔓 PHASE 21 UNLOCKED' : '🔒 PHASE 21 LOCKED';
    } else if (currentPhase === 21) {
      phaseLock.textContent = phase22Unlocked ? '🔓 PHASE 22 UNLOCKED' : '🔒 PHASE 22 LOCKED';
    } else if (currentPhase === 22) {
      phaseLock.textContent = phase23Unlocked ? '🔓 PHASE 23 UNLOCKED' : '🔒 PHASE 23 LOCKED';
    } else if (currentPhase === 23) {
      phaseLock.textContent = phase24Unlocked ? '🔓 PHASE 24 UNLOCKED' : '🔒 PHASE 24 LOCKED';
    } else if (currentPhase === 24) {
      phaseLock.textContent = phase25Unlocked ? '🔓 PHASE 25 UNLOCKED' : '🔒 PHASE 25 LOCKED';
    } else if (currentPhase === 25) {
      phaseLock.textContent = phase26Unlocked ? '🔓 PHASE 26 UNLOCKED' : '🔒 PHASE 26 LOCKED';
    } else if (currentPhase === 26) {
      phaseLock.textContent = phase27Unlocked ? '🔓 PHASE 27 UNLOCKED' : '🔒 PHASE 27 LOCKED';
    } else if (currentPhase === 27) {
      phaseLock.textContent = phase28Unlocked ? '🔓 PHASE 28 UNLOCKED' : '🔒 PHASE 28 LOCKED';
    } else if (currentPhase === 28) {
      phaseLock.textContent = phase29Unlocked ? '🔓 PHASE 29 UNLOCKED' : '🔒 PHASE 29 LOCKED';
    } else if (currentPhase === 29) {
      phaseLock.textContent = phase30Unlocked ? '🔓 PHASE 30 UNLOCKED' : '🔒 PHASE 30 LOCKED';
    } else if (currentPhase === 30) {
      phaseLock.textContent = phase31Unlocked ? '🔓 PHASE 31 UNLOCKED' : '🔒 PHASE 31 LOCKED';
    } else if (currentPhase === 31) {
      phaseLock.textContent = phase32Unlocked ? '🔓 PHASE 32 UNLOCKED' : '🔒 PHASE 32 LOCKED';
    } else if (currentPhase === 32) {
      phaseLock.textContent = phase33Unlocked ? '🔓 PHASE 33 UNLOCKED' : '🔒 PHASE 33 LOCKED';
    } else if (currentPhase === 33) {
      phaseLock.textContent = phase34Unlocked ? '🔓 PHASE 34 UNLOCKED' : '🔒 PHASE 34 LOCKED';
    } else if (currentPhase === 34) {
      phaseLock.textContent = phase35Unlocked ? '🔓 PHASE 35 UNLOCKED' : '🔒 PHASE 35 LOCKED';
    } else if (currentPhase === 35) {
      phaseLock.textContent = gameCompleted ? '🏆 GAME COMPLETE — ALL 35 PHASES CLEARED' : '🔒 FINAL PHASE';
    }
  }

  function startGame() {
    if (started || complete) return;
    started = true;
    canvasTip.style.opacity = '0';
    gameMessage.innerHTML = '<span class="message-dot"></span> Nice! Keep moving and watch your footing.';
  }

  function setKey(event, isDown) {
    const key = event.key.toLowerCase();
    const isMove = ['arrowleft', 'arrowright', 'a', 'd', ' ', 'arrowup', 'w', 'x', 'k'].includes(key);
    const isAttack = key === 'x' || key === 'k';
    if (isMove) event.preventDefault();
    if (event.repeat && isDown && [' ', 'w', 'arrowup'].includes(key)) return;
    if (key === 'arrowleft' || key === 'a') input.left = isDown;
    if (key === 'arrowright' || key === 'd') input.right = isDown;
    if (isAttack) {
      if (isDown && !input.attackHeld) {
        startGame();
        if ((currentPhase === 33 || currentPhase === 35) && !complete) attackBoss();
      }
      input.attackHeld = isDown;
    }
    if (key === ' ' || key === 'w' || key === 'arrowup') {
      if (isDown && !input.jumpHeld) {
        startGame();
        if (currentPhase === 18 && isPlayerInWater() && !complete) {
          player.vy = Math.min(player.vy, -SWIM_STROKE_SPEED);
          player.grounded = false;
          player.supportPlatform = null;
        } else if (player.grounded && !complete) {
          player.vy = -JUMP_SPEED * (currentPhase === 21 ? .82 : 1) * gravityDirection;
          player.grounded = false;
          player.supportPlatform = null;
        }
      }
      input.jumpHeld = isDown;
    }
    if (isDown && isMove) startGame();
  }

  window.addEventListener('keydown', event => setKey(event, true));
  window.addEventListener('keyup', event => setKey(event, false));
  window.addEventListener('blur', () => {
    input.left = false;
    input.right = false;
    input.jumpHeld = false;
    input.attackHeld = false;
  });

  function overlaps(a, b) {
    const width = a.w ?? PLAYER_W;
    const height = a.h ?? PLAYER_H;
    return a.x < b.x + b.w && a.x + width > b.x && a.y < b.y + b.h && a.y + height > b.y;
  }

  function attackBoss() {
    if (!activeBoss || activeBoss.health <= 0 || activeBoss.hitCooldown > 0) return;
    const playerCenterX = player.x + PLAYER_W / 2;
    const playerCenterY = player.y + PLAYER_H / 2;
    const bossCenterX = activeBoss.x + activeBoss.w / 2;
    const bossCenterY = activeBoss.y + activeBoss.h / 2;
    const distance = Math.hypot(playerCenterX - bossCenterX, playerCenterY - bossCenterY);
    if (distance > 190) {
      gameMessage.innerHTML = '<span class="message-dot"></span> Get closer to the boss before attacking!';
      return;
    }
    activeBoss.health = Math.max(0, activeBoss.health - 20);
    activeBoss.hitCooldown = .48;
    activeBoss.hitFlash = .22;
    score += 250;
    gameMessage.innerHTML = `<span class="message-dot"></span> Direct hit! Boss health: ${activeBoss.health}%`;
    if (activeBoss.health === 0) {
      activeBoss.defeated = true;
      score += 1000;
      gameMessage.innerHTML = '<span class="message-dot"></span> Boss defeated — the arena is secure!';
      finishLevel();
    }
  }

  function isPlayerInWater() {
    return activeWaterZones.some(zone =>
      player.x + PLAYER_W > zone.x &&
      player.x < zone.x + zone.w &&
      player.y + PLAYER_H > zone.y &&
      player.y < FLOOR_Y
    );
  }

  function applyMagneticEffects(dt) {
    let nearestSource = null;
    let nearestDistance = Infinity;
    const sources = [
      ...activePlatforms.filter(platform => !platform.used && platform.magnetPolarity),
      ...activeMovingObstacles.filter(obstacle => obstacle.magnetic && obstacle.magnetPolarity)
    ];
    for (const source of sources) {
      const dx = player.x + PLAYER_W / 2 - (source.x + source.w / 2);
      const dy = player.y + PLAYER_H / 2 - (source.y + source.h / 2);
      const distance = Math.hypot(dx, dy);
      if (distance >= source.magnetRange || distance === 0) continue;
      const strength = source.magnetStrength * (1 - distance / source.magnetRange);
      const polarity = source.magnetPolarity === 'repel' ? 1 : -1;
      player.vx += dx / distance * strength * dt * polarity;
      player.vy += dy / distance * strength * dt * polarity;
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestSource = source;
      }
    }

    player.vx = Math.max(-550, Math.min(550, player.vx));
    player.vy = Math.max(-900, Math.min(900, player.vy));
    const status = nearestSource ? `magnet-${nearestSource.magnetPolarity}` : '';
    if (status !== player.magnetStatus) {
      player.magnetStatus = status;
      if (nearestSource) {
        const effect = nearestSource.magnetPolarity === 'attract' ? 'pulling' : 'repelling';
        gameMessage.innerHTML = `<span class="message-dot"></span> Magnetic field ${effect} you — adjust your jump!`;
      }
    }
  }

  function landOnSurface(surface, y) {
    player.y = y;
    player.vy = 0;
    player.grounded = true;
    player.supportPlatform = surface.source.moving ? surface.source : null;
    if (currentPhase === 22 && surface.source.rocketBoost) {
      player.vy = -surface.source.boostStrength;
      player.grounded = false;
      player.supportPlatform = null;
      gameMessage.innerHTML = '<span class="message-dot"></span> Rocket boost — launch upward!';
      return;
    }
    if (currentPhase === 23 && surface.source.gravitySwitch && gravityDirection !== surface.source.gravitySwitch) {
      gravityDirection = surface.source.gravitySwitch;
      player.vy = 0;
      player.grounded = false;
      player.supportPlatform = null;
      gameMessage.innerHTML = '<span class="message-dot"></span> Gravity-switch platform — ceiling pull engaged!';
    }
    if (!surface.source.temporary) return;
    if (surface.source.disappearAfterLanding != null) {
      if (!surface.source.landed) {
        surface.source.landed = true;
        surface.source.collapseTimer = surface.source.disappearAfterLanding;
        score += 25;
      }
    } else {
      surface.source.used = true;
      surface.source.fade = .18;
      if (currentPhase === 2 || currentPhase === 3 || currentPhase === 4 || currentPhase === 5 || currentPhase === 8 || currentPhase === 10 || currentPhase === 11 || currentPhase === 12 || currentPhase === 13 || currentPhase === 14 || currentPhase === 15 || currentPhase === 16 || currentPhase === 17 || currentPhase === 18 || currentPhase === 19 || currentPhase === 20 || currentPhase === 21 || currentPhase === 22 || currentPhase === 23 || currentPhase === 24 || currentPhase === 25 || currentPhase === 26 || currentPhase === 27 || currentPhase === 28 || currentPhase === 29 || currentPhase === 30 || currentPhase === 31 || currentPhase === 32 || currentPhase === 33 || currentPhase === 34 || currentPhase === 35) score += 25;
    }
  }

  function resetFallingBlock(block) {
    block.x = block.startX;
    block.y = block.startY;
    block.triggered = false;
    block.warning = 0;
    block.falling = false;
    block.settled = false;
    block.vy = 0;
    block.settleTimer = 0;
  }

  function resetFallingBlocks() {
    for (const block of activeFallingBlocks) resetFallingBlock(block);
  }

  function respawn() {
    player.x = lastCheckpoint;
    if (currentPhase === 14 || currentPhase === 23) {
      player.y = lastCheckpointY;
      gravityDirection = lastCheckpointGravity;
    } else {
      player.y = FLOOR_Y - PLAYER_H;
    }
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.supportPlatform = null;
    player.inWater = false;
    player.magnetStatus = '';
    player.invulnerable = 1.1;
    if (currentPhase === 15) resetFallingBlocks();
    gameMessage.innerHTML = '<span class="message-dot"></span> Oops! Back to the last safe spot — you’ve got this.';
  }

  function update(dt) {
    now += dt;
    portalCooldown = Math.max(0, portalCooldown - dt);
    if (player.invulnerable > 0) player.invulnerable -= dt;
    if (currentPhase === 34 && started && !complete) {
      escapeCountdown = Math.max(0, escapeCountdown - dt);
      if (escapeCountdown === 0) {
        escapeCountdown = 45;
        respawn();
        gameMessage.innerHTML = '<span class="message-dot"></span> Countdown expired — reset to the last checkpoint!';
      }
    }
    for (const zone of activeWaterZones) {
      zone.y = zone.baseY + Math.sin((now / zone.period) * Math.PI * 2 + zone.phase) * zone.amplitude;
      zone.h = FLOOR_Y - zone.y;
    }
    if (!started || complete) return;
    elapsed += dt;

    for (const platform of activePlatforms) {
      if (platform.hologram) {
        const pulse = Math.sin(now * 2.2 + platform.pulsePhase);
        platform.visible = pulse > -.45;
      }
      if (platform.rotating) platform.angle += platform.rotationSpeed * dt;
      if (platform.moving && !platform.used) {
        const previousX = platform.x;
        const previousY = platform.y;
        platform.x = platform.startX + Math.sin(now * platform.speed + platform.phase) * platform.rangeX;
        platform.y = platform.startY + Math.sin(now * platform.speed + platform.phase + Math.PI / 2) * platform.rangeY;
        if (player.grounded && player.supportPlatform === platform) {
          player.x += platform.x - previousX;
          player.y += platform.y - previousY;
        }
      }
      if (platform.collapseTimer != null) {
        platform.collapseTimer -= dt;
        if (platform.collapseTimer <= 0) {
          platform.collapseTimer = null;
          platform.used = true;
          platform.fade = .24;
        }
      }
      if (platform.used && platform.fade > 0) platform.fade = Math.max(0, platform.fade - dt);
    }
    for (const obstacle of activeMovingObstacles) {
      if (obstacle.fallingMeteor) {
        obstacle.y += obstacle.speed * dt;
        obstacle.x = obstacle.startX + Math.sin(now * 1.7 + obstacle.phase) * obstacle.range;
        if (obstacle.y > VIEW_H + 90) {
          obstacle.y = -90 - (obstacle.phase % 4) * 70;
          obstacle.x = obstacle.startX;
        }
        continue;
      }
      const motion = now * obstacle.speed + obstacle.phase;
      if (obstacle.pattern === 'sweep') {
        obstacle.x = obstacle.startX + (2 / Math.PI) * Math.asin(Math.sin(motion)) * obstacle.range;
      } else {
        obstacle.x = obstacle.startX + Math.sin(motion) * obstacle.range;
      }
      if (obstacle.pattern === 'hover' || obstacle.pattern === 'zigzag') {
        if (obstacle.startY == null) obstacle.startY = obstacle.y;
        const verticalMotion = obstacle.pattern === 'zigzag' ? Math.abs(Math.sin(motion * 1.65)) - .5 : Math.cos(motion * .82);
        obstacle.y = obstacle.startY + verticalMotion * obstacle.rangeY;
      } else if (obstacle.vertical) {
        if (obstacle.startY == null) obstacle.startY = obstacle.y;
        obstacle.y = obstacle.startY + Math.sin(now * obstacle.speed * .72 + obstacle.phase) * obstacle.range * .38;
      }
    }
    if (activeBoss) {
      activeBoss.hitCooldown = Math.max(0, activeBoss.hitCooldown - dt);
      activeBoss.hitFlash = Math.max(0, activeBoss.hitFlash - dt);
      activeBoss.pattern = activeBoss.health > 60 ? 'zigzag' : (activeBoss.health > 30 ? 'hover' : 'sweep');
      const motion = now * activeBoss.speed + activeBoss.phase;
      if (activeBoss.pattern === 'zigzag') {
        activeBoss.x = activeBoss.startX + Math.sin(motion) * activeBoss.rangeX;
        activeBoss.y = activeBoss.startY + Math.abs(Math.sin(motion * 1.45)) * activeBoss.rangeY;
      } else if (activeBoss.pattern === 'hover') {
        activeBoss.x = activeBoss.startX + Math.sin(motion) * activeBoss.rangeX;
        activeBoss.y = activeBoss.startY + Math.cos(motion * .82) * activeBoss.rangeY;
      } else {
        activeBoss.x = activeBoss.startX + (2 / Math.PI) * Math.asin(Math.sin(motion)) * activeBoss.rangeX;
        activeBoss.y = activeBoss.startY + Math.sin(motion * 1.7) * activeBoss.rangeY;
      }
    }
    if (activeClosingGate) {
      activeClosingGate.x += activeClosingGate.speed * dt;
      if (activeClosingGate.x > activeClosingGate.startX + 980) activeClosingGate.closed = true;
      if (player.invulnerable <= 0 && overlaps(player, activeClosingGate)) respawn();
    }
    for (const laser of activeLasers) {
      const cycle = (now / laser.period) * Math.PI * 2 + laser.phase;
      if (laser.followBoss && activeBoss) {
        laser.x = activeBoss.x + activeBoss.w / 2 - laser.w / 2;
        laser.y = activeBoss.y + activeBoss.h / 2 - laser.h / 2;
      } else if (laser.moving) {
        laser.x = laser.startX + Math.sin(cycle) * (laser.rangeX || 0);
        laser.y = laser.startY + Math.cos(cycle) * (laser.rangeY || 0);
      }
      laser.active = laser.alwaysOn || Math.sin(cycle) > (laser.followBoss ? .32 : -.12);
    }
    for (const hazard of activeRotatingHazards) hazard.angle += hazard.speed * dt;
    for (const hazard of activeFireHazards) {
      hazard.active = currentPhase === 27 || currentPhase === 30 || currentPhase === 32 || currentPhase === 33 || Math.sin((now / hazard.period) * Math.PI * 2 + hazard.phase) > -.22;
    }
    if (activeLava) activeLava.y = Math.max(activeLava.minY, activeLava.y - activeLava.riseSpeed * dt);
    for (const block of activeFallingBlocks) {
      if (block.settled) {
        block.settleTimer -= dt;
        if (block.settleTimer <= 0) resetFallingBlock(block);
        continue;
      }
      if (!block.triggered && player.x + PLAYER_W > block.x - block.triggerRange && player.x < block.x + block.w + block.triggerRange) {
        block.triggered = true;
        block.warning = .65;
        gameMessage.innerHTML = '<span class="message-dot"></span> Ice is cracking overhead — keep moving!';
      }
      if (block.warning > 0) {
        block.warning = Math.max(0, block.warning - dt);
        if (block.warning === 0) block.falling = true;
      }
      if (!block.falling) continue;
      const previousBlockBottom = block.y + block.h;
      block.vy += GRAVITY * dt;
      block.y += block.vy * dt;
      const supports = [
        ...activeGround.filter(section => block.x + block.w > section.x && block.x < section.x + section.w).map(() => FLOOR_Y),
        ...activePlatforms.filter(platform => !platform.used && block.x + block.w > platform.x && block.x < platform.x + platform.w).map(platform => platform.y)
      ].filter(surfaceY => surfaceY >= previousBlockBottom && block.y + block.h >= surfaceY);
      if (supports.length) {
        block.y = Math.min(...supports) - block.h;
        block.vy = 0;
        block.falling = false;
        block.settled = true;
        block.settleTimer = 2.2;
      } else if (block.y > VIEW_H + 60) {
        resetFallingBlock(block);
      }
    }

    const direction = Number(input.right) - Number(input.left);
    const onSlipperyPath = currentPhase === 15 && player.grounded && (
      activeGround.some(section => section.slippery && player.x + PLAYER_W > section.x && player.x < section.x + section.w) ||
      activePlatforms.some(platform => platform.slippery && !platform.used && player.x + PLAYER_W > platform.x && player.x < platform.x + platform.w)
    );
    const inWindZone = currentPhase === 17 && activeWindZones.some(zone => overlaps(player, zone));
    const inWater = currentPhase === 18 && isPlayerInWater();
    if (inWater && !player.inWater) gameMessage.innerHTML = '<span class="message-dot"></span> Dive into the current — tap Space, W, or Up for a swim stroke.';
    player.inWater = inWater;
    if (currentPhase === 10 || currentPhase === 11 || currentPhase === 12 || currentPhase === 13 || currentPhase === 14 || currentPhase === 15 || currentPhase === 16 || currentPhase === 17 || currentPhase === 18 || currentPhase === 21 || currentPhase === 22 || currentPhase === 23 || currentPhase === 24 || currentPhase === 25 || currentPhase === 26 || currentPhase === 27 || currentPhase === 28 || currentPhase === 29 || currentPhase === 30 || currentPhase === 31 || currentPhase === 32 || currentPhase === 33 || currentPhase === 34 || currentPhase === 35) {
      const desiredVelocity = direction * RUN_SPEED * (inWater ? .72 : 1);
      const acceleration = inWater
        ? (direction ? 1050 : 850)
        : currentPhase === 15
        ? (direction ? 1050 : (onSlipperyPath ? 115 : 2200))
        : (currentPhase === 21 || currentPhase === 22 || currentPhase === 23 || currentPhase === 24 || currentPhase === 25 || currentPhase === 26 || currentPhase === 27 || currentPhase === 28 || currentPhase === 29 || currentPhase === 30 || currentPhase === 31 || currentPhase === 32 || currentPhase === 33 || currentPhase === 34 || currentPhase === 35 ? (direction ? 1450 : 1200) : (currentPhase === 17 && inWindZone ? (direction ? 1400 : 950) : (direction ? 1850 : 2200)));
      const velocityChange = Math.max(-acceleration * dt, Math.min(acceleration * dt, desiredVelocity - player.vx));
      player.vx += velocityChange;
    } else {
      player.vx = direction * RUN_SPEED;
    }
    if (currentPhase === 20) applyMagneticEffects(dt);
    if (currentPhase === 24) applyBlackHoleEffects(dt);
    for (const zone of activeWindZones) {
      const inside = overlaps(player, zone);
      if (inside) {
        player.vx += zone.forceX * dt * 1.5;
        player.vy += zone.forceY * dt;
        if (!zone.inside) gameMessage.innerHTML = `<span class="message-dot"></span> ${zone.label} — the wind is pushing you!`;
      }
      zone.inside = inside;
    }
    if (currentPhase === 17) {
      const windVelocityLimit = RUN_SPEED * 1.7;
      player.vx = Math.max(-windVelocityLimit, Math.min(windVelocityLimit, player.vx));
    }
    if (direction) player.facing = direction;
    if (player.grounded && direction) player.walkTime += dt * 13;
    player.x += player.vx * dt;

    for (const zone of activeGravityZones) {
      if (!overlaps(player, zone) || gravityDirection === zone.direction) continue;
      gravityDirection = zone.direction;
      player.vy = 0;
      player.grounded = false;
      player.supportPlatform = null;
      gameMessage.innerHTML = zone.direction < 0
        ? '<span class="message-dot"></span> Gravity inverted — run along the ceiling!'
        : '<span class="message-dot"></span> Gravity restored — drop back to the floor!';
      break;
    }

    const solidObstacles = [...activeCrates, ...activeDoors.filter(door => !door.open)];
    for (const crate of solidObstacles) {
      if (overlaps(player, crate)) {
        if (direction > 0) player.x = crate.x - PLAYER_W;
        else if (direction < 0) player.x = crate.x + crate.w;
        player.vx = 0;
        if (currentPhase === 11 && crate.requiredKey) {
          gameMessage.innerHTML = '<span class="message-dot"></span> Security door locked — find its matching access key.';
        }
      }
    }

    const previousTop = player.y;
    const previousBottom = player.y + PLAYER_H;
    if (inWater) {
      player.vy += (GRAVITY * .24 * gravityDirection - 420) * dt;
      player.vy = Math.max(-520, Math.min(500, player.vy));
    } else {
      const gravity = currentPhase === 21 ? GRAVITY * .38 : GRAVITY;
      player.vy += gravity * gravityDirection * dt;
    }
    player.y += player.vy * dt;
    if (currentPhase === 17 && player.y < 8) {
      player.y = 8;
      player.vy = Math.max(0, player.vy);
    }
    player.grounded = false;

    const surfaces = [
      ...activeGround.map(piece => ({ x: piece.x, y: FLOOR_Y, w: piece.w, source: piece })),
      ...activePlatforms.filter(piece => !piece.used && (!piece.hologram || piece.visible)).map(piece => ({ x: piece.x, y: piece.y, w: piece.w, source: piece }))
    ];
    if (gravityDirection > 0 && player.vy >= 0) {
      for (const surface of surfaces) {
        const bottom = player.y + PLAYER_H;
        if (player.x + PLAYER_W > surface.x && player.x < surface.x + surface.w && previousBottom <= surface.y + 2 && bottom >= surface.y) {
          landOnSurface(surface, surface.y - PLAYER_H);
        }
      }
    } else if (gravityDirection < 0 && player.vy <= 0) {
      const ceilingSurfaces = [
        ...activeCeilings.map(ceiling => ({ x: ceiling.x, y: ceiling.y + ceiling.h, w: ceiling.w, source: ceiling })),
        ...activePlatforms.filter(piece => !piece.used && (!piece.hologram || piece.visible)).map(piece => ({ x: piece.x, y: piece.y + piece.h, w: piece.w, source: piece }))
      ];
      for (const surface of ceilingSurfaces) {
        if (player.x + PLAYER_W > surface.x && player.x < surface.x + surface.w && previousTop >= surface.y - 2 && player.y <= surface.y) {
          landOnSurface(surface, surface.y);
        }
      }
    }

    for (const crate of solidObstacles) {
      if (overlaps(player, crate)) {
        if (player.vy > 0 && previousBottom <= crate.y + 4) {
          player.y = crate.y - PLAYER_H;
          player.vy = 0;
          player.grounded = true;
        } else if (player.vy < 0) {
          player.y = crate.y + crate.h;
          player.vy = 0;
        }
      }
    }

    if (!player.grounded) player.supportPlatform = null;

    player.x = Math.max(0, Math.min(WORLD_W - PLAYER_W, player.x));
    if (player.y > VIEW_H + 90) respawn();
    if (currentPhase === 14 && player.y + PLAYER_H < -90) respawn();

    for (const spike of activeSpikes) {
      const hazard = { x: spike.x + 5, y: spike.y + 8, w: spike.w - 10, h: spike.h - 8 };
      if (player.invulnerable <= 0 && overlaps(player, hazard)) respawn();
    }

    for (const hazard of activeFireHazards) {
      if (hazard.active && player.invulnerable <= 0 && overlaps(player, hazard)) respawn();
    }
    if (activeLava && player.invulnerable <= 0 && player.y + PLAYER_H >= activeLava.y) respawn();

    for (const obstacle of activeMovingObstacles) {
      if (player.invulnerable <= 0 && overlaps(player, obstacle)) respawn();
    }
    if (activeBoss && activeBoss.health > 0 && player.invulnerable <= 0 && overlaps(player, activeBoss)) respawn();

    for (const laser of activeLasers) {
      if (laser.active && player.invulnerable <= 0 && overlaps(player, laser)) respawn();
    }

    for (const hazard of activeRotatingHazards) {
      if (player.invulnerable <= 0 && rotatingHazardHitsPlayer(hazard)) respawn();
    }
    for (const block of activeFallingBlocks) {
      if ((block.falling || block.settled) && player.invulnerable <= 0 && overlaps(player, block)) respawn();
    }

    if (portalCooldown <= 0) {
      for (const portal of activePortals) {
        const opening = { x: portal.x + 8, y: portal.y + 8, w: portal.w - 16, h: portal.h - 12 };
        if (!overlaps(player, opening)) continue;
        const destination = activePortals.find(candidate => candidate.id === portal.targetId);
        if (!destination) throw new Error(`Portal "${portal.id}" has no matching destination.`);
        player.x = destination.x + destination.w + 12;
        player.y = FLOOR_Y - PLAYER_H;
        player.vx = 0;
        player.vy = 0;
        player.grounded = true;
        player.facing = 1;
        player.supportPlatform = null;
        portalCooldown = .8;
        gameMessage.innerHTML = `<span class="message-dot"></span> Portal ${portal.label} activated — location transferred!`;
        break;
      }
    }

    for (const coin of activeCoins) {
      if (!coin.collected && overlaps(player, { x: coin.x - 12, y: coin.y - 12, w: 24, h: 24 })) {
        coin.collected = true;
        score += 100;
      }
    }

    for (const key of activeKeys) {
      if (!key.collected && overlaps(player, { x: key.x - 15, y: key.y - 12, w: 30, h: 24 })) {
        key.collected = true;
        score += 150;
        const door = activeDoors.find(candidate => candidate.requiredKey === key.id);
        if (!door) {
          throw new Error(`No security door is assigned to access key "${key.id}".`);
        }
        door.open = true;
        gameMessage.innerHTML = '<span class="message-dot"></span> Access key acquired — its matching security door is open!';
      }
    }

    for (const checkpoint of activeCheckpoints) {
      if (player.x >= checkpoint && lastCheckpoint < checkpoint) {
        lastCheckpoint = checkpoint;
        if (currentPhase === 14 || currentPhase === 23) {
          lastCheckpointY = player.y;
          lastCheckpointGravity = gravityDirection;
        }
        gameMessage.innerHTML = `<span class="message-dot"></span> Checkpoint reached! The flag is getting closer.`;
      }
    }

    const targetCamera = Math.max(0, Math.min(WORLD_W - VIEW_W, player.x - VIEW_W * .36));
    cameraX += (targetCamera - cameraX) * Math.min(1, dt * 7);
    if (player.x + PLAYER_W >= FINISH_X && (currentPhase !== 33 && currentPhase !== 35 || !activeBoss || activeBoss.health <= 0)) finishLevel();
  }

  function finishLevel() {
    if (complete) return;
    complete = true;
    score += 500;
    if (currentPhase === 1) {
      phase2Unlocked = localStorage.getItem(SAVE_KEY) !== 'true';
      localStorage.setItem(SAVE_KEY, 'true');
      completionEyebrow.textContent = 'LOOK AT YOU GO!';
      completionTitle.textContent = 'Phase 1 complete!';
      completionCopy.textContent = 'You made it to the finish. Phase 2 is now unlocked!';
      phaseUnlockBadge.textContent = phase2Unlocked ? '🔓 Phase 2 unlocked!' : '🔓 Phase 2 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 1 complete — fantastic run!';
    } else if (currentPhase === 2) {
      phase3Unlocked = localStorage.getItem(SAVE_PHASE3_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE3_KEY, 'true');
      completionEyebrow.textContent = 'TEMPORARY PLATFORMS MASTERED';
      completionTitle.textContent = 'Phase 2 complete!';
      completionCopy.textContent = 'You crossed every gap! Phase 3 is now unlocked.';
      phaseUnlockBadge.textContent = phase3Unlocked ? '🔓 Phase 3 unlocked!' : '🔓 Phase 3 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 2 complete — brilliant platforming!';
    } else if (currentPhase === 3) {
      phase4Unlocked = localStorage.getItem(SAVE_PHASE4_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE4_KEY, 'true');
      completionEyebrow.textContent = 'MASTERED THE CHALLENGE';
      completionTitle.textContent = 'Phase 3 complete!';
      completionCopy.textContent = 'You conquered every obstacle! Phase 4 is now unlocked.';
      phaseUnlockBadge.textContent = phase4Unlocked ? '🔓 Phase 4 unlocked!' : '🔓 Phase 4 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 3 complete — incredible endurance!';
    } else if (currentPhase === 4) {
      phase5Unlocked = localStorage.getItem(SAVE_PHASE5_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE5_KEY, 'true');
      completionEyebrow.textContent = 'TRAPS AND TRICKS MASTERED';
      completionTitle.textContent = 'Phase 4 complete!';
      completionCopy.textContent = 'You survived every trap and gap! Phase 5 is now unlocked.';
      phaseUnlockBadge.textContent = phase5Unlocked ? '🔓 Phase 5 unlocked!' : '🔓 Phase 5 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 4 complete — exceptional reflexes!';
    } else if (currentPhase === 5) {
      phase6Unlocked = localStorage.getItem(SAVE_PHASE6_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE6_KEY, 'true');
      completionEyebrow.textContent = 'ADVANCED PLATFORM MASTER';
      completionTitle.textContent = 'Phase 5 complete!';
      completionCopy.textContent = 'You conquered the fastest obstacles and widest gaps! Phase 6 is now unlocked.';
      phaseUnlockBadge.textContent = phase6Unlocked ? '🔓 Phase 6 unlocked!' : '🔓 Phase 6 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 5 complete — extraordinary platforming!';
    } else if (currentPhase === 6) {
      phase7Unlocked = localStorage.getItem(SAVE_PHASE7_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE7_KEY, 'true');
      completionEyebrow.textContent = 'THE VANISHING COURSE CONQUERED';
      completionTitle.textContent = 'Phase 6 complete!';
      completionCopy.textContent = 'You beat the disappearing platforms! Phase 7 is now unlocked.';
      phaseUnlockBadge.textContent = phase7Unlocked ? '🔓 Phase 7 unlocked!' : '🔓 Phase 7 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 6 complete — perfectly timed!';
    } else if (currentPhase === 7) {
      level2Unlocked = localStorage.getItem(SAVE_LEVEL2_KEY) !== 'true';
      localStorage.setItem(SAVE_LEVEL2_KEY, 'true');
      completionEyebrow.textContent = 'FINAL CHALLENGE CONQUERED';
      completionTitle.textContent = 'Level 1 completed!';
      completionCopy.textContent = 'You mastered Phase 7! Level 2 is now unlocked.';
      phaseUnlockBadge.textContent = level2Unlocked ? '🔓 Level 2 unlocked!' : '🔓 Level 2 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 7 complete — champion status achieved!';
    } else if (currentPhase === 8) {
      phase9Unlocked = localStorage.getItem(SAVE_PHASE9_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE9_KEY, 'true');
      completionEyebrow.textContent = 'LEVEL 2, PHASE 8 CLEARED';
      completionTitle.textContent = 'Phase 8 complete!';
      completionCopy.textContent = 'You mastered the moving platforms! Phase 9 is now unlocked.';
      phaseUnlockBadge.textContent = phase9Unlocked ? '🔓 Phase 9 unlocked!' : '🔓 Phase 9 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 8 complete — future-proof reflexes!';
    } else if (currentPhase === 9) {
      phase10Unlocked = localStorage.getItem(SAVE_PHASE10_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE10_KEY, 'true');
      completionEyebrow.textContent = 'LASER GRID CONQUERED';
      completionTitle.textContent = 'Phase 9 complete!';
      completionCopy.textContent = 'You crossed the laser grid! Phase 10 is now unlocked.';
      phaseUnlockBadge.textContent = phase10Unlocked ? '🔓 Phase 10 unlocked!' : '🔓 Phase 10 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 9 complete — mission accomplished!';
    } else if (currentPhase === 10) {
      phase11Unlocked = localStorage.getItem(SAVE_PHASE11_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE11_KEY, 'true');
      completionEyebrow.textContent = 'NEON GAUNTLET CONQUERED';
      completionTitle.textContent = 'Phase 10 complete!';
      completionCopy.textContent = 'You outmaneuvered the security bots! Phase 11 is now unlocked.';
      phaseUnlockBadge.textContent = phase11Unlocked ? '🔓 Phase 11 unlocked!' : '🔓 Phase 11 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 10 complete — mission accomplished!';
    } else if (currentPhase === 11) {
      phase12Unlocked = localStorage.getItem(SAVE_PHASE12_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE12_KEY, 'true');
      completionEyebrow.textContent = 'SECURITY NETWORK BREACHED';
      completionTitle.textContent = 'Phase 11 complete!';
      completionCopy.textContent = 'You unlocked every security door! Phase 12 is now unlocked.';
      phaseUnlockBadge.textContent = phase12Unlocked ? '🔓 Phase 12 unlocked!' : '🔓 Phase 12 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 11 complete — access granted!';
    } else if (currentPhase === 12) {
      phase13Unlocked = localStorage.getItem(SAVE_PHASE13_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE13_KEY, 'true');
      completionEyebrow.textContent = 'ELECTRIC GRID CONQUERED';
      completionTitle.textContent = 'Phase 12 complete!';
      completionCopy.textContent = 'You survived the electric gauntlet! Phase 13 is now unlocked.';
      phaseUnlockBadge.textContent = phase13Unlocked ? '🔓 Phase 13 unlocked!' : '🔓 Phase 13 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 12 complete — grid deactivated!';
    } else if (currentPhase === 13) {
      phase14Unlocked = localStorage.getItem(SAVE_PHASE14_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE14_KEY, 'true');
      completionEyebrow.textContent = 'TELEPORTATION NETWORK MASTERED';
      completionTitle.textContent = 'Phase 13 complete!';
      completionCopy.textContent = 'You navigated the portal network! Phase 14 is now unlocked.';
      phaseUnlockBadge.textContent = phase14Unlocked ? '🔓 Phase 14 unlocked!' : '🔓 Phase 14 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 13 complete — portals stabilized!';
    } else if (currentPhase === 14) {
      phase15Unlocked = localStorage.getItem(SAVE_PHASE15_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE15_KEY, 'true');
      completionEyebrow.textContent = 'GRAVITY GAUNTLET CONQUERED';
      completionTitle.textContent = 'Phase 14 complete!';
      completionCopy.textContent = 'You mastered both gravity fields! Phase 15 is now unlocked.';
      phaseUnlockBadge.textContent = phase15Unlocked ? '🔓 Phase 15 unlocked!' : '🔓 Phase 15 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 14 complete — gravity stabilized!';
    } else if (currentPhase === 15) {
      phase16Unlocked = localStorage.getItem(SAVE_PHASE16_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE16_KEY, 'true');
      completionEyebrow.textContent = 'FROST FRONTIER CONQUERED';
      completionTitle.textContent = 'Phase 15 complete!';
      completionCopy.textContent = 'You crossed the frozen course! Phase 16 is now unlocked.';
      phaseUnlockBadge.textContent = phase16Unlocked ? '🔓 Phase 16 unlocked!' : '🔓 Phase 16 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 15 complete — the ice has thawed!';
    } else if (currentPhase === 16) {
      phase17Unlocked = localStorage.getItem(SAVE_PHASE17_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE17_KEY, 'true');
      completionEyebrow.textContent = 'FIRESTORM FRONTIER CONQUERED';
      completionTitle.textContent = 'Phase 16 complete!';
      completionCopy.textContent = 'You outran the rising lava and mastered the fire course! Phase 17 is now unlocked.';
      phaseUnlockBadge.textContent = phase17Unlocked ? '🔓 Phase 17 unlocked!' : '🔓 Phase 17 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 16 complete — the lava falls back!';
    } else if (currentPhase === 17) {
      phase18Unlocked = localStorage.getItem(SAVE_PHASE18_KEY) !== 'true';
      localStorage.setItem(SAVE_PHASE18_KEY, 'true');
      completionEyebrow.textContent = 'WIND GAUNTLET CONQUERED';
      completionTitle.textContent = 'Phase 17 complete!';
      completionCopy.textContent = 'You mastered the gusts and crossed the skyway! Phase 18 is now unlocked.';
      phaseUnlockBadge.textContent = phase18Unlocked ? '🔓 Phase 18 unlocked!' : '🔓 Phase 18 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 17 complete — the skies are clear!';
    } else if (currentPhase === 18) {
      phase19Unlocked = true;
      localStorage.setItem(SAVE_PHASE19_KEY, 'true');
      completionEyebrow.textContent = 'TIDAL GAUNTLET CONQUERED';
      completionTitle.textContent = 'Phase 18 complete!';
      completionCopy.textContent = 'You mastered the changing currents and underwater course! Phase 19 is now unlocked.';
      phaseUnlockBadge.textContent = phase19Unlocked ? '🔓 Phase 19 unlocked!' : '🔓 Phase 19 unlocked';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 18 complete — the ocean path is clear!';
    } else if (currentPhase === 19) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE20_KEY) === 'true';
      phase20Unlocked = true;
      localStorage.setItem(SAVE_PHASE20_KEY, 'true');
      completionEyebrow.textContent = 'SHADOW GAUNTLET CONQUERED';
      completionTitle.textContent = 'Phase 19 complete!';
      completionCopy.textContent = 'You escaped the shadow course! Phase 20 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 20 already unlocked' : '🔓 Phase 20 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 19 complete — the shadows have cleared!';
    } else if (currentPhase === 20) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE21_KEY) === 'true';
      phase21Unlocked = true;
      localStorage.setItem(SAVE_PHASE21_KEY, 'true');
      completionEyebrow.textContent = 'MAGNETIC GAUNTLET CONQUERED';
      completionTitle.textContent = 'Phase 20 complete!';
      completionCopy.textContent = 'You mastered the magnetic course! Phase 21 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 21 already unlocked' : '🔓 Phase 21 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 20 complete — the magnetic field is stable!';
    } else if (currentPhase === 21) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE22_KEY) === 'true';
      phase22Unlocked = true;
      localStorage.setItem(SAVE_PHASE22_KEY, 'true');
      completionEyebrow.textContent = 'ORBITAL GAUNTLET CONQUERED';
      completionTitle.textContent = 'Phase 21 complete!';
      completionCopy.textContent = 'You crossed the space course! Phase 22 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 22 already unlocked' : '🔓 Phase 22 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 21 complete — mission accomplished!';
    } else if (currentPhase === 22) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE23_KEY) === 'true';
      phase23Unlocked = true;
      localStorage.setItem(SAVE_PHASE23_KEY, 'true');
      completionEyebrow.textContent = 'ROCKET LAUNCH CONQUERED';
      completionTitle.textContent = 'Phase 22 complete!';
      completionCopy.textContent = 'You launched across the rocket course! Phase 23 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 23 already unlocked' : '🔓 Phase 23 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 22 complete — the launch sequence is complete!';
    } else if (currentPhase === 23) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE24_KEY) === 'true';
      phase24Unlocked = true;
      localStorage.setItem(SAVE_PHASE24_KEY, 'true');
      completionEyebrow.textContent = 'GRAVITY CURRENT CONQUERED';
      completionTitle.textContent = 'Phase 23 complete!';
      completionCopy.textContent = 'You mastered the changing gravity current! Phase 24 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 24 already unlocked' : '🔓 Phase 24 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 23 complete — the gravity current is stable!';
    } else if (currentPhase === 24) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE25_KEY) === 'true';
      phase25Unlocked = true;
      localStorage.setItem(SAVE_PHASE25_KEY, 'true');
      completionEyebrow.textContent = 'EVENT HORIZON ESCAPED';
      completionTitle.textContent = 'Phase 24 complete!';
      completionCopy.textContent = 'You escaped the black-hole corridor! Phase 25 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 25 already unlocked' : '🔓 Phase 25 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 24 complete — the event horizon is behind you!';
    } else if (currentPhase === 25) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE26_KEY) === 'true';
      phase26Unlocked = true;
      localStorage.setItem(SAVE_PHASE26_KEY, 'true');
      completionEyebrow.textContent = 'STATION CORE CLEARED';
      completionTitle.textContent = 'Phase 25 complete!';
      completionCopy.textContent = 'You conquered the station gauntlet! Phase 26 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 26 already unlocked' : '🔓 Phase 26 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 25 complete — station systems secured!';
    } else if (currentPhase === 26) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE27_KEY) === 'true';
      phase27Unlocked = true;
      localStorage.setItem(SAVE_PHASE27_KEY, 'true');
      completionEyebrow.textContent = 'METEOR STORM SURVIVED';
      completionTitle.textContent = 'Phase 26 complete!';
      completionCopy.textContent = 'You crossed the meteor storm! Phase 27 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 27 already unlocked' : '🔓 Phase 27 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 26 complete — the meteor storm has passed!';
    } else if (currentPhase === 27) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE28_KEY) === 'true';
      phase28Unlocked = true;
      localStorage.setItem(SAVE_PHASE28_KEY, 'true');
      completionEyebrow.textContent = 'ALIEN FRONTIER CONQUERED';
      completionTitle.textContent = 'Phase 27 complete!';
      completionCopy.textContent = 'You crossed the alien frontier! Phase 28 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 28 already unlocked' : '🔓 Phase 28 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 27 complete — the alien frontier is safe!';
    } else if (currentPhase === 28) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE29_KEY) === 'true';
      phase29Unlocked = true;
      localStorage.setItem(SAVE_PHASE29_KEY, 'true');
      completionEyebrow.textContent = 'CYBER CITY CLEARED';
      completionTitle.textContent = 'Phase 28 complete!';
      completionCopy.textContent = 'You conquered the neon cyber city! Phase 29 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 29 already unlocked' : '🔓 Phase 29 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 28 complete — the cyber grid is secure!';
    } else if (currentPhase === 29) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE30_KEY) === 'true';
      phase30Unlocked = true;
      localStorage.setItem(SAVE_PHASE30_KEY, 'true');
      completionEyebrow.textContent = 'HOLOGRAM GRID CLEARED';
      completionTitle.textContent = 'Phase 29 complete!';
      completionCopy.textContent = 'You crossed the hologram grid! Phase 30 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 30 already unlocked' : '🔓 Phase 30 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 29 complete — the hologram grid is stable!';
    } else if (currentPhase === 30) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE31_KEY) === 'true';
      phase31Unlocked = true;
      localStorage.setItem(SAVE_PHASE31_KEY, 'true');
      completionEyebrow.textContent = 'ROBOT NETWORK CLEARED';
      completionTitle.textContent = 'Phase 30 complete!';
      completionCopy.textContent = 'You broke through the robot network! Phase 31 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 31 already unlocked' : '🔓 Phase 31 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 30 complete — the robot network is offline!';
    } else if (currentPhase === 31) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE32_KEY) === 'true';
      phase32Unlocked = true;
      localStorage.setItem(SAVE_PHASE32_KEY, 'true');
      completionEyebrow.textContent = 'DIGITAL MAZE CLEARED';
      completionTitle.textContent = 'Phase 31 complete!';
      completionCopy.textContent = 'You decoded the digital maze! Phase 32 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 32 already unlocked' : '🔓 Phase 32 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 31 complete — the maze is decoded!';
    } else if (currentPhase === 32) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE33_KEY) === 'true';
      phase33Unlocked = true;
      localStorage.setItem(SAVE_PHASE33_KEY, 'true');
      completionEyebrow.textContent = 'LASER GRID CLEARED';
      completionTitle.textContent = 'Phase 32 complete!';
      completionCopy.textContent = 'You crossed the laser grid! Phase 33 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 33 already unlocked' : '🔓 Phase 33 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 32 complete — the laser grid is stable!';
    } else if (currentPhase === 33) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE34_KEY) === 'true';
      phase34Unlocked = true;
      localStorage.setItem(SAVE_PHASE34_KEY, 'true');
      completionEyebrow.textContent = 'ROBOT OVERLORD DEFEATED';
      completionTitle.textContent = 'Phase 33 complete!';
      completionCopy.textContent = 'You defeated the robot overlord! Phase 34 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 34 already unlocked' : '🔓 Phase 34 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 33 complete — the ultimate machine is down!';
    } else if (currentPhase === 34) {
      const alreadyUnlocked = localStorage.getItem(SAVE_PHASE35_KEY) === 'true';
      phase35Unlocked = true;
      localStorage.setItem(SAVE_PHASE35_KEY, 'true');
      completionEyebrow.textContent = 'FINAL ESCAPE COMPLETE';
      completionTitle.textContent = 'Phase 34 complete!';
      completionCopy.textContent = 'You escaped the final sector! Phase 35 is now unlocked.';
      phaseUnlockBadge.textContent = alreadyUnlocked ? '🔓 Phase 35 already unlocked' : '🔓 Phase 35 unlocked!';
      gameMessage.innerHTML = '<span class="message-dot"></span> Phase 34 complete — the escape corridor is clear!';
    } else {
      gameCompleted = true;
      localStorage.setItem(SAVE_GAME_COMPLETE_KEY, 'true');
      completionEyebrow.textContent = 'GAME COMPLETED — CONGRATULATIONS!';
      completionTitle.textContent = 'Grand victory!';
      completionCopy.textContent = 'You cleared all 35 phases and defeated the final overlord. The complete game is now unlocked!';
      phaseUnlockBadge.textContent = '🏆 All 35 phases completed';
      gameMessage.innerHTML = '<span class="message-dot"></span> Game completed — congratulations!';
    }
    finalTime.textContent = formatTime(elapsed);
    finalScore.textContent = String(score).padStart(4, '0');
    completionCard.hidden = false;
    canvasTip.style.display = 'none';
    updatePhaseNavigation();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function drawCloud(x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(255,255,255,.68)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 38, 13, 0, 0, Math.PI * 2);
    ctx.ellipse(-17, 7, 19, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(5, 0, 23, 23, 0, 0, Math.PI * 2);
    ctx.ellipse(25, 9, 18, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBackground() {
    const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    if (currentPhase === 35) {
      sky.addColorStop(0, '#18040a');
      sky.addColorStop(.52, '#4a1224');
      sky.addColorStop(1, '#8a2f38');
    } else if (currentPhase === 34) {
      sky.addColorStop(0, '#11040b');
      sky.addColorStop(.52, '#32131e');
      sky.addColorStop(1, '#76252c');
    } else if (currentPhase === 33) {
      sky.addColorStop(0, '#16050b');
      sky.addColorStop(.52, '#3a1120');
      sky.addColorStop(1, '#741f35');
    } else if (currentPhase === 32) {
      sky.addColorStop(0, '#14040e');
      sky.addColorStop(.52, '#3c1028');
      sky.addColorStop(1, '#6f293d');
    } else if (currentPhase === 31) {
      sky.addColorStop(0, '#050817');
      sky.addColorStop(.52, '#141b3a');
      sky.addColorStop(1, '#30235c');
    } else if (currentPhase === 30) {
      sky.addColorStop(0, '#020c12');
      sky.addColorStop(.52, '#0b2930');
      sky.addColorStop(1, '#1c4c56');
    } else if (currentPhase === 29) {
      sky.addColorStop(0, '#09051e');
      sky.addColorStop(.52, '#22124a');
      sky.addColorStop(1, '#34356f');
    } else if (currentPhase === 28) {
      sky.addColorStop(0, '#02050f');
      sky.addColorStop(.52, '#0a1832');
      sky.addColorStop(1, '#35164f');
    } else if (currentPhase === 27) {
      sky.addColorStop(0, '#071a26');
      sky.addColorStop(.52, '#174b55');
      sky.addColorStop(1, '#4f8f62');
    } else if (currentPhase === 26) {
      sky.addColorStop(0, '#08020d');
      sky.addColorStop(.52, '#351326');
      sky.addColorStop(1, '#7a2832');
    } else if (currentPhase === 25) {
      sky.addColorStop(0, '#020814');
      sky.addColorStop(.52, '#071829');
      sky.addColorStop(1, '#163a55');
    } else if (currentPhase === 24) {
      sky.addColorStop(0, '#020208');
      sky.addColorStop(.55, '#10091f');
      sky.addColorStop(1, '#291642');
    } else if (currentPhase === 22) {
      sky.addColorStop(0, '#080715');
      sky.addColorStop(.52, '#271432');
      sky.addColorStop(1, '#6b2942');
    } else if (currentPhase === 21 || currentPhase === 23) {
      sky.addColorStop(0, '#050713');
      sky.addColorStop(.52, '#101632');
      sky.addColorStop(1, '#29234c');
    } else if (currentPhase === 20) {
      sky.addColorStop(0, '#050b19');
      sky.addColorStop(.52, '#102440');
      sky.addColorStop(1, '#17445a');
    } else if (currentPhase === 19) {
      sky.addColorStop(0, '#080714');
      sky.addColorStop(.52, '#1b1234');
      sky.addColorStop(1, '#39204f');
    } else if (currentPhase === 18) {
      sky.addColorStop(0, '#062b48');
      sky.addColorStop(.52, '#087e9d');
      sky.addColorStop(1, '#a0f1df');
    } else if (currentPhase === 17) {
      sky.addColorStop(0, '#07182c');
      sky.addColorStop(.52, '#174867');
      sky.addColorStop(1, '#a8e8e8');
    } else if (currentPhase === 16) {
      sky.addColorStop(0, '#170817');
      sky.addColorStop(.52, '#71232b');
      sky.addColorStop(1, '#f17332');
    } else if (currentPhase === 15) {
      sky.addColorStop(0, '#07182e');
      sky.addColorStop(.5, '#174b70');
      sky.addColorStop(1, '#b7e8f4');
    } else if (currentPhase === 14) {
      sky.addColorStop(0, '#08162d');
      sky.addColorStop(.48, '#17265a');
      sky.addColorStop(1, '#3f2a72');
    } else if (currentPhase === 13) {
      sky.addColorStop(0, '#090b2b');
      sky.addColorStop(.5, '#25134e');
      sky.addColorStop(1, '#14536b');
    } else if (currentPhase === 12) {
      sky.addColorStop(0, '#050d27');
      sky.addColorStop(.52, '#102c54');
      sky.addColorStop(1, '#13465c');
    } else if (currentPhase === 11) {
      sky.addColorStop(0, '#090d25');
      sky.addColorStop(.52, '#201345');
      sky.addColorStop(1, '#183e62');
    } else if (currentPhase === 10) {
      sky.addColorStop(0, '#071326');
      sky.addColorStop(.55, '#102c50');
      sky.addColorStop(1, '#17496a');
    } else if (currentPhase === 2) {
      sky.addColorStop(0, '#7169c8');
      sky.addColorStop(.55, '#f0a3bc');
      sky.addColorStop(1, '#ffe2a1');
    } else if (currentPhase === 3) {
      sky.addColorStop(0, '#4a90e2');
      sky.addColorStop(.55, '#50e3c2');
      sky.addColorStop(1, '#f5a623');
    } else if (currentPhase === 4) {
      sky.addColorStop(0, '#9b5de5');
      sky.addColorStop(.55, '#ff7eb3');
      sky.addColorStop(1, '#ffd166');
    } else if (currentPhase === 6) {
      sky.addColorStop(0, '#143642');
      sky.addColorStop(.52, '#0f8b8d');
      sky.addColorStop(1, '#f2a65a');
    } else if (currentPhase === 7) {
      sky.addColorStop(0, '#25205d');
      sky.addColorStop(.48, '#d64b83');
      sky.addColorStop(1, '#ffb84d');
    } else if (currentPhase === 8) {
      sky.addColorStop(0, '#071629');
      sky.addColorStop(.52, '#123e67');
      sky.addColorStop(1, '#226f83');
    } else if (currentPhase === 9) {
      sky.addColorStop(0, '#100b2e');
      sky.addColorStop(.48, '#481c55');
      sky.addColorStop(1, '#b83262');
    } else if (currentPhase === 5) {
      sky.addColorStop(0, '#16213e');
      sky.addColorStop(.55, '#e94560');
      sky.addColorStop(1, '#f6bd60');
    } else {
      sky.addColorStop(0, '#61c5ed');
      sky.addColorStop(.65, '#b8eced');
      sky.addColorStop(1, '#e8f4c2');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    if (currentPhase === 8) {
      ctx.save();
      ctx.strokeStyle = 'rgba(63, 225, 238, .12)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .2) % 72); x < VIEW_W; x += 72) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 390); ctx.stroke();
      }
      for (let y = 44; y < 390; y += 44) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(178, 246, 255, .72)';
      for (let i = 0; i < 38; i++) {
        const starX = (i * 197 - cameraX * .12) % (VIEW_W + 30);
        const starY = 24 + (i * 67) % 300;
        ctx.fillRect(starX < 0 ? starX + VIEW_W + 30 : starX, starY, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
      }
      ctx.restore();
    }
    if (currentPhase === 9) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 49, 117, .13)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .24) % 54); x < VIEW_W; x += 54) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VIEW_H); ctx.stroke();
      }
      for (let y = 30; y < VIEW_H; y += 54) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255, 78, 140, .62)';
      for (let i = 0; i < 32; i++) {
        const x = (i * 223 - cameraX * .16) % (VIEW_W + 36);
        const y = 18 + (i * 83) % 330;
        ctx.fillRect(x < 0 ? x + VIEW_W + 36 : x, y, i % 4 === 0 ? 3 : 1, i % 4 === 0 ? 3 : 1);
      }
      ctx.restore();
    }
    if (currentPhase === 10) {
      ctx.save();
      ctx.strokeStyle = 'rgba(58, 232, 247, .12)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .22) % 48); x < VIEW_W; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VIEW_H); ctx.stroke();
      }
      for (let y = 24; y < VIEW_H; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(104, 249, 255, .72)';
      for (let i = 0; i < 38; i++) {
        const x = (i * 193 - cameraX * .13) % (VIEW_W + 28);
        const y = 20 + (i * 71) % 320;
        ctx.fillRect(x < 0 ? x + VIEW_W + 28 : x, y, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
      }
      ctx.restore();
    }
    if (currentPhase === 12) {
      ctx.save();
      ctx.strokeStyle = 'rgba(63, 247, 255, .16)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .27) % 36); x < VIEW_W; x += 36) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VIEW_H); ctx.stroke();
      }
      for (let y = 24; y < VIEW_H; y += 36) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke();
      }
      const pulseY = 70 + ((now * 68) % 350);
      ctx.fillStyle = 'rgba(65, 244, 255, .12)';
      ctx.fillRect(0, pulseY, VIEW_W, 3);
      ctx.restore();
    }
    if (currentPhase === 14) {
      ctx.save();
      ctx.strokeStyle = 'rgba(126, 228, 255, .13)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .22) % 52); x < VIEW_W; x += 52) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 430); ctx.stroke();
      }
      for (let y = 24; y < 430; y += 52) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke();
      }
      const fieldY = 125 + Math.sin(now * 1.4) * 70;
      ctx.fillStyle = 'rgba(155, 103, 255, .11)';
      ctx.fillRect(0, fieldY, VIEW_W, 32);
      ctx.restore();
    }
    if (currentPhase === 15) {
      ctx.save();
      ctx.fillStyle = 'rgba(230, 250, 255, .76)';
      for (let i = 0; i < 54; i++) {
        const x = (i * 197 - cameraX * .16 + Math.sin(now + i) * 12) % (VIEW_W + 20);
        const y = (i * 83 + now * (28 + i % 4 * 8)) % (VIEW_H - 70);
        ctx.beginPath();
        ctx.arc(x < 0 ? x + VIEW_W + 20 : x, y, i % 7 === 0 ? 2 : 1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (currentPhase === 16) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 115, 39, .14)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .24) % 46); x < VIEW_W; x += 46) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 430); ctx.stroke();
      }
      for (let y = 24; y < 430; y += 46) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke();
      }
      for (let i = 0; i < 32; i++) {
        const x = (i * 181 - cameraX * .18) % (VIEW_W + 24);
        const y = (i * 73 + now * (18 + i % 4 * 5)) % (VIEW_H - 100);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 215, 125, .8)' : 'rgba(255, 111, 44, .7)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 24 : x, y, i % 5 === 0 ? 3 : 2, i % 5 === 0 ? 3 : 2);
      }
      ctx.restore();
    }
    if (currentPhase === 17) {
      ctx.save();
      ctx.strokeStyle = 'rgba(190, 250, 255, .26)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 17; i++) {
        const x = (i * 137 + now * (52 + i % 4 * 13)) % (VIEW_W + 100) - 50;
        const y = 28 + (i * 67) % 380;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x + 24, y - 9, x + 48, y + 9, x + 72, y);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (currentPhase === 18) {
      ctx.save();
      ctx.strokeStyle = 'rgba(177, 251, 255, .16)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .2) % 58); x < VIEW_W; x += 58) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VIEW_H); ctx.stroke();
      }
      for (let i = 0; i < 32; i++) {
        const x = (i * 197 - cameraX * .14) % (VIEW_W + 24);
        const y = 24 + (i * 73) % 300;
        ctx.fillStyle = i % 2 ? 'rgba(181, 249, 246, .62)' : 'rgba(80, 224, 232, .7)';
        ctx.beginPath();
        ctx.arc(x < 0 ? x + VIEW_W + 24 : x, y, i % 5 === 0 ? 2 : 1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (currentPhase === 13) {
      ctx.save();
      ctx.strokeStyle = 'rgba(86, 230, 255, .15)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .24) % 46); x < VIEW_W; x += 46) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 430); ctx.stroke();
      }
      for (let y = 22; y < 430; y += 46) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke();
      }
      for (let i = 0; i < 22; i++) {
        const x = (i * 97 - cameraX * .13) % (VIEW_W + 20);
        const y = 30 + (i * 71) % 320;
        ctx.fillStyle = i % 2 ? 'rgba(70, 241, 255, .72)' : 'rgba(202, 111, 255, .68)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, 2, 2);
      }
      ctx.restore();
    }
    if (currentPhase === 11) {
      ctx.save();
      ctx.strokeStyle = 'rgba(177, 91, 255, .16)';
      ctx.lineWidth = 1;
      for (let x = -((cameraX * .25) % 42); x < VIEW_W; x += 42) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 420); ctx.stroke();
      }
      for (let y = 28; y < 420; y += 42) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke();
      }
      const scanY = 120 + ((now * 48) % 270);
      ctx.fillStyle = 'rgba(233, 70, 255, .1)';
      ctx.fillRect(0, scanY, VIEW_W, 3);
      ctx.restore();
    }

    if (currentPhase !== 20 && currentPhase !== 21 && currentPhase !== 22) {
      ctx.save();
      const sunX = 770 - cameraX * .05;
      ctx.fillStyle = currentPhase === 17 ? 'rgba(147, 239, 255, .23)' : (currentPhase === 16 ? 'rgba(255, 100, 34, .27)' : (currentPhase === 15 ? 'rgba(198, 244, 255, .25)' : (currentPhase === 14 ? 'rgba(139, 158, 255, .19)' : (currentPhase === 13 ? 'rgba(176, 97, 255, .19)' : (currentPhase === 12 ? 'rgba(63, 247, 255, .17)' : (currentPhase === 11 ? 'rgba(218, 91, 255, .16)' : (currentPhase === 10 ? 'rgba(54, 241, 255, .13)' : 'rgba(255, 238, 162, .22)')))))));
      ctx.beginPath(); ctx.arc(sunX, 100, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = currentPhase === 17 ? '#c5fbff' : (currentPhase === 16 ? '#ffc06a' : (currentPhase === 15 ? '#e5fbff' : (currentPhase === 14 ? '#a8c4ff' : (currentPhase === 13 ? '#c27bff' : (currentPhase === 12 ? '#65f5ff' : (currentPhase === 11 ? '#df76ff' : (currentPhase === 10 ? '#77f4ff' : '#ffe58d')))))));
      ctx.beginPath(); ctx.arc(sunX, 100, 37, 0, Math.PI * 2); ctx.fill();
      if (currentPhase !== 10 && currentPhase !== 11 && currentPhase !== 12 && currentPhase !== 13 && currentPhase !== 14 && currentPhase !== 15 && currentPhase !== 16 && currentPhase !== 17 && currentPhase !== 18) {
        drawCloud(165 - cameraX * .14 % 1100, 116, .8);
        drawCloud(520 - cameraX * .11 % 1250, 175, .58);
        drawCloud(925 - cameraX * .13 % 1400, 90, .72);
      }
      ctx.restore();
    }

    if (currentPhase !== 20 && currentPhase !== 21 && currentPhase !== 22) {
      ctx.save();
      ctx.translate(-(cameraX * .18 % 520), 0);
      for (let i = -1; i < 4; i++) {
        const x = i * 520;
        ctx.fillStyle = currentPhase === 17 ? '#28526b' : (currentPhase === 16 ? '#61252b' : (currentPhase === 15 ? '#214b6d' : (currentPhase === 14 ? '#203456' : (currentPhase === 13 ? '#282453' : (currentPhase === 12 ? '#123853' : (currentPhase === 11 ? '#1b2f58' : (currentPhase === 10 ? '#1a4260' : (currentPhase === 2 ? '#a79cdb' : (currentPhase === 6 ? '#579a9e' : (currentPhase === 7 ? '#bf78a9' : (currentPhase === 8 ? '#28678b' : (currentPhase === 9 ? '#61365f' : '#99d6d1'))))))))))));
        ctx.beginPath(); ctx.moveTo(x, 388); ctx.lineTo(x + 150, 200); ctx.lineTo(x + 310, 388); ctx.closePath(); ctx.fill();
        ctx.fillStyle = currentPhase === 17 ? '#4b8797' : (currentPhase === 16 ? '#a34032' : (currentPhase === 15 ? '#407594' : (currentPhase === 14 ? '#2d4b77' : (currentPhase === 13 ? '#42306c' : (currentPhase === 12 ? '#1c4f6a' : (currentPhase === 11 ? '#2b426c' : (currentPhase === 10 ? '#27627a' : (currentPhase === 2 ? '#c8a9d8' : (currentPhase === 6 ? '#78b7a5' : (currentPhase === 7 ? '#e8949d' : (currentPhase === 8 ? '#397b91' : (currentPhase === 9 ? '#853c73' : '#b6e4d7'))))))))))));
        ctx.beginPath(); ctx.moveTo(x + 190, 388); ctx.lineTo(x + 385, 235); ctx.lineTo(x + 540, 388); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.62)';
        ctx.beginPath(); ctx.moveTo(x + 150, 200); ctx.lineTo(x + 105, 258); ctx.lineTo(x + 171, 243); ctx.lineTo(x + 207, 269); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    if (currentPhase !== 20 && currentPhase !== 21 && currentPhase !== 22) {
      ctx.save();
      ctx.translate(-(cameraX * .32 % 620), 0);
      for (let i = -1; i < 3; i++) {
        const x = i * 620;
        ctx.fillStyle = currentPhase === 17 ? '#19384f' : (currentPhase === 16 ? '#361b25' : (currentPhase === 15 ? '#173a58' : (currentPhase === 14 ? '#182644' : (currentPhase === 13 ? '#1b183c' : (currentPhase === 12 ? '#0b2442' : (currentPhase === 11 ? '#171c3a' : (currentPhase === 10 ? '#12314f' : (currentPhase === 2 ? '#c77fa8' : (currentPhase === 6 ? '#e19a68' : (currentPhase === 7 ? '#e3637f' : (currentPhase === 8 ? '#1b536f' : (currentPhase === 9 ? '#391e54' : '#77c9a9'))))))))))));
        ctx.beginPath(); ctx.moveTo(x, 450); ctx.quadraticCurveTo(x + 170, 335, x + 330, 430); ctx.quadraticCurveTo(x + 475, 500, x + 630, 400); ctx.lineTo(x + 630, 480); ctx.lineTo(x, 480); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    if (currentPhase === 10 || currentPhase === 11 || currentPhase === 12 || currentPhase === 13 || currentPhase === 14 || currentPhase === 15 || currentPhase === 16 || currentPhase === 17) {
      ctx.save();
      ctx.translate(-(cameraX * (currentPhase === 17 ? .36 : (currentPhase === 16 ? .35 : (currentPhase === 15 ? .34 : (currentPhase === 14 ? .32 : (currentPhase === 13 ? .3 : (currentPhase === 12 ? .28 : (currentPhase === 11 ? .24 : .2))))))) % 280), 0);
      for (let i = -1; i < 6; i++) {
        const x = i * 280;
        ctx.fillStyle = currentPhase === 17 ? (i % 2 ? '#1c3e55' : '#285671') : (currentPhase === 16 ? (i % 2 ? '#44212a' : '#5e272b') : (currentPhase === 15 ? (i % 2 ? '#214c6d' : '#2c5e7d') : (currentPhase === 14 ? (i % 2 ? '#1c3150' : '#29325d') : (currentPhase === 13 ? (i % 2 ? '#221b48' : '#302057') : (currentPhase === 12 ? (i % 2 ? '#103a55' : '#16445d') : (currentPhase === 11 ? (i % 2 ? '#1c2045' : '#28204e') : (i % 2 ? '#132849' : '#182f52')))))));
        ctx.fillRect(x, 188 + (i % 3) * 28, 194, 240);
        ctx.fillStyle = currentPhase === 17 ? 'rgba(190, 247, 255, .72)' : (currentPhase === 16 ? 'rgba(255, 177, 80, .72)' : (currentPhase === 15 ? 'rgba(220, 248, 255, .72)' : (currentPhase === 14 ? 'rgba(145, 210, 255, .55)' : (currentPhase === 13 ? 'rgba(192, 112, 255, .58)' : (currentPhase === 12 ? 'rgba(67, 242, 255, .58)' : (currentPhase === 11 ? 'rgba(196, 103, 255, .5)' : 'rgba(62, 223, 239, .48)'))))));
        for (let wx = x + 17; wx < x + 182; wx += 31) {
          for (let wy = 206 + (i % 3) * 28; wy < 390; wy += 31) {
            if ((Math.floor(wx / 31) + Math.floor(wy / 31) + i) % 3 !== 0) ctx.fillRect(wx, wy, 8, 12);
          }
        }
        ctx.fillStyle = currentPhase === 17 ? '#8ceaff' : (currentPhase === 16 ? '#ff642d' : (currentPhase === 15 ? '#c7efff' : (currentPhase === 14 ? '#8bbdff' : (currentPhase === 13 ? '#c16aff' : (currentPhase === 12 ? '#42f7ff' : (currentPhase === 11 ? '#d34cff' : '#24d8e8'))))));
        ctx.fillRect(x + 24, 188 + (i % 3) * 28, 4, 240);
      }
      ctx.restore();
    }
    if (currentPhase === 19) {
      ctx.save();
      ctx.fillStyle = 'rgba(7, 4, 19, .68)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.fillStyle = 'rgba(187, 150, 255, .24)';
      ctx.beginPath();
      ctx.arc(770 - cameraX * .05, 100, 64, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d7c3ff';
      ctx.beginPath();
      ctx.arc(770 - cameraX * .05, 100, 37, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(9, 7, 22, .82)';
      for (let i = 0; i < 7; i++) {
        const x = i * 170 - (cameraX * .08 % 170);
        ctx.beginPath();
        ctx.moveTo(x - 70, 450);
        ctx.lineTo(x + 24, 238 + (i % 3) * 31);
        ctx.lineTo(x + 150, 450);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(220, 202, 255, .84)';
      for (let i = 0; i < 32; i++) {
        const x = (i * 197 - cameraX * .13) % (VIEW_W + 24);
        const y = 24 + (i * 79) % 340;
        ctx.fillRect(x < 0 ? x + VIEW_W + 24 : x, y, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
      }
      ctx.restore();
    }
    if (currentPhase === 35) {
      ctx.save();
      ctx.fillStyle = 'rgba(22, 5, 9, .72)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 78; index++) {
        const x = (index * 137 - cameraX * .08) % (VIEW_W + 20);
        const y = 18 + (index * 77) % 355;
        ctx.fillStyle = index % 10 === 0 ? 'rgba(255, 215, 122, .96)' : 'rgba(255, 128, 96, .66)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 10 === 0 ? 2 : 1, index % 10 === 0 ? 2 : 1);
      }
      ctx.restore();
    } else if (currentPhase === 34) {
      ctx.save();
      ctx.fillStyle = 'rgba(16, 4, 9, .68)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.strokeStyle = 'rgba(255, 112, 75, .24)';
      ctx.lineWidth = 2;
      for (let index = 0; index < 9; index++) {
        const x = index * 139 - (cameraX * .12 % 139);
        ctx.beginPath();
        ctx.moveTo(x, 390);
        ctx.lineTo(x + 66, 196 + index % 3 * 34);
        ctx.lineTo(x + 132, 390);
        ctx.stroke();
      }
      ctx.restore();
    } else if (currentPhase === 33) {
      ctx.save();
      ctx.fillStyle = 'rgba(20, 5, 10, .72)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.strokeStyle = 'rgba(255, 104, 75, .22)';
      ctx.lineWidth = 2;
      for (let index = 0; index < 8; index++) {
        const x = index * 148 - (cameraX * .1 % 148);
        ctx.beginPath();
        ctx.moveTo(x, 390);
        ctx.lineTo(x + 58, 188 + index % 3 * 34);
        ctx.lineTo(x + 128, 390);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255, 104, 75, .12)';
      ctx.beginPath();
      ctx.arc(760 - cameraX * .04, 132, 82, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (currentPhase === 32) {
      ctx.save();
      ctx.fillStyle = 'rgba(18, 3, 12, .58)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 72; index++) {
        const x = (index * 139 - cameraX * .08) % (VIEW_W + 20);
        const y = 18 + (index * 79) % 355;
        ctx.fillStyle = index % 9 === 0 ? 'rgba(255, 115, 151, .92)' : 'rgba(255, 195, 117, .62)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 9 === 0 ? 2 : 1, index % 9 === 0 ? 2 : 1);
      }
      ctx.strokeStyle = 'rgba(255, 77, 125, .19)';
      ctx.lineWidth = 2;
      for (let index = 0; index < 7; index++) {
        const x = index * 150 - (cameraX * .1 % 150);
        ctx.beginPath();
        ctx.moveTo(x, 390);
        ctx.lineTo(x + 74, 210 + index % 3 * 28);
        ctx.lineTo(x + 146, 390);
        ctx.stroke();
      }
      ctx.restore();
    } else if (currentPhase === 31) {
      ctx.save();
      ctx.fillStyle = 'rgba(5, 8, 28, .48)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.strokeStyle = 'rgba(117, 140, 255, .16)';
      ctx.lineWidth = 1;
      for (let x = -(cameraX * .09 % 54); x < VIEW_W; x += 54) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, VIEW_H);
        ctx.stroke();
      }
      for (let y = 30; y < VIEW_H; y += 54) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(VIEW_W, y);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(126, 111, 255, .14)';
      for (let index = 0; index < 10; index++) {
        const x = index * 112 - (cameraX * .12 % 112);
        const h = 58 + index % 4 * 24;
        ctx.fillRect(x, 380 - h, 44, h);
      }
      ctx.restore();
    } else if (currentPhase === 30) {
      ctx.save();
      ctx.fillStyle = 'rgba(2, 15, 18, .54)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 74; index++) {
        const x = (index * 139 - cameraX * .08) % (VIEW_W + 20);
        const y = 18 + (index * 75) % 355;
        ctx.fillStyle = index % 9 === 0 ? 'rgba(111, 248, 214, .92)' : 'rgba(111, 186, 255, .62)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 9 === 0 ? 2 : 1, index % 9 === 0 ? 2 : 1);
      }
      ctx.strokeStyle = 'rgba(82, 236, 204, .19)';
      ctx.lineWidth = 2;
      for (let index = 0; index < 7; index++) {
        const x = index * 152 - (cameraX * .1 % 152);
        ctx.beginPath();
        ctx.moveTo(x, 380);
        ctx.lineTo(x + 58, 190 + index % 3 * 28);
        ctx.lineTo(x + 124, 380);
        ctx.stroke();
      }
      ctx.restore();
    } else if (currentPhase === 29) {
      ctx.save();
      ctx.fillStyle = 'rgba(9, 5, 24, .48)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 76; index++) {
        const x = (index * 137 - cameraX * .08) % (VIEW_W + 20);
        const y = 18 + (index * 77) % 355;
        ctx.fillStyle = index % 9 === 0 ? 'rgba(112, 232, 255, .92)' : 'rgba(181, 157, 255, .64)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 9 === 0 ? 2 : 1, index % 9 === 0 ? 2 : 1);
      }
      ctx.strokeStyle = 'rgba(136, 129, 255, .22)';
      ctx.lineWidth = 1.5;
      for (let index = 0; index < 8; index++) {
        const x = index * 146 - (cameraX * .1 % 146);
        ctx.beginPath();
        ctx.moveTo(x, 65);
        ctx.lineTo(x + 86, 410);
        ctx.stroke();
      }
      ctx.restore();
    } else if (currentPhase === 28) {
      ctx.save();
      ctx.fillStyle = 'rgba(3, 7, 19, .58)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 74; index++) {
        const x = (index * 137 - cameraX * .08) % (VIEW_W + 20);
        const y = 18 + (index * 73) % 355;
        ctx.fillStyle = index % 9 === 0 ? 'rgba(93, 238, 255, .92)' : 'rgba(159, 125, 255, .64)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 9 === 0 ? 2 : 1, index % 9 === 0 ? 2 : 1);
      }
      ctx.strokeStyle = 'rgba(48, 221, 255, .18)';
      ctx.lineWidth = 2;
      for (let index = 0; index < 7; index++) {
        const x = index * 157 - (cameraX * .1 % 157);
        ctx.beginPath();
        ctx.moveTo(x, 380);
        ctx.lineTo(x + 45, 182 + index % 3 * 28);
        ctx.lineTo(x + 96, 380);
        ctx.stroke();
      }
      ctx.restore();
    } else if (currentPhase === 27) {
      ctx.save();
      ctx.fillStyle = 'rgba(5, 21, 22, .42)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 66; index++) {
        const x = (index * 143 - cameraX * .07) % (VIEW_W + 20);
        const y = 18 + (index * 77) % 355;
        ctx.fillStyle = index % 8 === 0 ? 'rgba(180, 255, 193, .9)' : 'rgba(122, 217, 209, .62)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 8 === 0 ? 2 : 1, index % 8 === 0 ? 2 : 1);
      }
      ctx.fillStyle = 'rgba(151, 255, 174, .12)';
      ctx.beginPath();
      ctx.arc(760 - cameraX * .04, 154, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#77d898';
      ctx.beginPath();
      ctx.arc(760 - cameraX * .04, 154, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (currentPhase === 26) {
      ctx.save();
      ctx.fillStyle = 'rgba(8, 2, 12, .64)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 76; index++) {
        const x = (index * 131 - cameraX * .08) % (VIEW_W + 20);
        const y = 18 + (index * 79) % 355;
        ctx.fillStyle = index % 9 === 0 ? 'rgba(255, 188, 115, .92)' : 'rgba(229, 195, 255, .64)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 9 === 0 ? 2 : 1, index % 9 === 0 ? 2 : 1);
      }
      ctx.strokeStyle = 'rgba(255, 105, 66, .22)';
      ctx.lineWidth = 2;
      for (let index = 0; index < 8; index++) {
        const x = index * 150 - (cameraX * .12 % 150);
        ctx.beginPath();
        ctx.moveTo(x, -20);
        ctx.lineTo(x + 72, 150 + index % 3 * 22);
        ctx.stroke();
      }
      ctx.restore();
    } else if (currentPhase === 25) {
      ctx.save();
      ctx.fillStyle = 'rgba(3, 10, 22, .5)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 64; index++) {
        const x = (index * 149 - cameraX * .07) % (VIEW_W + 20);
        const y = 18 + (index * 73) % 350;
        ctx.fillStyle = index % 8 === 0 ? 'rgba(115, 239, 255, .9)' : 'rgba(170, 201, 255, .62)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 8 === 0 ? 2 : 1, index % 8 === 0 ? 2 : 1);
      }
      ctx.strokeStyle = 'rgba(78, 226, 255, .18)';
      ctx.lineWidth = 2;
      for (let index = 0; index < 5; index++) {
        const cx = index * 230 - (cameraX * .09 % 230);
        ctx.beginPath();
        ctx.ellipse(cx, 145 + index % 2 * 48, 92, 34, -.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(80, 226, 255, .08)';
        ctx.beginPath();
        ctx.arc(cx, 145 + index % 2 * 48, 16, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (currentPhase === 24) {
      ctx.save();
      ctx.fillStyle = 'rgba(2, 2, 8, .72)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 72; index++) {
        const x = (index * 137 - cameraX * .08) % (VIEW_W + 20);
        const y = 18 + (index * 71) % 355;
        ctx.fillStyle = index % 7 === 0 ? 'rgba(214, 188, 255, .88)' : 'rgba(173, 155, 214, .58)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 20 : x, y, index % 7 === 0 ? 2 : 1, index % 7 === 0 ? 2 : 1);
      }
      ctx.restore();
    } else if (currentPhase === 22) {
      ctx.save();
      ctx.fillStyle = 'rgba(4, 5, 17, .42)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      for (let index = 0; index < 58; index++) {
        const x = (index * 151 - cameraX * .06) % (VIEW_W + 18);
        const y = 18 + (index * 83) % 350;
        ctx.fillStyle = index % 6 === 0 ? 'rgba(255, 207, 138, .82)' : 'rgba(231, 224, 255, .68)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 18 : x, y, index % 6 === 0 ? 2 : 1, index % 6 === 0 ? 2 : 1);
      }
      ctx.strokeStyle = 'rgba(255, 140, 88, .23)';
      ctx.lineWidth = 1;
      for (let index = 0; index < 7; index++) {
        const x = index * 188 - (cameraX * .12 % 188);
        ctx.beginPath();
        ctx.moveTo(x, 390);
        ctx.lineTo(x + 76, 238 + index % 3 * 24);
        ctx.lineTo(x + 166, 390);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255, 120, 65, .16)';
      ctx.beginPath();
      ctx.arc(760 - cameraX * .04, 154, 74, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffb978';
      ctx.beginPath();
      ctx.arc(760 - cameraX * .04, 154, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (currentPhase === 21) {
      ctx.save();
      const nebula = ctx.createRadialGradient(660 - cameraX * .035, 180, 8, 660 - cameraX * .035, 180, 230);
      nebula.addColorStop(0, 'rgba(103, 91, 190, .25)');
      nebula.addColorStop(1, 'rgba(51, 57, 123, 0)');
      ctx.fillStyle = nebula;
      ctx.fillRect(400 - cameraX * .035, 0, 520, 430);
      ctx.strokeStyle = 'rgba(162, 181, 255, .26)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(780 - cameraX * .035, 124, 66, 15, -.18, 0, Math.PI * 2);
      ctx.stroke();
      const planet = ctx.createRadialGradient(758 - cameraX * .035, 99, 8, 780 - cameraX * .035, 120, 60);
      planet.addColorStop(0, '#f2d8ff');
      planet.addColorStop(.35, '#a78be2');
      planet.addColorStop(1, '#3b3e84');
      ctx.fillStyle = planet;
      ctx.beginPath();
      ctx.arc(780 - cameraX * .035, 120, 46, 0, Math.PI * 2);
      ctx.fill();
      for (let index = 0; index < 70; index++) {
        const x = (index * 173 - cameraX * .07) % (VIEW_W + 18);
        const y = 16 + (index * 79) % 372;
        const twinkle = .42 + Math.sin(now * 2.2 + index) * .28;
        ctx.fillStyle = index % 5 === 0 ? `rgba(196, 209, 255, ${twinkle + .18})` : `rgba(222, 230, 255, ${twinkle})`;
        ctx.fillRect(x < 0 ? x + VIEW_W + 18 : x, y, index % 7 === 0 ? 2 : 1, index % 7 === 0 ? 2 : 1);
      }
      ctx.restore();
    }
    if (currentPhase === 20) {
      ctx.save();
      ctx.fillStyle = 'rgba(3, 10, 23, .72)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.strokeStyle = 'rgba(69, 202, 255, .13)';
      ctx.lineWidth = 1;
      for (let x = -(cameraX * .16 % 48); x < VIEW_W; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, VIEW_H);
        ctx.stroke();
      }
      for (let y = 28; y < VIEW_H; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(VIEW_W, y);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(7, 24, 43, .78)';
      ctx.strokeStyle = 'rgba(62, 201, 255, .26)';
      for (let i = 0; i < 9; i++) {
        const x = i * 126 - (cameraX * .1 % 126);
        const towerHeight = 48 + (i * 37) % 76;
        ctx.fillRect(x, 355 - towerHeight, 48, towerHeight);
        ctx.strokeRect(x + .5, 355 - towerHeight + .5, 47, towerHeight - 1);
        ctx.fillStyle = 'rgba(85, 220, 255, .34)';
        for (let lightY = 366 - towerHeight; lightY < 348; lightY += 17) {
          ctx.fillRect(x + 8, lightY, 4, 3);
          ctx.fillRect(x + 22, lightY, 4, 3);
          ctx.fillRect(x + 36, lightY, 4, 3);
        }
        ctx.fillStyle = 'rgba(7, 24, 43, .78)';
      }
      ctx.strokeStyle = 'rgba(83, 222, 255, .48)';
      ctx.beginPath();
      ctx.moveTo(0, 355);
      ctx.lineTo(VIEW_W, 355);
      ctx.stroke();
      for (let i = 0; i < 24; i++) {
        const x = (i * 181 - cameraX * .08) % (VIEW_W + 16);
        const y = 22 + (i * 73) % 310;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(105, 227, 255, .76)' : 'rgba(188, 205, 255, .58)';
        ctx.fillRect(x < 0 ? x + VIEW_W + 16 : x, y, i % 3 === 0 ? 2 : 1, i % 3 === 0 ? 2 : 1);
      }
      const glow = ctx.createRadialGradient(744 - cameraX * .035, 132, 8, 744 - cameraX * .035, 132, 156);
      glow.addColorStop(0, 'rgba(63, 206, 255, .2)');
      glow.addColorStop(1, 'rgba(63, 206, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(550 - cameraX * .035, 0, 388, 310);
      ctx.restore();
    }
  }

  function drawTerrain() {
    const challenge = currentPhase === 2;
    const disappearing = currentPhase === 6 || currentPhase === 7 || currentPhase === 8 || currentPhase === 9 || currentPhase === 10 || currentPhase === 11 || currentPhase === 12 || currentPhase === 13 || currentPhase === 14 || currentPhase === 15 || currentPhase === 16 || currentPhase === 19 || currentPhase === 20 || currentPhase === 22 || currentPhase === 23 || currentPhase === 24 || currentPhase === 25 || currentPhase === 26 || currentPhase === 27 || currentPhase === 28 || currentPhase === 29 || currentPhase === 30 || currentPhase === 31 || currentPhase === 32 || currentPhase === 33 || currentPhase === 34 || currentPhase === 35;
    if (activeLava) drawRisingLava(activeLava);
    for (const zone of activeGravityZones) {
      const x = zone.x - cameraX;
      if (x + zone.w < 0 || x > VIEW_W) continue;
      const color = zone.direction < 0 ? '#59eaff' : '#ffc969';
      ctx.save();
      ctx.fillStyle = zone.direction < 0 ? 'rgba(57, 224, 255, .09)' : 'rgba(255, 191, 89, .09)';
      ctx.fillRect(x, zone.y, zone.w, zone.h);
      ctx.strokeStyle = color;
      ctx.globalAlpha = .68 + Math.sin(now * 5 + zone.x) * .2;
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(x + 2, zone.y + 2, zone.w - 4, zone.h - 4);
      ctx.setLineDash([]);
      ctx.fillStyle = color;
      ctx.font = '800 8px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(zone.label, x + zone.w / 2, zone.y + 18);
      ctx.restore();
    }
    for (const zone of activeWindZones) drawWindZone(zone);
    for (const ceiling of activeCeilings) {
      const x = ceiling.x - cameraX;
      if (x + ceiling.w < -5 || x > VIEW_W + 5) continue;
      ctx.save();
      ctx.shadowColor = '#87caff';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#172d56';
      ctx.fillRect(x, ceiling.y, ceiling.w, ceiling.h);
      ctx.fillStyle = '#86cfff';
      ctx.fillRect(x, ceiling.y + ceiling.h - 4, ceiling.w, 4);
      ctx.fillStyle = 'rgba(205, 241, 255, .55)';
      for (let beamX = x + 24; beamX < x + ceiling.w; beamX += 70) {
        ctx.fillRect(beamX, ceiling.y + 5, 28, 3);
      }
      ctx.restore();
    }
    for (const section of activeGround) {
      const x = section.x - cameraX;
      if (x + section.w < -10 || x > VIEW_W + 10) continue;
      const groundColors = { 35:'#40151d', 34:'#35151b', 33:'#35101d', 32:'#30131f', 31:'#111636', 30:'#092327', 29:'#15103a', 28:'#081329', 27:'#173a32', 26:'#28121d', 25:'#071723', 24:'#120c20', 23:'#0b1026', 22:'#211128', 21:'#0c1027', 20:'#091629', 19:'#151026', 17:'#173a50', 16:'#321921', 15:'#163c5b', 14:'#142747', 13:'#181638', 12:'#0d1b3d', 11:'#17172f', 10:'#111d3a', 9:'#321b43', 8:'#102d48', 7:'#493d68', 6:'#375e5b', 2:'#805170' };
      ctx.fillStyle = groundColors[currentPhase] || '#8b5a47';
      ctx.fillRect(x, FLOOR_Y, section.w, VIEW_H - FLOOR_Y);
      const groundTopColors = { 22:'#713142', 21:'#394677', 20:'#155073', 19:'#9b6bd3', 17:'#38c4df', 16:'#f35626', 15:'#80d8f3', 14:'#6aaeff', 13:'#9a52f0', 12:'#26dff2', 11:'#c548ed', 10:'#1ee5ee', 9:'#ff357d', 8:'#3de3ee', 7:'#ff8b67', 6:'#8bd3a8', 2:'#e8799a' };
      ctx.fillStyle = groundTopColors[currentPhase] || '#5ab777';
      ctx.fillRect(x, FLOOR_Y, section.w, 12);
      const groundEdgeColors = { 22:'#ff9b5f', 21:'#c4ceff', 20:'#8beaff', 19:'#d8c1ff', 17:'#d5fbff', 16:'#ffc15a', 15:'#e9fbff', 14:'#c3e3ff', 13:'#e2c2ff', 12:'#a8fbff', 11:'#f5bcff', 10:'#a1ffff', 9:'#ffb3da', 8:'#a3f7ff', 7:'#ffc857', 6:'#c9f0a8', 2:'#ffb17c' };
      ctx.fillStyle = groundEdgeColors[currentPhase] || '#7ce093';
      ctx.fillRect(x, FLOOR_Y, section.w, 4);
      for (let tx = Math.ceil(section.x / 34) * 34; tx < section.x + section.w; tx += 34) {
        ctx.fillStyle = currentPhase === 22 ? (((tx / 34) | 0) % 2 ? 'rgba(255,170,92,.18)' : 'rgba(169,93,92,.16)') : (currentPhase === 21 ? (((tx / 34) | 0) % 2 ? 'rgba(156,174,255,.18)' : 'rgba(83,103,190,.18)') : (currentPhase === 20 ? (((tx / 34) | 0) % 2 ? 'rgba(75,215,255,.16)' : 'rgba(133,131,255,.13)') : (((tx / 34) | 0) % 2 ? 'rgba(255,223,151,.15)' : (challenge ? 'rgba(64,39,75,.18)' : 'rgba(37,76,71,.13)'))));
        ctx.fillRect(tx - cameraX, FLOOR_Y + 23, 18, 4);
        ctx.fillRect(tx - cameraX + 9, FLOOR_Y + 44, 13, 4);
      }
      if (currentPhase === 15 && section.slippery) {
        ctx.fillStyle = 'rgba(207, 247, 255, .6)';
        ctx.fillRect(x, FLOOR_Y + 12, section.w, 3);
        ctx.fillStyle = 'rgba(91, 207, 244, .35)';
        for (let shineX = x + 24; shineX < x + section.w; shineX += 86) {
          ctx.fillRect(shineX, FLOOR_Y + 30, 34, 3);
        }
      }
    }

    for (const zone of activeWaterZones) drawWaterZone(zone);

    for (const platform of activePlatforms) {
      const x = platform.x - cameraX;
      if (x + platform.w < -5 || x > VIEW_W + 5) continue;
      if (platform.used && platform.fade <= 0) continue;
      if (platform.hologram && !platform.visible) {
        ctx.save();
        ctx.globalAlpha = .18 + Math.sin(now * 7 + platform.pulsePhase) * .08;
        ctx.strokeStyle = '#9eafff';
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(x, platform.y, platform.w, platform.h);
        ctx.setLineDash([]);
        ctx.restore();
        continue;
      }
      ctx.save();
      const neonLevel = currentPhase === 8 || currentPhase === 9 || currentPhase === 10 || currentPhase === 11 || currentPhase === 12 || currentPhase === 13 || currentPhase === 14 || currentPhase === 15 || currentPhase === 16 || currentPhase === 17 || currentPhase === 18 || currentPhase === 19 || currentPhase === 20 || currentPhase === 21 || currentPhase === 22 || currentPhase === 25 || currentPhase === 26 || currentPhase === 27 || currentPhase === 28 || currentPhase === 29 || currentPhase === 30 || currentPhase === 31 || currentPhase === 32 || currentPhase === 33 || currentPhase === 34 || currentPhase === 35;
      if (platform.rotating) {
        ctx.translate(x + platform.w / 2, platform.y + platform.h / 2);
        ctx.rotate(platform.angle);
        ctx.translate(-x - platform.w / 2, -platform.y - platform.h / 2);
      }
      if (platform.invisible) {
        const distance = Math.abs(player.x + PLAYER_W / 2 - (platform.x + platform.w / 2));
        ctx.globalAlpha = distance < 210 ? .48 + Math.sin(now * 4 + platform.x) * .12 : .07;
        ctx.shadowColor = '#bb8dff';
        ctx.shadowBlur = distance < 210 ? 18 : 0;
        roundRect(x, platform.y, platform.w, platform.h, 6);
        ctx.fillStyle = 'rgba(180, 139, 255, .34)';
        ctx.fill();
        ctx.setLineDash([6, 5]);
        ctx.strokeStyle = '#d7bdff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.setLineDash([]);
        if (distance < 210) {
          ctx.fillStyle = '#eadbff';
          ctx.font = '700 8px "DM Sans", sans-serif';
          ctx.fillText('SHADOW STEP', x + 2, platform.y - 5);
        }
        ctx.restore();
        continue;
      }
      if (platform.used) ctx.globalAlpha = Math.min(1, platform.fade / (platform.disappearAfterLanding ? .24 : .18));
      if (platform.collapseTimer != null && platform.collapseTimer < .24 && Math.floor(now * 18) % 2 === 0) ctx.globalAlpha = .42;
      const magnetColor = platform.magnetPolarity === 'repel' ? '#ff6489' : '#55e8ff';
      if (currentPhase === 22 && platform.rocketBoost) {
        ctx.save();
        ctx.shadowColor = '#ff8a4d';
        ctx.shadowBlur = 18;
        ctx.fillStyle = `rgba(255, 104, 51, ${.42 + Math.sin(now * 8) * .18})`;
        ctx.beginPath();
        ctx.moveTo(x + platform.w * .28, platform.y + platform.h);
        ctx.lineTo(x + platform.w * .5, platform.y + platform.h + 23 + Math.sin(now * 12) * 4);
        ctx.lineTo(x + platform.w * .72, platform.y + platform.h);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      if (currentPhase === 21 && platform.floating) {
        ctx.strokeStyle = 'rgba(163, 183, 255, .64)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(x + platform.w / 2, platform.y + platform.h + 8, platform.w * .38, 5, Math.sin(now + platform.x) * .12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(211, 221, 255, .82)';
        ctx.fillRect(x + 12 + Math.sin(now * 1.3 + platform.phase) * 4, platform.y - 7, 2, 2);
      }
      if (currentPhase === 20 && platform.magnetPolarity) {
        const pulse = .65 + Math.sin(now * 4 + platform.x) * .12;
        ctx.strokeStyle = platform.magnetPolarity === 'repel' ? `rgba(255, 91, 131, ${pulse})` : `rgba(83, 225, 255, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x + platform.w / 2, platform.y + platform.h / 2, 22 + Math.sin(now * 3 + (platform.phase || 0)) * 3, now * 1.2, now * 1.2 + Math.PI * 1.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + platform.w / 2, platform.y + platform.h / 2, 30, -now * 1.1, -now * 1.1 + Math.PI * 1.25);
        ctx.stroke();
      }
      ctx.shadowColor = currentPhase === 22 && platform.rocketBoost ? '#ff7745' : (currentPhase === 21 && platform.floating ? '#a6b8ff' : (currentPhase === 20 && platform.magnetPolarity ? magnetColor : (neonLevel && platform.moving ? (currentPhase === 17 ? '#85f4ff' : (currentPhase === 16 ? '#ff642d' : (currentPhase === 9 ? '#ff4b9b' : '#49f4ff'))) : 'transparent')));
      ctx.shadowBlur = currentPhase === 22 && platform.rocketBoost ? 18 : (currentPhase === 21 && platform.floating ? 13 : (currentPhase === 20 && platform.magnetPolarity ? 16 : (neonLevel && platform.moving ? 14 : 0)));
      roundRect(x, platform.y, platform.w, platform.h, 7);
      let platformFill = '#eaa15f';
      if (currentPhase === 35) {
        platformFill = platform.temporary ? '#9a4051' : '#713a52';
      } else if (currentPhase === 34) {
        platformFill = platform.temporary ? '#93434d' : '#743546';
      } else if (currentPhase === 33) {
        platformFill = platform.temporary ? '#9b3d56' : '#703443';
      } else if (currentPhase === 32) {
        platformFill = platform.temporary ? '#8c3d58' : '#5f2f59';
      } else if (currentPhase === 31) {
        platformFill = platform.invisible ? '#4b3b91' : (platform.temporary ? '#5d54b3' : '#3e61a8');
      } else if (currentPhase === 30) {
        platformFill = platform.temporary ? '#2f7f79' : '#2f5f84';
      } else if (currentPhase === 29) {
        platformFill = platform.hologram ? '#6f65d4' : (platform.temporary ? '#4e54ae' : '#2f83a8');
      } else if (currentPhase === 28) {
        platformFill = platform.temporary ? '#2e7591' : (platform.elevator ? '#6d46aa' : '#1f9bb4');
      } else if (currentPhase === 27) {
        platformFill = platform.temporary ? '#5d9a6d' : '#377d73';
      } else if (currentPhase === 26) {
        platformFill = platform.temporary ? '#9a4b56' : '#6a354d';
      } else if (currentPhase === 25) {
        platformFill = platform.temporary ? '#3f6d96' : (platform.elevator ? '#5a52ae' : '#20a4b8');
      } else if (currentPhase === 23) {
        platformFill = platform.gravitySwitch ? '#b879dd' : (platform.temporary ? '#7458a8' : '#2f81a7');
      } else if (currentPhase === 22) {
        platformFill = platform.rocketBoost ? '#e7e1d8' : (platform.temporary ? '#834d61' : '#4c3a67');
      } else if (currentPhase === 21) {
        platformFill = platform.used ? '#aaa8c2' : (platform.temporary ? '#67578f' : '#36477f');
      } else if (currentPhase === 20) {
        platformFill = platform.used ? '#9e9eb6' : (platform.magnetPolarity === 'repel' ? '#7c324e' : (platform.temporary ? '#8c6b37' : '#155b7b'));
      } else if (platform.temporary) {
        const temporaryColors = { 17:'#65d7eb', 16:'#f76a30', 15:'#8bdff5', 14:'#91bdff', 13:'#a66bff', 12:'#45e8f4', 11:'#c577f5', 9:'#ff64a5', 10:'#54e8ff' };
        platformFill = platform.used ? '#fff1be' : (temporaryColors[currentPhase] || (neonLevel ? '#fa70bb' : (disappearing ? '#65d6c4' : '#ef7e8d')));
      } else if (neonLevel) {
        const movingColors = { 17:'#42c9df', 16:'#ffad3d', 9:'#ff3d8b' };
        const staticColors = { 17:'#468ca6', 16:'#cc4026', 9:'#9a56ee' };
        platformFill = platform.moving ? (movingColors[currentPhase] || '#43dce8') : (staticColors[currentPhase] || '#5d78ed');
      } else if (challenge) {
        platformFill = '#d68cd0';
      }
      ctx.fillStyle = platformFill;
      ctx.fill();
      roundRect(x, platform.y, platform.w, 8, 5);
      let platformTop = '#ffd083';
      if (currentPhase === 35) {
        platformTop = '#ffd166';
      } else if (currentPhase === 34) {
        platformTop = '#ff9a76';
      } else if (currentPhase === 33) {
        platformTop = '#ff9a76';
      } else if (currentPhase === 32) {
        platformTop = '#ff83a5';
      } else if (currentPhase === 31) {
        platformTop = '#a8b3ff';
      } else if (currentPhase === 30) {
        platformTop = '#91f8dc';
      } else if (currentPhase === 29) {
        platformTop = platform.hologram ? '#a9b9ff' : '#78eaff';
      } else if (currentPhase === 28) {
        platformTop = platform.elevator ? '#c7a8ff' : '#70efff';
      } else if (currentPhase === 27) {
        platformTop = '#b8ef73';
      } else if (currentPhase === 26) {
        platformTop = '#ffb079';
      } else if (currentPhase === 25) {
        platformTop = platform.elevator ? '#b9b5ff' : '#89efff';
      } else if (currentPhase === 23) {
        platformTop = platform.gravitySwitch ? '#e2b9ff' : '#9ee8ff';
      } else if (currentPhase === 22) {
        platformTop = platform.rocketBoost ? '#ff9a55' : '#ffc888';
      } else if (currentPhase === 21) {
        platformTop = '#cbd5ff';
      } else if (currentPhase === 20) {
        platformTop = platform.magnetPolarity === 'repel' ? '#ff9bb2' : '#9af3ff';
      } else if (platform.temporary) {
        const temporaryTopColors = { 17:'#d9fcff', 16:'#ffd16e', 15:'#e5fbff', 14:'#d5e8ff', 13:'#e2c8ff', 12:'#c8ffff', 11:'#f3d0ff', 10:'#c2ffff' };
        platformTop = temporaryTopColors[currentPhase] || (neonLevel ? '#ffd0f0' : (disappearing ? '#c9f0a8' : '#ffd07d'));
      } else if (neonLevel) {
        platformTop = { 17:'#b9f5ff', 16:'#ffbd58', 9:'#ffc3df' }[currentPhase] || '#a9fbff';
      } else if (challenge) {
        platformTop = '#f3b3e1';
      }
      ctx.fillStyle = platformTop;
      ctx.fill();
      ctx.fillStyle = currentPhase === 21 || currentPhase === 23 ? 'rgba(207,217,255,.5)' : (currentPhase === 20 ? 'rgba(148,239,255,.5)' : 'rgba(114,70,70,.28)');
      for (let px = x + 16; px < x + platform.w - 6; px += 24) ctx.fillRect(px, platform.y + 12, 9, 2);
      if (platform.temporary && !platform.used) {
        ctx.fillStyle = 'rgba(255,255,255,.82)';
        ctx.font = '700 9px "DM Sans", sans-serif';
        const label = platform.collapseTimer != null ? `${platform.collapseTimer.toFixed(1)}s` : (platform.disappearAfterLanding ? 'WAIT' : '1×');
        ctx.fillText(label, x + Math.max(4, platform.w - 31), platform.y - 5);
      }
      if (currentPhase === 20 && platform.magnetPolarity) {
        ctx.fillStyle = '#f2fbff';
        ctx.font = '800 7px "DM Sans", sans-serif';
        ctx.fillText(platform.magnetPolarity === 'attract' ? 'PULL' : 'PUSH', x + 3, platform.y + platform.h - 3);
      }
      if (currentPhase === 22 && platform.rocketBoost) {
        ctx.fillStyle = '#4f1832';
        ctx.font = '800 7px "DM Sans", sans-serif';
        ctx.fillText('LAUNCH', x + 4, platform.y + platform.h - 3);
      }
      if (currentPhase === 23 && platform.gravitySwitch) {
        ctx.fillStyle = '#f8efff';
        ctx.font = '800 7px "DM Sans", sans-serif';
        ctx.fillText(platform.switchLabel || 'GRAVITY', x + 4, platform.y + platform.h - 3);
      }
      ctx.restore();
    }

    for (const crate of activeCrates) {
      const x = crate.x - cameraX;
      if (x + crate.w < -5 || x > VIEW_W + 5) continue;
      roundRect(x, crate.y, crate.w, crate.h, 5);
      ctx.fillStyle = crate.color; ctx.fill();
      ctx.strokeStyle = 'rgba(104,63,59,.55)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 7, crate.y + 7); ctx.lineTo(x + crate.w - 7, crate.y + crate.h - 7); ctx.moveTo(x + crate.w - 7, crate.y + 7); ctx.lineTo(x + 7, crate.y + crate.h - 7); ctx.stroke();
      ctx.fillStyle = 'rgba(255,226,169,.45)'; ctx.fillRect(x + 7, crate.y + 7, crate.w - 14, 3);
    }

    for (const door of activeDoors) drawSecurityDoor(door);

    for (const spike of activeSpikes) {
      const x = spike.x - cameraX;
      if (x + spike.w < -5 || x > VIEW_W + 5) continue;
      const count = Math.max(2, Math.floor(spike.w / 18));
      for (let i = 0; i < count; i++) {
        const sw = spike.w / count;
        ctx.beginPath(); ctx.moveTo(x + i * sw, FLOOR_Y); ctx.lineTo(x + (i + .5) * sw, spike.y); ctx.lineTo(x + (i + 1) * sw, FLOOR_Y); ctx.closePath();
        const spikeColors = {
          22:['#ff744b','#ffce70'], 21:['#79a7ff','#c8bdff'], 20:['#40dbff','#ff83a0'],
          17:['#3aaac4','#abf7ff'], 16:['#ff5b24','#ffd05e'], 15:['#72c8f2','#d9faff'],
          14:['#5beaff','#ffb24d'], 13:['#a66bff','#ff68c8'], 12:['#b044ff','#6d7cff'],
          11:['#cf43ef','#fa7aff'], 10:['#ff3e73','#ff7d9d']
        };
        const spikePair = spikeColors[currentPhase] || (disappearing ? ['#db3a34','#ff795e'] : ['#e65f76','#f07878']);
        ctx.fillStyle = spikePair[i % 2];
        ctx.fill();
        ctx.strokeStyle = disappearing ? 'rgba(115,38,43,.55)' : 'rgba(133,55,79,.45)'; ctx.lineWidth = 1; ctx.stroke();
      }
    }

    for (const hazard of activeFireHazards) drawFireHazard(hazard);
    for (const hole of activeBlackHoles) drawBlackHole(hole);
    for (const obstacle of activeMovingObstacles) drawMovingObstacle(obstacle);
    for (const laser of activeLasers) drawLaser(laser);
    for (const hazard of activeRotatingHazards) drawRotatingHazard(hazard);
    for (const portal of activePortals) drawPortal(portal);
    for (const block of activeFallingBlocks) drawFallingIceBlock(block);

    for (const coin of activeCoins) {
      if (coin.collected) continue;
      const x = coin.x - cameraX;
      if (x < -30 || x > VIEW_W + 30) continue;
      const bob = Math.sin(now * 4 + coin.phase) * 4;
      ctx.fillStyle = 'rgba(255,202,79,.2)'; ctx.beginPath(); ctx.arc(x, coin.y + bob, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd45f'; ctx.beginPath(); ctx.arc(x, coin.y + bob, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff0a7'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fff5c3'; ctx.beginPath(); ctx.arc(x - 2, coin.y + bob - 2, 2, 0, Math.PI * 2); ctx.fill();
    }

    for (const key of activeKeys) drawSecurityKey(key);
    for (const checkpoint of activeCheckpoints) drawCheckpoint(checkpoint, cameraX, lastCheckpoint >= checkpoint);
    drawFinishFlag(FINISH_X, cameraX);
  }

  function drawRisingLava(lava) {
    const surfaceY = lava.y + Math.sin(now * 2.4) * 2;
    const gradient = ctx.createLinearGradient(0, surfaceY, 0, VIEW_H);
    gradient.addColorStop(0, '#ffd269');
    gradient.addColorStop(.14, '#ff762b');
    gradient.addColorStop(1, '#8e1c24');
    ctx.save();
    ctx.shadowColor = '#ff4b1f';
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.moveTo(0, surfaceY);
    for (let x = 0; x <= VIEW_W; x += 32) {
      ctx.lineTo(x, surfaceY + Math.sin(x * .025 + now * 3.2) * 4);
    }
    ctx.lineTo(VIEW_W, VIEW_H);
    ctx.lineTo(0, VIEW_H);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 224, 112, .95)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= VIEW_W; x += 32) {
      const y = surfaceY + Math.sin(x * .025 + now * 3.2) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (let i = 0; i < 13; i++) {
      const x = (i * 97 + now * (16 + i % 3 * 7)) % (VIEW_W + 24);
      const y = surfaceY + 12 + (i * 19) % Math.max(14, VIEW_H - surfaceY - 18);
      ctx.fillStyle = i % 2 ? 'rgba(255, 222, 113, .8)' : 'rgba(255, 109, 35, .9)';
      ctx.beginPath();
      ctx.arc(x < 0 ? x + VIEW_W + 24 : x, y, i % 4 === 0 ? 3 : 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawWindZone(zone) {
    const x = zone.x - cameraX;
    if (x + zone.w < 0 || x > VIEW_W) return;
    const color = zone.forceX < 0 ? '#b7f7ff' : '#58d8f0';
    ctx.save();
    ctx.fillStyle = 'rgba(63, 201, 231, .1)';
    ctx.fillRect(x, zone.y, zone.w, zone.h);
    ctx.strokeStyle = color;
    ctx.globalAlpha = .55 + Math.sin(now * 3 + zone.x) * .16;
    ctx.setLineDash([8, 8]);
    ctx.strokeRect(x + 2, zone.y + 2, zone.w - 4, zone.h - 4);
    ctx.setLineDash([]);
    ctx.globalAlpha = .82;
    ctx.lineWidth = 2;
    const horizontalDirection = Math.sign(zone.forceX);
    const verticalDirection = Math.sign(zone.forceY);
    for (let i = 0; i < 4; i++) {
      const span = zone.w - 70;
      const drift = (now * 95 + i * 117) % span;
      const startX = x + (horizontalDirection > 0 ? drift + 18 : zone.w - drift - 18);
      const startY = zone.y + 88 + i * 72 + Math.sin(now * 2 + i) * 8;
      const endX = startX + horizontalDirection * 42;
      const endY = startY + (Math.abs(zone.forceY) > 500 ? verticalDirection * 24 : 0);
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.lineTo(endX - horizontalDirection * 9, endY - (verticalDirection || 1) * 5);
      ctx.moveTo(endX, endY);
      ctx.lineTo(endX - horizontalDirection * 9, endY + (verticalDirection || 1) * 5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#d8fbff';
    ctx.font = '800 9px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(zone.label, x + zone.w / 2, zone.y + 18);
    ctx.restore();
  }

  function drawWaterZone(zone) {
    const x = zone.x - cameraX;
    if (x + zone.w < 0 || x > VIEW_W) return;
    const surfaceY = zone.y;
    const water = ctx.createLinearGradient(0, surfaceY, 0, FLOOR_Y);
    water.addColorStop(0, 'rgba(57, 224, 240, .54)');
    water.addColorStop(.16, 'rgba(20, 142, 183, .72)');
    water.addColorStop(1, 'rgba(5, 47, 100, .9)');
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, surfaceY);
    for (let offset = 0; offset <= zone.w; offset += 28) {
      ctx.lineTo(x + offset, surfaceY + Math.sin((zone.x + offset) * .027 + now * 2.8) * 4);
    }
    ctx.lineTo(x + zone.w, FLOOR_Y);
    ctx.lineTo(x, FLOOR_Y);
    ctx.closePath();
    ctx.fillStyle = water;
    ctx.fill();
    ctx.strokeStyle = 'rgba(192, 255, 250, .88)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let offset = 0; offset <= zone.w; offset += 28) {
      const y = surfaceY + Math.sin((zone.x + offset) * .027 + now * 2.8) * 4;
      if (offset === 0) ctx.moveTo(x + offset, y);
      else ctx.lineTo(x + offset, y);
    }
    ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const bubbleX = x + 24 + ((i * 113 + now * (18 + i % 3 * 7)) % Math.max(1, zone.w - 24));
      const bubbleY = surfaceY + 22 + ((i * 47 + now * (25 + i % 4 * 5)) % Math.max(1, FLOOR_Y - surfaceY - 30));
      ctx.fillStyle = 'rgba(201, 255, 249, .52)';
      ctx.beginPath();
      ctx.arc(bubbleX, bubbleY, i % 3 === 0 ? 3 : 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFireHazard(hazard) {
    const x = hazard.x - cameraX;
    if (x + hazard.w < -10 || x > VIEW_W + 10) return;
    if (hazard.alienPlant) {
      ctx.save();
      ctx.translate(x + hazard.w / 2, hazard.y + hazard.h);
      ctx.shadowColor = '#75f3a1';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = '#77e98f';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-8, -hazard.h * .55, 2 + Math.sin(now * 2 + hazard.phase) * 5, -hazard.h);
      ctx.stroke();
      ctx.fillStyle = '#a0ef72';
      ctx.beginPath();
      ctx.ellipse(-8, -hazard.h * .54, 14, 7, -.55, 0, Math.PI * 2);
      ctx.ellipse(10, -hazard.h * .72, 13, 7, .52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff72c7';
      ctx.beginPath();
      ctx.arc(2 + Math.sin(now * 2 + hazard.phase) * 5, -hazard.h, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    if (hazard.electric) {
      ctx.save();
      ctx.translate(x + hazard.w / 2, hazard.y + hazard.h);
      ctx.shadowColor = '#58efc7';
      ctx.shadowBlur = 18;
      ctx.strokeStyle = '#58efc7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let index = 1; index <= 5; index++) {
        const px = (index % 2 ? -1 : 1) * (8 + index % 2 * 5);
        const py = -hazard.h * index / 5;
        ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = '#b8fff0';
      ctx.beginPath();
      ctx.arc(0, -hazard.h, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    const flicker = Math.sin(now * 18 + hazard.phase) * 4;
    const flame = ctx.createLinearGradient(0, hazard.y, 0, hazard.y + hazard.h);
    flame.addColorStop(0, '#fff3a0');
    flame.addColorStop(.3, '#ff9d32');
    flame.addColorStop(1, '#e33120');
    ctx.save();
    ctx.globalAlpha = hazard.active ? .96 : .2;
    ctx.shadowColor = '#ff4a1f';
    ctx.shadowBlur = hazard.active ? 18 : 4;
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.moveTo(x + 2, hazard.y + hazard.h);
    ctx.quadraticCurveTo(x + 4, hazard.y + hazard.h * .57, x + hazard.w * .34, hazard.y + hazard.h * .37 + flicker);
    ctx.lineTo(x + hazard.w * .28, hazard.y + hazard.h * .67);
    ctx.quadraticCurveTo(x + hazard.w * .55, hazard.y + hazard.h * .25 - flicker, x + hazard.w * .56, hazard.y);
    ctx.quadraticCurveTo(x + hazard.w * .82, hazard.y + hazard.h * .36 + flicker, x + hazard.w - 2, hazard.y + hazard.h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 232, 150, .88)';
    ctx.beginPath();
    ctx.ellipse(x + hazard.w / 2, hazard.y + hazard.h * .7, hazard.w * .17, hazard.h * .2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMovingObstacle(obstacle) {
    const x = obstacle.x - cameraX;
    if (x + obstacle.w < -10 || x > VIEW_W + 10) return;
    const bob = Math.sin(now * 10 + obstacle.phase) * 2;
    if (obstacle.robot) {
      ctx.save();
      ctx.translate(x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + bob);
      ctx.shadowColor = obstacle.color;
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#1b4e58';
      ctx.beginPath();
      ctx.roundRect(-obstacle.w * .42, -obstacle.h * .34, obstacle.w * .84, obstacle.h * .68, 8);
      ctx.fill();
      ctx.strokeStyle = obstacle.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#091b25';
      ctx.fillRect(-obstacle.w * .31, -obstacle.h * .19, obstacle.w * .62, obstacle.h * .26);
      ctx.fillStyle = '#cafff4';
      ctx.beginPath();
      ctx.arc(-obstacle.w * .18, -obstacle.h * .06, 3, 0, Math.PI * 2);
      ctx.arc(obstacle.w * .18, -obstacle.h * .06, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = obstacle.color;
      ctx.beginPath();
      ctx.moveTo(-obstacle.w * .28, obstacle.h * .28);
      ctx.lineTo(-obstacle.w * .43, obstacle.h * .55);
      ctx.moveTo(obstacle.w * .28, obstacle.h * .28);
      ctx.lineTo(obstacle.w * .43, obstacle.h * .55);
      ctx.stroke();
      ctx.restore();
      return;
    }
    if (obstacle.alien) {
      ctx.save();
      ctx.translate(x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + bob);
      ctx.rotate(Math.sin(now * 1.6 + obstacle.phase) * .12);
      ctx.shadowColor = obstacle.color;
      ctx.shadowBlur = 16;
      ctx.fillStyle = obstacle.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, obstacle.w * .46, obstacle.h * .38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#193644';
      ctx.beginPath();
      ctx.ellipse(-obstacle.w * .17, -obstacle.h * .08, 4, 6, 0, 0, Math.PI * 2);
      ctx.ellipse(obstacle.w * .17, -obstacle.h * .08, 4, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = obstacle.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-obstacle.w * .22, obstacle.h * .24);
      ctx.lineTo(-obstacle.w * .36, obstacle.h * .52);
      ctx.moveTo(obstacle.w * .22, obstacle.h * .24);
      ctx.lineTo(obstacle.w * .36, obstacle.h * .52);
      ctx.stroke();
      ctx.fillStyle = '#f7fff3';
      ctx.beginPath();
      ctx.arc(-obstacle.w * .17, -obstacle.h * .1, 1.5, 0, Math.PI * 2);
      ctx.arc(obstacle.w * .17, -obstacle.h * .1, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    if (obstacle.shadow) {
      ctx.save();
      ctx.translate(x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + bob);
      ctx.shadowColor = '#b36bff';
      ctx.shadowBlur = 20;
      ctx.fillStyle = '#21142f';
      ctx.beginPath();
      ctx.ellipse(0, 0, obstacle.w * .48, obstacle.h * .42, Math.sin(now * 1.4 + obstacle.phase) * .12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8d4dcb';
      ctx.beginPath();
      ctx.moveTo(-obstacle.w * .3, -obstacle.h * .25);
      ctx.quadraticCurveTo(-obstacle.w * .62, -obstacle.h * .8, -obstacle.w * .08, -obstacle.h * .38);
      ctx.quadraticCurveTo(obstacle.w * .32, -obstacle.h * .83, obstacle.w * .35, -obstacle.h * .25);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#e9ceff';
      ctx.beginPath();
      ctx.ellipse(-obstacle.w * .16, -obstacle.h * .04, 2.4, 3.3, 0, 0, Math.PI * 2);
      ctx.ellipse(obstacle.w * .16, -obstacle.h * .04, 2.4, 3.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    if (obstacle.asteroid || obstacle.spaceMine) {
      ctx.save();
      ctx.translate(x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + bob);
      ctx.rotate(now * obstacle.rotationSpeed + obstacle.phase);
      if (obstacle.asteroid) {
        ctx.shadowColor = '#a88dff';
        ctx.shadowBlur = 12;
        const rock = ctx.createLinearGradient(-obstacle.w / 2, -obstacle.h / 2, obstacle.w / 2, obstacle.h / 2);
        rock.addColorStop(0, '#d7c8ee');
        rock.addColorStop(.4, '#776995');
        rock.addColorStop(1, '#37314f');
        ctx.fillStyle = rock;
        ctx.beginPath();
        ctx.moveTo(-obstacle.w * .48, -obstacle.h * .08);
        ctx.lineTo(-obstacle.w * .29, -obstacle.h * .47);
        ctx.lineTo(obstacle.w * .08, -obstacle.h * .42);
        ctx.lineTo(obstacle.w * .45, -obstacle.h * .22);
        ctx.lineTo(obstacle.w * .49, obstacle.h * .15);
        ctx.lineTo(obstacle.w * .2, obstacle.h * .44);
        ctx.lineTo(-obstacle.w * .2, obstacle.h * .39);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(32, 29, 55, .54)';
        ctx.beginPath();
        ctx.arc(-obstacle.w * .15, -obstacle.h * .08, obstacle.w * .1, 0, Math.PI * 2);
        ctx.arc(obstacle.w * .2, obstacle.h * .15, obstacle.w * .07, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(232, 220, 255, .72)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        ctx.shadowColor = '#8edaff';
        ctx.shadowBlur = 16;
        ctx.strokeStyle = '#9ddfff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, obstacle.w * .48, obstacle.h * .2, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.rotate(-now * obstacle.rotationSpeed * 2);
        ctx.strokeStyle = '#d1b5ff';
        ctx.beginPath();
        ctx.ellipse(0, 0, obstacle.w * .2, obstacle.h * .48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#b5c5ff';
        ctx.beginPath();
        ctx.arc(0, 0, obstacle.w * .27, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f2eaff';
        ctx.beginPath();
        ctx.arc(-3, -3, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }
    if (obstacle.magnetic) {
      const color = obstacle.magnetPolarity === 'repel' ? '#ff527c' : '#42e5ff';
      ctx.save();
      ctx.translate(x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + bob);
      ctx.rotate(now * .7 + obstacle.phase);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.ellipse(0, 0, obstacle.w * .78, obstacle.h * .42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(-now * 1.4);
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.ellipse(0, 0, obstacle.w * .52, obstacle.h * .82, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      const core = ctx.createRadialGradient(-5, -6, 2, 0, 0, obstacle.w * .55);
      core.addColorStop(0, '#f4fdff');
      core.addColorStop(.24, color);
      core.addColorStop(1, '#13243e');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(obstacle.w, obstacle.h) * .44, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#f5fdff';
      ctx.font = '800 8px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(obstacle.magnetPolarity === 'repel' ? 'N' : 'S', 0, 3);
      ctx.restore();
      return;
    }
    if (obstacle.underwater) {
      ctx.save();
      ctx.translate(x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + bob);
      ctx.shadowColor = '#7bfff1';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#22b8c5';
      ctx.beginPath();
      ctx.moveTo(-obstacle.w * .48, 0);
      ctx.lineTo(-obstacle.w * .72, -obstacle.h * .38);
      ctx.lineTo(-obstacle.w * .68, obstacle.h * .38);
      ctx.closePath();
      ctx.fill();
      const fish = ctx.createLinearGradient(-obstacle.w / 2, 0, obstacle.w / 2, 0);
      fish.addColorStop(0, '#34cfda');
      fish.addColorStop(1, '#e1fff1');
      ctx.fillStyle = fish;
      ctx.beginPath();
      ctx.ellipse(0, 0, obstacle.w * .48, obstacle.h * .42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#083e68';
      ctx.beginPath();
      ctx.arc(obstacle.w * .22, -obstacle.h * .08, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(217, 255, 246, .8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-obstacle.w * .05, -obstacle.h * .34);
      ctx.quadraticCurveTo(obstacle.w * .08, -obstacle.h * .6, obstacle.w * .28, -obstacle.h * .28);
      ctx.stroke();
      ctx.restore();
      return;
    }
    if (obstacle.floating) {
      ctx.save();
      ctx.translate(x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + bob);
      ctx.rotate(Math.sin(now * .8 + obstacle.phase) * .08);
      ctx.shadowColor = '#79e7ff';
      ctx.shadowBlur = 16;
      const stone = ctx.createLinearGradient(-obstacle.w / 2, -obstacle.h / 2, obstacle.w / 2, obstacle.h / 2);
      stone.addColorStop(0, '#d6fcff');
      stone.addColorStop(.48, '#68c7dc');
      stone.addColorStop(1, '#34748e');
      ctx.fillStyle = stone;
      ctx.beginPath();
      ctx.moveTo(-obstacle.w * .48, -obstacle.h * .12);
      ctx.lineTo(-obstacle.w * .27, -obstacle.h * .48);
      ctx.lineTo(obstacle.w * .18, -obstacle.h * .38);
      ctx.lineTo(obstacle.w * .48, -obstacle.h * .06);
      ctx.lineTo(obstacle.w * .31, obstacle.h * .4);
      ctx.lineTo(-obstacle.w * .22, obstacle.h * .48);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(224, 253, 255, .9)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(241, 255, 255, .85)';
      ctx.beginPath();
      ctx.arc(-obstacle.w * .2, -obstacle.h * .12, 3, 0, Math.PI * 2);
      ctx.arc(obstacle.w * .21, obstacle.h * .14, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    if (obstacle.fire) {
      const flicker = Math.sin(now * 16 + obstacle.phase) * 3;
      const fire = ctx.createRadialGradient(x + obstacle.w / 2, obstacle.y + obstacle.h / 2, 2, x + obstacle.w / 2, obstacle.y + obstacle.h / 2, obstacle.w * .7);
      fire.addColorStop(0, '#fff4a8');
      fire.addColorStop(.35, '#ff9d32');
      fire.addColorStop(1, '#e63820');
      ctx.save();
      ctx.shadowColor = '#ff4b22';
      ctx.shadowBlur = 20;
      ctx.fillStyle = fire;
      ctx.beginPath();
      ctx.moveTo(x + obstacle.w / 2, obstacle.y - 5 + flicker);
      ctx.quadraticCurveTo(x + obstacle.w + 8, obstacle.y + obstacle.h / 2, x + obstacle.w / 2, obstacle.y + obstacle.h + 4);
      ctx.quadraticCurveTo(x - 8, obstacle.y + obstacle.h / 2, x + obstacle.w / 2, obstacle.y - 5 + flicker);
      ctx.fill();
      ctx.fillStyle = '#fff2b0';
      ctx.beginPath();
      ctx.ellipse(x + obstacle.w / 2, obstacle.y + obstacle.h / 2, obstacle.w * .18, obstacle.h * .2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    if ((currentPhase === 10 || currentPhase === 11) && obstacle.barrier) {
      ctx.save();
      ctx.shadowColor = obstacle.color;
      ctx.shadowBlur = 16;
      ctx.fillStyle = 'rgba(27, 214, 235, .2)';
      ctx.fillRect(x, obstacle.y, obstacle.w, obstacle.h);
      ctx.strokeStyle = obstacle.color;
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 2, obstacle.y + 2, obstacle.w - 4, obstacle.h - 4);
      ctx.fillStyle = 'rgba(224, 255, 255, .86)';
      ctx.fillRect(x + obstacle.w / 2 - 2, obstacle.y + 6 + (now * 38 % 18), 4, 10);
      ctx.fillRect(x + obstacle.w / 2 - 2, obstacle.y + 30 + (now * 38 % 18), 4, 10);
      ctx.restore();
      return;
    }
    if ((currentPhase === 10 || currentPhase === 11 || currentPhase === 13 || currentPhase === 14 || currentPhase === 15 || currentPhase === 25 || currentPhase === 28 || currentPhase === 31) && obstacle.enemy) {
      ctx.save();
      ctx.shadowColor = obstacle.color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = 'rgba(25, 39, 72, .42)';
      ctx.beginPath(); ctx.ellipse(x + obstacle.w / 2, obstacle.y + obstacle.h + 4, obstacle.w / 2, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = obstacle.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 10, obstacle.y + 26 + bob); ctx.lineTo(x + 7, obstacle.y + obstacle.h + 1);
      ctx.moveTo(x + obstacle.w - 10, obstacle.y + 26 - bob); ctx.lineTo(x + obstacle.w - 7, obstacle.y + obstacle.h + 1);
      ctx.stroke();
      roundRect(x + 2, obstacle.y + 4 + bob, obstacle.w - 4, obstacle.h - 10, 9);
      ctx.fillStyle = obstacle.color; ctx.fill();
      roundRect(x + 7, obstacle.y + 10 + bob, obstacle.w - 14, 11, 5);
      ctx.fillStyle = '#10203d'; ctx.fill();
      ctx.fillStyle = '#f6ffff';
      ctx.beginPath();
      ctx.arc(x + obstacle.w * .36, obstacle.y + 15 + bob, 2.5, 0, Math.PI * 2);
      ctx.arc(x + obstacle.w * .64, obstacle.y + 15 + bob, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(x + obstacle.w / 2 - 3, obstacle.y + obstacle.h - 6 + bob, 6, 3);
      ctx.restore();
      return;
    }
    if (currentPhase === 29 && obstacle.hologramEnemy) {
      ctx.save();
      ctx.translate(x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + bob);
      ctx.globalAlpha = .72 + Math.sin(now * 6 + obstacle.phase) * .18;
      ctx.shadowColor = obstacle.color;
      ctx.shadowBlur = 18;
      ctx.strokeStyle = obstacle.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, obstacle.w * .43, obstacle.h * .36, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(123, 102, 255, .32)';
      ctx.fill();
      ctx.fillStyle = '#e5efff';
      ctx.beginPath();
      ctx.arc(-obstacle.w * .14, -obstacle.h * .08, 3, 0, Math.PI * 2);
      ctx.arc(obstacle.w * .14, -obstacle.h * .08, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(-obstacle.w * .34, obstacle.h * .24);
      ctx.lineTo(-obstacle.w * .5, obstacle.h * .58);
      ctx.moveTo(obstacle.w * .34, obstacle.h * .24);
      ctx.lineTo(obstacle.w * .5, obstacle.h * .58);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      return;
    }
    ctx.fillStyle = 'rgba(67,49,89,.2)';
    ctx.beginPath(); ctx.ellipse(x + obstacle.w / 2, obstacle.y + obstacle.h + 3, obstacle.w / 2, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#53375f'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 10, obstacle.y + 18 + bob); ctx.lineTo(x + 5, obstacle.y + 27 + bob);
    ctx.moveTo(x + 18, obstacle.y + 20 + bob); ctx.lineTo(x + 16, obstacle.y + 29 + bob);
    ctx.moveTo(x + 27, obstacle.y + 18 + bob); ctx.lineTo(x + 33, obstacle.y + 27 + bob);
    ctx.moveTo(x + 34, obstacle.y + 14 + bob); ctx.lineTo(x + 40, obstacle.y + 21 + bob);
    ctx.stroke();
    ctx.fillStyle = '#7b4e88';
    ctx.beginPath(); ctx.ellipse(x + obstacle.w / 2, obstacle.y + 15 + bob, obstacle.w / 2, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f1a4b7';
    ctx.beginPath(); ctx.ellipse(x + obstacle.w / 2, obstacle.y + 19 + bob, obstacle.w / 3, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff5ce';
    ctx.beginPath(); ctx.arc(x + 14, obstacle.y + 11 + bob, 3, 0, Math.PI * 2); ctx.arc(x + 29, obstacle.y + 11 + bob, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#45344e';
    ctx.beginPath(); ctx.arc(x + 15, obstacle.y + 11 + bob, 1.4, 0, Math.PI * 2); ctx.arc(x + 28, obstacle.y + 11 + bob, 1.4, 0, Math.PI * 2); ctx.fill();
  }

  function drawFallingIceBlock(block) {
    const x = block.x - cameraX;
    if (x + block.w < -12 || x > VIEW_W + 12) return;
    const shake = block.warning > 0 ? Math.sin(now * 48) * 3 : 0;
    ctx.save();
    ctx.translate(shake, 0);
    ctx.shadowColor = block.warning > 0 ? '#ffffff' : '#7bdfff';
    ctx.shadowBlur = block.warning > 0 ? 20 : 12;
    const ice = ctx.createLinearGradient(x, block.y, x + block.w, block.y + block.h);
    ice.addColorStop(0, '#f4fdff');
    ice.addColorStop(.55, '#a8e8f7');
    ice.addColorStop(1, '#5eafd6');
    roundRect(x, block.y, block.w, block.h, 8);
    ctx.fillStyle = ice;
    ctx.fill();
    ctx.strokeStyle = '#e8fbff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(42, 116, 164, .7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + block.w * .35, block.y + 7);
    ctx.lineTo(x + block.w * .52, block.y + block.h * .42);
    ctx.lineTo(x + block.w * .36, block.y + block.h * .72);
    ctx.moveTo(x + block.w * .53, block.y + block.h * .42);
    ctx.lineTo(x + block.w * .78, block.y + block.h * .6);
    ctx.stroke();
    if (block.warning > 0) {
      ctx.fillStyle = '#fff';
      ctx.font = '900 12px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('!', x + block.w / 2, block.y - 7);
    }
    ctx.restore();
  }

  function drawLaser(laser) {
    const x = laser.x - cameraX;
    const visible = laser.axis === 'horizontal'
      ? x + laser.w >= -12 && x <= VIEW_W + 12
      : x + laser.w >= -12 && x <= VIEW_W + 12;
    if (!visible) return;
    const intensity = laser.active ? 1 : .24;
    ctx.save();
    ctx.globalAlpha = intensity;
    const electric = currentPhase === 12;
    const beamColor = electric ? '#42f7ff' : '#ff2d79';
    ctx.shadowColor = beamColor;
    ctx.shadowBlur = laser.active ? (electric ? 22 : 18) : 4;
    ctx.fillStyle = laser.active ? beamColor : (electric ? '#438eaa' : '#d95891');
    ctx.fillRect(x, laser.y, laser.w, laser.h);
    ctx.shadowBlur = laser.active ? 8 : 0;
    ctx.fillStyle = electric ? '#eaffff' : '#fff3fb';
    if (laser.axis === 'horizontal') {
      ctx.fillRect(x, laser.y + laser.h / 2 - 1, laser.w, 2);
      ctx.fillStyle = electric ? '#b884ff' : '#69f8ff';
      ctx.fillRect(x - 7, laser.y - 5, 8, laser.h + 10);
      ctx.fillRect(x + laser.w - 1, laser.y - 5, 8, laser.h + 10);
    } else {
      ctx.fillRect(x + laser.w / 2 - 1, laser.y, 2, laser.h);
      ctx.fillStyle = electric ? '#b884ff' : '#69f8ff';
      ctx.fillRect(x - 5, laser.y - 7, laser.w + 10, 8);
      ctx.fillRect(x - 5, laser.y + laser.h - 1, laser.w + 10, 8);
    }
    ctx.restore();
  }

  function rotatingHazardHitsPlayer(hazard) {
    const playerLeft = player.x - 4;
    const playerRight = player.x + PLAYER_W + 4;
    const playerTop = player.y - 4;
    const playerBottom = player.y + PLAYER_H + 4;
    for (let blade = 0; blade < 2; blade++) {
      const angle = hazard.angle + blade * Math.PI / 2;
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const samples = Math.ceil(hazard.radius * 2 / 5);
      for (let i = 0; i <= samples; i++) {
        const distance = -hazard.radius + (hazard.radius * 2 * i) / samples;
        const x = hazard.x + dx * distance;
        const y = hazard.y + dy * distance;
        if (x >= playerLeft && x <= playerRight && y >= playerTop && y <= playerBottom) return true;
      }
    }
    return false;
  }

  function drawRotatingHazard(hazard) {
    const x = hazard.x - cameraX;
    if (x + hazard.radius < -20 || x - hazard.radius > VIEW_W + 20) return;
    ctx.save();
    ctx.translate(x, hazard.y);
    ctx.rotate(hazard.angle);
    if (hazard.laserBarrier) {
      ctx.shadowColor = hazard.color;
      ctx.shadowBlur = 22;
      ctx.lineCap = 'round';
      ctx.lineWidth = 7;
      ctx.strokeStyle = hazard.color;
      ctx.beginPath();
      ctx.moveTo(-hazard.radius, 0);
      ctx.lineTo(hazard.radius, 0);
      ctx.moveTo(0, -hazard.radius);
      ctx.lineTo(0, hazard.radius);
      ctx.stroke();
      ctx.shadowBlur = 7;
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fff3f7';
      ctx.beginPath();
      ctx.moveTo(-hazard.radius + 5, 0);
      ctx.lineTo(hazard.radius - 5, 0);
      ctx.moveTo(0, -hazard.radius + 5);
      ctx.lineTo(0, hazard.radius - 5);
      ctx.stroke();
      ctx.fillStyle = '#24112a';
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    ctx.shadowColor = hazard.color;
    ctx.shadowBlur = 18;
    ctx.lineCap = 'round';
    ctx.lineWidth = 9;
    ctx.strokeStyle = hazard.color;
    ctx.beginPath();
    ctx.moveTo(-hazard.radius, 0);
    ctx.lineTo(hazard.radius, 0);
    ctx.moveTo(0, -hazard.radius);
    ctx.lineTo(0, hazard.radius);
    ctx.stroke();
    ctx.shadowBlur = 7;
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#efffff';
    ctx.beginPath();
    ctx.moveTo(-hazard.radius + 5, 0);
    ctx.lineTo(hazard.radius - 5, 0);
    ctx.moveTo(0, -hazard.radius + 5);
    ctx.lineTo(0, hazard.radius - 5);
    ctx.stroke();
    ctx.fillStyle = '#101c42';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = hazard.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawClosingGate() {
    if (!activeClosingGate) return;
    const x = activeClosingGate.x - cameraX;
    if (x + activeClosingGate.w < -20 || x > VIEW_W + 20) return;
    ctx.save();
    ctx.shadowColor = '#ff704b';
    ctx.shadowBlur = 20;
    ctx.fillStyle = '#40172a';
    ctx.fillRect(x, activeClosingGate.y, activeClosingGate.w, activeClosingGate.h);
    ctx.strokeStyle = '#ff704b';
    ctx.lineWidth = 4;
    ctx.strokeRect(x, activeClosingGate.y, activeClosingGate.w, activeClosingGate.h);
    ctx.fillStyle = '#ffb45c';
    for (let y = activeClosingGate.y + 18; y < activeClosingGate.y + activeClosingGate.h; y += 32) {
      ctx.fillRect(x + 6, y, activeClosingGate.w - 12, 4);
    }
    ctx.restore();
  }

  function drawPortal(portal) {
    const x = portal.x - cameraX;
    if (x + portal.w < -24 || x > VIEW_W + 24) return;
    const pulse = .72 + Math.sin(now * 4 + portal.x * .01) * .18;
    const centerX = x + portal.w / 2;
    const centerY = portal.y + portal.h / 2;
    ctx.save();
    ctx.shadowColor = portal.color;
    ctx.shadowBlur = 20 * pulse;
    ctx.fillStyle = 'rgba(7, 12, 38, .82)';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, portal.w * .4, portal.h * .46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = portal.color;
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, portal.w * .44, portal.h * .48, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = .72;
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#e5ffff';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, portal.w * .28, portal.h * .34, now * .35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = .58;
    ctx.fillStyle = portal.color;
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, portal.w * .14, portal.h * .24, -now * .45, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#f6f7ff';
    ctx.font = '800 9px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(portal.label, centerX, portal.y - 7);
    ctx.restore();
  }

  function drawSecurityDoor(door) {
    const x = door.x - cameraX;
    if (x + door.w < -30 || x > VIEW_W + 30) return;
    ctx.save();
    ctx.shadowColor = door.color;
    ctx.shadowBlur = door.open ? 12 : 18;
    ctx.fillStyle = 'rgba(9, 13, 35, .9)';
    ctx.fillRect(x - 5, door.y - 7, door.w + 10, door.h + 7);
    ctx.strokeStyle = door.color;
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 3, door.y - 5, door.w + 6, door.h + 5);
    if (door.open) {
      ctx.fillStyle = 'rgba(82, 255, 215, .13)';
      ctx.fillRect(x + 4, door.y + 4, door.w - 8, door.h - 4);
      ctx.fillStyle = '#9bffe7';
      ctx.fillRect(x + 7, door.y + 10, 3, door.h - 20);
      ctx.fillRect(x + door.w - 10, door.y + 10, 3, door.h - 20);
      ctx.fillStyle = '#b7ffe9';
      ctx.font = '800 8px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('OPEN', x + door.w / 2, door.y - 11);
    } else {
      const panel = ctx.createLinearGradient(x, door.y, x + door.w, door.y);
      panel.addColorStop(0, '#241a49');
      panel.addColorStop(.5, '#47306f');
      panel.addColorStop(1, '#21193e');
      ctx.fillStyle = panel;
      ctx.fillRect(x + 3, door.y + 3, door.w - 6, door.h - 3);
      ctx.fillStyle = 'rgba(239, 218, 255, .48)';
      for (let y = door.y + 12; y < door.y + door.h - 8; y += 22) {
        ctx.fillRect(x + 7, y, door.w - 14, 2);
      }
      ctx.strokeStyle = '#f1d8ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + door.w / 2, door.y + 31, 7, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#f1d8ff';
      roundRect(x + door.w / 2 - 8, door.y + 30, 16, 13, 3);
      ctx.fill();
      ctx.fillStyle = '#44285f';
      ctx.beginPath();
      ctx.arc(x + door.w / 2, door.y + 35, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '800 8px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('LOCKED', x + door.w / 2, door.y - 11);
      ctx.textAlign = 'start';
    }
    ctx.restore();
  }

  function drawSecurityKey(key) {
    if (key.collected) return;
    const x = key.x - cameraX;
    if (x < -32 || x > VIEW_W + 32) return;
    const bob = Math.sin(now * 3.2 + key.phase) * 5;
    ctx.save();
    ctx.translate(x, key.y + bob);
    ctx.rotate(Math.sin(now * 1.8 + key.phase) * .12);
    ctx.shadowColor = key.color;
    ctx.shadowBlur = 17;
    ctx.strokeStyle = key.color;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-7, 0, 7, 0, Math.PI * 2);
    ctx.moveTo(0, 0);
    ctx.lineTo(17, 0);
    ctx.lineTo(17, 6);
    ctx.moveTo(11, 0);
    ctx.lineTo(11, 5);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(-9, -2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSecurityHud() {
    if (currentPhase !== 11) return;
    const collected = activeKeys.filter(key => key.collected).length;
    const openDoors = activeDoors.filter(door => door.open).length;
    ctx.save();
    roundRect(18, 18, 200, 52, 10);
    ctx.fillStyle = 'rgba(12, 12, 38, .82)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(197, 117, 245, .58)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#d6a5ff';
    ctx.font = '800 9px "DM Sans", sans-serif';
    ctx.fillText('ACCESS KEYS', 30, 37);
    ctx.fillStyle = '#f8f3ff';
    ctx.font = '700 14px "Space Grotesk", sans-serif';
    ctx.fillText(`${collected} / ${activeKeys.length}`, 30, 57);
    ctx.fillStyle = '#9a91b5';
    ctx.font = '700 8px "DM Sans", sans-serif';
    ctx.fillText(`DOORS OPEN  ${openDoors} / ${activeDoors.length}`, 92, 54);
    ctx.restore();
  }

  function drawGravityHud() {
    if (currentPhase === 21) {
      ctx.save();
      roundRect(18, 18, 190, 54, 10);
      ctx.fillStyle = 'rgba(10, 12, 35, .84)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(174, 190, 255, .72)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#b7c8ff';
      ctx.font = '800 9px "DM Sans", sans-serif';
      ctx.fillText('ORBITAL GRAVITY', 30, 37);
      ctx.fillStyle = '#e6dcff';
      ctx.font = '700 14px "Space Grotesk", sans-serif';
      ctx.fillText('LOW-G FLOAT', 30, 58);
      ctx.restore();
      return;
    }
    if (currentPhase !== 14 && currentPhase !== 23) return;
    ctx.save();
    roundRect(18, 18, 208, 54, 10);
    ctx.fillStyle = 'rgba(9, 17, 43, .86)';
    ctx.fill();
    ctx.strokeStyle = gravityDirection < 0 ? 'rgba(89, 234, 255, .72)' : 'rgba(255, 201, 105, .68)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#b7c9e8';
    ctx.font = '800 9px "DM Sans", sans-serif';
    ctx.fillText(currentPhase === 23 ? 'GRAVITY CURRENT' : 'GRAVITY FIELD', 30, 37);
    ctx.fillStyle = gravityDirection < 0 ? '#70efff' : '#ffd17c';
    ctx.font = '700 14px "Space Grotesk", sans-serif';
    ctx.fillText(gravityDirection < 0 ? 'CEILING WALK' : 'FLOOR WALK', 30, 58);
    ctx.restore();
  }

  function drawEscapeHud() {
    if (currentPhase !== 34) return;
    ctx.save();
    roundRect(300, 18, 240, 58, 12);
    ctx.fillStyle = 'rgba(20, 8, 14, .88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 112, 75, .78)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#ff9a76';
    ctx.font = '800 9px "DM Sans", sans-serif';
    ctx.fillText('ESCAPE COUNTDOWN', 318, 38);
    ctx.fillStyle = '#fff';
    ctx.font = '700 18px "Space Grotesk", sans-serif';
    ctx.fillText(formatTime(escapeCountdown), 318, 59);
    ctx.restore();
  }

  function drawBossHud() {
    if (!activeBoss || (currentPhase !== 33 && currentPhase !== 35)) return;
    ctx.save();
    roundRect(300, 18, 360, 58, 12);
    ctx.fillStyle = 'rgba(20, 8, 24, .88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 104, 75, .78)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#ff9a76';
    ctx.font = '800 9px "DM Sans", sans-serif';
    ctx.fillText('ROBOT OVERLORD', 318, 38);
    ctx.fillStyle = '#44212a';
    ctx.fillRect(318, 48, 324, 12);
    ctx.fillStyle = activeBoss.health > 30 ? '#ff684b' : '#ff304f';
    ctx.fillRect(318, 48, 324 * activeBoss.health / activeBoss.maxHealth, 12);
    ctx.fillStyle = '#fff';
    ctx.font = '800 8px "DM Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${activeBoss.health}%`, 642, 38);
    ctx.restore();
  }

  function drawCheckpoint(worldX, offset, active) {
    const x = worldX - offset;
    if (x < -30 || x > VIEW_W + 30) return;
    ctx.fillStyle = '#7c6757'; ctx.fillRect(x, FLOOR_Y - 36, 4, 36);
    ctx.fillStyle = active ? '#74e2b4' : '#c1c9d5';
    ctx.beginPath(); ctx.moveTo(x + 4, FLOOR_Y - 35); ctx.lineTo(x + 24, FLOOR_Y - 29); ctx.lineTo(x + 4, FLOOR_Y - 22); ctx.closePath(); ctx.fill();
    if (active) { ctx.fillStyle = 'rgba(116,226,180,.2)'; ctx.beginPath(); ctx.arc(x + 2, FLOOR_Y - 30, 17, 0, Math.PI * 2); ctx.fill(); }
  }

  function drawFinishFlag(worldX, offset) {
    const x = worldX - offset;
    if (x < -50 || x > VIEW_W + 50) return;
    const finalFlag = currentPhase === 7;
    const levelTwoFlag = currentPhase >= 8 && currentPhase <= 15;
    const levelThreeFlag = currentPhase === 16 || currentPhase === 17 || currentPhase === 18 || currentPhase === 19;
    const levelFourFlag = currentPhase === 20 || currentPhase === 21 || currentPhase === 22 || currentPhase === 23 || currentPhase === 24 || currentPhase === 25 || currentPhase === 26 || currentPhase === 27 || currentPhase === 28 || currentPhase === 29 || currentPhase === 30 || currentPhase === 31 || currentPhase === 32 || currentPhase === 33 || currentPhase === 34 || currentPhase === 35;
    const phaseTwentyFlag = currentPhase === 20;
    const phaseTwentyOneFlag = currentPhase === 21;
    const phaseTwentyTwoFlag = currentPhase === 22;
    const phaseTwentyThreeFlag = currentPhase === 23;
    const phaseTwentyFourFlag = currentPhase === 24;
    const phaseTwentyFiveFlag = currentPhase === 25;
    const phaseTwentySixFlag = currentPhase === 26;
    const phaseTwentySevenFlag = currentPhase === 27;
    const phaseTwentyEightFlag = currentPhase === 28;
    const phaseTwentyNineFlag = currentPhase === 29;
    const phaseThirtyFlag = currentPhase === 30;
    const phaseThirtyOneFlag = currentPhase === 31;
    const phaseThirtyTwoFlag = currentPhase === 32;
    const phaseThirtyThreeFlag = currentPhase === 33;
    const phaseThirtyFourFlag = currentPhase === 34;
    const phaseThirtyFiveFlag = currentPhase === 35;
    const laserFlag = currentPhase === 9;
    const phaseTenFlag = currentPhase === 10;
    const phaseElevenFlag = currentPhase === 11;
    const phaseTwelveFlag = currentPhase === 12;
    const phaseThirteenFlag = currentPhase === 13;
    const phaseFourteenFlag = currentPhase === 14;
    const phaseFifteenFlag = currentPhase === 15;
    const phaseSixteenFlag = currentPhase === 16;
    const phaseSeventeenFlag = currentPhase === 17;
    const phaseEighteenFlag = currentPhase === 18;
    const phaseNineteenFlag = currentPhase === 19;
    const phaseFlagPalettes = {
      7: ['#fff8d6', '#ffe066', '#39d6c0'],
      8: ['#c4fbff', '#52f0e2', '#5479ff'],
      9: ['#fff2fa', '#ff4b9b', '#ff2d79'],
      10: ['#a1ffff', '#54e8ff', '#9567ff'],
      11: ['#f3c4ff', '#d34cff', '#8e4de4'],
      12: ['#a8fbff', '#26dff2', '#657aff'],
      13: ['#e5c5ff', '#ad64ff', '#46e7ff'],
      14: ['#bddfff', '#72aaff', '#ad7aff'],
      15: ['#e9fbff', '#75cce8', '#c7efff'],
      16: ['#ffe0a0', '#f65b2b', '#ffbd4b'],
      17: ['#e9fcff', '#42cce3', '#b7f7ff'],
      18: ['#e4fff8', '#16c5d0', '#1b9ed0'],
      19: ['#f1e7ff', '#a16add', '#d2aaff'],
      20: ['#e5fbff', '#42dfff', '#ff6b91'],
      21: ['#f0e9ff', '#a795ed', '#9dcfff'],
      22: ['#fff1d7', '#ff7948', '#ffd35c'],
      23: ['#f3efff', '#a781ff', '#78e5ff'],
      24: ['#f4e9ff', '#9d6cff', '#d59cff'],
      25: ['#effcff', '#54e8ff', '#a57cff'],
      26: ['#fff0d6', '#ff7544', '#ffd05e'],
      27: ['#effff1', '#72f2a7', '#b7ef72'],
      28: ['#effcff', '#43ddff', '#b168ff'],
      29: ['#f5efff', '#8f86ff', '#61e7ff'],
      30: ['#effff8', '#58efc7', '#69aaff'],
      31: ['#f3efff', '#758cff', '#a76fff'],
      32: ['#fff0f4', '#ff4d7d', '#ffbd57'],
      33: ['#fff1e8', '#ff684b', '#ffbd57'],
      34: ['#fff1e8', '#ff704b', '#ffb45c'],
      35: ['#fff8e8', '#ffd166', '#ff704b']
    };
    const flagPalette = phaseFlagPalettes[currentPhase] || ['#fff4d5', '#5e72c8', '#ff6f80'];
    ctx.fillStyle = flagPalette[0]; ctx.fillRect(x, FLOOR_Y - 132, 7, 132);
    ctx.fillStyle = flagPalette[1]; ctx.fillRect(x - 2, FLOOR_Y - 137, 11, 8);
    ctx.fillStyle = flagPalette[2];
    ctx.beginPath(); ctx.moveTo(x + 7, FLOOR_Y - 127); ctx.lineTo(x + (levelTwoFlag || levelThreeFlag || levelFourFlag ? 76 : 64), FLOOR_Y - 111); ctx.lineTo(x + 7, FLOOR_Y - 94); ctx.closePath(); ctx.fill();
    const flagLabel = phaseThirtyFiveFlag ? 'PHASE 35' : phaseThirtyFourFlag ? 'PHASE 34' : phaseThirtyThreeFlag ? 'PHASE 33' : phaseThirtyTwoFlag ? 'PHASE 32' : phaseThirtyOneFlag ? 'PHASE 31' : phaseThirtyFlag ? 'PHASE 30' : phaseTwentyNineFlag ? 'PHASE 29' : phaseTwentyEightFlag ? 'PHASE 28' : phaseTwentySevenFlag ? 'PHASE 27' : phaseTwentySixFlag ? 'PHASE 26' : phaseTwentyFiveFlag ? 'PHASE 25' : phaseTwentyFourFlag ? 'PHASE 24' : phaseTwentyThreeFlag ? 'PHASE 23' : phaseTwentyTwoFlag ? 'PHASE 22' : phaseTwentyOneFlag ? 'PHASE 21' : phaseTwentyFlag ? 'PHASE 20' : phaseNineteenFlag ? 'PHASE 19' : phaseEighteenFlag ? 'PHASE 18' : phaseSeventeenFlag ? 'PHASE 17' : phaseSixteenFlag ? 'PHASE 16' : phaseFifteenFlag ? 'PHASE 15' : phaseFourteenFlag ? 'PHASE 14' : phaseThirteenFlag ? 'PHASE 13' : phaseTwelveFlag ? 'PHASE 12' : phaseElevenFlag ? 'PHASE 11' : phaseTenFlag ? 'PHASE 10' : laserFlag ? 'PHASE 9' : levelThreeFlag ? 'LEVEL 3' : levelTwoFlag ? 'LEVEL 2' : finalFlag ? 'LEVEL 1' : 'FINISH';
    ctx.fillStyle = '#fff'; ctx.font = '800 10px "DM Sans", sans-serif'; ctx.fillText(flagLabel, x + 12, FLOOR_Y - 108);
    ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.beginPath(); ctx.ellipse(x + 2, FLOOR_Y + 2, 25, 5, 0, 0, Math.PI * 2); ctx.fill();
  }

  function drawPlayer() {
    const x = player.x - cameraX;
    const running = player.grounded && Math.abs(player.vx) > 0;
    const bounce = running ? Math.abs(Math.sin(player.walkTime)) * 3 : 0;
    const bodyY = player.y + bounce;
    const blink = player.invulnerable > 0 && Math.floor(now * 14) % 2 === 0;
    if (blink) return;

    ctx.save();
    if ((currentPhase === 14 || currentPhase === 23) && gravityDirection < 0) {
      ctx.translate(0, player.y * 2 + PLAYER_H);
      ctx.scale(1, -1);
    }

    ctx.fillStyle = 'rgba(38,76,88,.19)';
    ctx.beginPath(); ctx.ellipse(x + PLAYER_W / 2, player.y + PLAYER_H + 3, 18, 5, 0, 0, Math.PI * 2); ctx.fill();

    const legSwing = running ? Math.sin(player.walkTime) * 5 : 0;
    ctx.strokeStyle = '#34436f'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + 12, bodyY + 36); ctx.lineTo(x + 11 - legSwing, bodyY + 46); ctx.moveTo(x + 23, bodyY + 36); ctx.lineTo(x + 23 + legSwing, bodyY + 46); ctx.stroke();
    ctx.strokeStyle = '#fff0ce'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x + 8 - legSwing, bodyY + 47); ctx.lineTo(x + 15 - legSwing, bodyY + 47); ctx.moveTo(x + 20 + legSwing, bodyY + 47); ctx.lineTo(x + 27 + legSwing, bodyY + 47); ctx.stroke();

    roundRect(x + 3, bodyY + 13, 28, 27, 9); ctx.fillStyle = '#7868d9'; ctx.fill();
    roundRect(x + 5, bodyY + 14, 24, 8, 5); ctx.fillStyle = '#a398ff'; ctx.fill();
    ctx.fillStyle = '#ffd6aa'; ctx.beginPath(); ctx.arc(x + 17, bodyY + 11, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4d426f';
    if (player.facing > 0) { ctx.beginPath(); ctx.arc(x + 22, bodyY + 10, 1.7, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(x + 12, bodyY + 10, 1.7, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#ca7776'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + 17, bodyY + 14, 3, .15, Math.PI - .15); ctx.stroke();
    ctx.fillStyle = '#f59a9b'; ctx.beginPath(); ctx.arc(x + 8, bodyY + 14, 3, 0, Math.PI * 2); ctx.arc(x + 26, bodyY + 14, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f6c958'; ctx.beginPath(); ctx.arc(x + 17, bodyY + 1, 8, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe08a'; ctx.fillRect(x + 8, bodyY + 1, 18, 3);
    ctx.restore();
  }

  function drawBoss() {
    if (!activeBoss || activeBoss.health <= 0) return;
    const x = activeBoss.x - cameraX;
    if (x + activeBoss.w < -20 || x > VIEW_W + 20) return;
    const flash = activeBoss.hitFlash > 0;
    ctx.save();
    ctx.translate(x + activeBoss.w / 2, activeBoss.y + activeBoss.h / 2);
    ctx.shadowColor = flash ? '#fff' : '#ff684b';
    ctx.shadowBlur = flash ? 28 : 18;
    ctx.fillStyle = flash ? '#fff' : '#28152d';
    ctx.beginPath();
    ctx.roundRect(-activeBoss.w * .45, -activeBoss.h * .42, activeBoss.w * .9, activeBoss.h * .84, 18);
    ctx.fill();
    ctx.strokeStyle = '#ff684b';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#111628';
    ctx.fillRect(-activeBoss.w * .34, -activeBoss.h * .22, activeBoss.w * .68, activeBoss.h * .28);
    ctx.fillStyle = '#ffbd57';
    ctx.beginPath();
    ctx.arc(-activeBoss.w * .18, -activeBoss.h * .08, 7, 0, Math.PI * 2);
    ctx.arc(activeBoss.w * .18, -activeBoss.h * .08, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ff684b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-activeBoss.w * .34, activeBoss.h * .22);
    ctx.lineTo(-activeBoss.w * .48, activeBoss.h * .48);
    ctx.moveTo(activeBoss.w * .34, activeBoss.h * .22);
    ctx.lineTo(activeBoss.w * .48, activeBoss.h * .48);
    ctx.stroke();
    ctx.fillStyle = '#ff684b';
    ctx.beginPath();
    ctx.moveTo(-activeBoss.w * .15, -activeBoss.h * .52);
    ctx.lineTo(0, -activeBoss.h * .7);
    ctx.lineTo(activeBoss.w * .15, -activeBoss.h * .52);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    drawBackground();
    drawTerrain();
    drawClosingGate();
    drawBoss();
    drawPlayer();
    drawSecurityHud();
    drawGravityHud();
    drawEscapeHud();
    drawBossHud();
  }

  function frame(timestamp) {
       const dt = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 1 / 30) : 0;
    lastFrame = timestamp;
    update(dt);
    updateHud();
    render();
    requestAnimationFrame(frame);
  }

  function restart() {
    player.x = 72;
    player.y = FLOOR_Y - PLAYER_H;
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.facing = 1;
    player.walkTime = 0;
    player.invulnerable = 0;
    player.supportPlatform = null;
    player.inWater = false;
    player.magnetStatus = '';
    cameraX = 0;
    portalCooldown = 0;
    gravityDirection = 1;
    score = 0;
    elapsed = 0;
    escapeCountdown = 45;
    started = false;
    complete = false;
    lastCheckpoint = 72;
    lastCheckpointY = FLOOR_Y - PLAYER_H;
    lastCheckpointGravity = 1;
    if (activeLava) activeLava.y = activeLava.startY;
    for (const coin of activeCoins) coin.collected = false;
    for (const key of activeKeys) key.collected = false;
    for (const door of activeDoors) door.open = false;
    for (const platform of activePlatforms) {
      platform.used = false;
      platform.fade = 0;
      platform.landed = false;
      platform.collapseTimer = null;
      if (platform.moving) {
        platform.x = platform.startX;
        platform.y = platform.startY;
      }
    }
    for (const obstacle of activeMovingObstacles) {
      if (obstacle.startY != null) obstacle.y = obstacle.startY;
      obstacle.x = obstacle.startX;
    }
    if (activeClosingGate) {
      activeClosingGate.x = activeClosingGate.startX;
      activeClosingGate.y = activeClosingGate.startY;
      activeClosingGate.closed = false;
    }
    if (activeBoss) {
      activeBoss.x = activeBoss.startX;
      activeBoss.y = activeBoss.startY;
      activeBoss.health = activeBoss.maxHealth;
      activeBoss.hitCooldown = 0;
      activeBoss.hitFlash = 0;
      activeBoss.defeated = false;
      activeBoss.pattern = 'zigzag';
    }
    for (const hazard of activeFireHazards) {
      hazard.active = currentPhase === 27 || currentPhase === 30 || currentPhase === 32 || currentPhase === 33 || Math.sin((now / hazard.period) * Math.PI * 2 + hazard.phase) > -.22;
    }
    for (const zone of activeWindZones) zone.inside = false;
    for (const laser of activeLasers) {
      laser.x = laser.startX;
      laser.y = laser.startY;
      laser.active = laser.alwaysOn || Math.sin((now / laser.period) * Math.PI * 2 + laser.phase) > -.12;
    }
    for (const hazard of activeRotatingHazards) hazard.angle = hazard.startAngle;
    resetFallingBlocks();
    completionCard.hidden = true;
    canvasTip.style.display = 'flex';
    canvasTip.style.opacity = '1';
    gameMessage.innerHTML = '<span class="message-dot"></span> Ready when you are — press a move key to start!';
    input.left = false;
    input.right = false;
    input.jumpHeld = false;
    input.attackHeld = false;
    updateHud();
    canvas.focus({ preventScroll: true });
  }

  function selectPhase(phase) {
    if (phase === 2 && !phase2Unlocked) return;
    if (phase === 3 && !phase3Unlocked) return;
    if (phase === 4 && !phase4Unlocked) return;
    if (phase === 5 && !phase5Unlocked) return;
    if (phase === 6 && !phase6Unlocked) return;
    if (phase === 7 && !phase7Unlocked) return;
    if (phase === 8 && !level2Unlocked) return;
    if (phase === 9 && !phase9Unlocked) return;
    if (phase === 10 && !phase10Unlocked) return;
    if (phase === 11 && !phase11Unlocked) return;
    if (phase === 12 && !phase12Unlocked) return;
    if (phase === 13 && !phase13Unlocked) return;
    if (phase === 14 && !phase14Unlocked) return;
    if (phase === 15 && !phase15Unlocked) return;
    if (phase === 16 && !phase16Unlocked) return;
    if (phase === 17 && !phase17Unlocked) return;
    if (phase === 18 && !phase18Unlocked) return;
    if (phase === 19 && !phase19Unlocked) return;
    if (phase === 20 && !phase20Unlocked) return;
    if (phase === 21 && !phase21Unlocked) return;
    if (phase === 22 && !phase22Unlocked) return;
    if (phase === 23 && !phase23Unlocked) return;
    if (phase === 24 && !phase24Unlocked) return;
    if (phase === 25 && !phase25Unlocked) return;
    if (phase === 26 && !phase26Unlocked) return;
    if (phase === 27 && !phase27Unlocked) return;
    if (phase === 28 && !phase28Unlocked) return;
    if (phase === 29 && !phase29Unlocked) return;
    if (phase === 30 && !phase30Unlocked) return;
    if (phase === 31 && !phase31Unlocked) return;
    if (phase === 32 && !phase32Unlocked) return;
    if (phase === 33 && !phase33Unlocked) return;
    if (phase === 34 && !phase34Unlocked) return;
    if (phase === 35 && !phase35Unlocked) return;
    canvasTip.innerHTML = '<span class="tip-key">←</span><span class="tip-key">→</span> or <span class="tip-key">A</span><span class="tip-key">D</span> move <i>·</i> <span class="tip-key">SPACE</span> / <span class="tip-key">W</span> jump';
    currentPhase = phase;
    document.querySelector('.game-shell').classList.toggle('shadow-theme', phase === 19);
    document.querySelector('.game-shell').classList.toggle('magnetic-theme', phase === 20);
    document.querySelector('.game-shell').classList.toggle('space-theme', phase === 21 || phase === 23);
    document.querySelector('.game-shell').classList.toggle('rocket-theme', phase === 22);
    document.querySelector('.game-shell').classList.toggle('black-hole-theme', phase === 24);
    document.querySelector('.game-shell').classList.toggle('station-theme', phase === 25);
    document.querySelector('.game-shell').classList.toggle('meteor-theme', phase === 26);
    document.querySelector('.game-shell').classList.toggle('alien-theme', phase === 27);
    document.querySelector('.game-shell').classList.toggle('cyber-theme', phase === 28);
    document.querySelector('.game-shell').classList.toggle('hologram-theme', phase === 29);
    document.querySelector('.game-shell').classList.toggle('robot-theme', phase === 30);
    document.querySelector('.game-shell').classList.toggle('maze-theme', phase === 31);
    document.querySelector('.game-shell').classList.toggle('laser-theme', phase === 32);
    document.querySelector('.game-shell').classList.toggle('boss-theme', phase === 33);
    document.querySelector('.game-shell').classList.toggle('escape-theme', phase === 34);
    document.querySelector('.game-shell').classList.toggle('final-theme', phase === 35);
    gravityDirection = 1;
    activeLasers = [];
    activeRotatingHazards = [];
    activePortals = [];
    activeCeilings = [];
    activeGravityZones = [];
    activeBlackHoles = [];
    activeBoss = null;
    activeClosingGate = null;
    activeFallingBlocks = [];
    activeFireHazards = [];
    activeWindZones = [];
    activeWaterZones = [];
    activeLava = null;
    activeDoors = [];
    activeKeys = [];
    if (phase === 2) {
      WORLD_W = 5200;
      FINISH_X = 5020;
      activeGround = phase2Ground;
      activePlatforms = phase2Platforms;
      activeCrates = [];
      activeSpikes = phase2Spikes;
      activeCoins = phase2Coins;
      activeMovingObstacles = phase2MovingObstacles;
      activeCheckpoints = [1450, 2620, 3790, 4400];
      phaseLabel.textContent = 'PHASE 2';
      phaseName.textContent = 'TEMPORARY PLATFORMS';
      gameEyebrow.textContent = 'WATCH YOUR STEP';
      gameTitle.innerHTML = 'Don’t blink <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'One landing per platform. Read the gaps, dodge the crawlers, and keep moving.';
      canvas.setAttribute('aria-label', 'Phase 2 platform game. Temporary platforms disappear after one landing. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Phase 2 platform game');
    } else if (phase === 3) {
      WORLD_W = 6000;
      FINISH_X = 5820;
      activeGround = phase3Ground;
      activePlatforms = phase3Platforms;
      activeCrates = [];
      activeSpikes = phase3Spikes;
      activeCoins = phase3Coins;
      activeMovingObstacles = phase3MovingObstacles;
      activeCheckpoints = [900, 1890, 2430, 3540];
      phaseLabel.textContent = 'PHASE 3';
      phaseName.textContent = 'MASTERED THE CHALLENGE';
      gameEyebrow.textContent = 'A TRUE TEST OF SKILL';
      gameTitle.innerHTML = 'The final countdown <span aria-hidden="true">⏳</span>';
      gameSubtitle.textContent = 'Every jump matters. Outsmart the obstacles and reach the flag.';
      canvas.setAttribute('aria-label', 'Phase 3 platform game. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Phase 3 platform game');
    } else if (phase === 4) {
      WORLD_W = 6500;
      FINISH_X = 6260;
      activeGround = phase4Ground;
      activePlatforms = phase4Platforms;
      activeCrates = [];
      activeSpikes = phase4Traps;
      activeCoins = phase4Coins;
      activeMovingObstacles = phase4MovingObstacles;
      activeCheckpoints = [1180, 2230, 3300, 4820];
      phaseLabel.textContent = 'PHASE 4';
      phaseName.textContent = 'TRAPS AND TRICKS';
      gameEyebrow.textContent = 'A TRUE TEST OF SKILL';
      gameTitle.innerHTML = 'The final countdown <span aria-hidden="true">⏳</span>';
      gameSubtitle.textContent = 'Every jump matters. Outsmart the obstacles and reach the flag.';
      canvas.setAttribute('aria-label', 'Phase 4 platform game. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Phase 4 platform game');
    } else if (phase === 5) {
      WORLD_W = 6900;
      FINISH_X = 6620;
      activeGround = phase5Ground;
      activePlatforms = phase5Platforms;
      activeCrates = [];
      activeSpikes = phase5Traps;
      activeCoins = phase5Coins;
      activeMovingObstacles = phase5MovingObstacles;
      activeCheckpoints = [1040, 1970, 2920, 4350, 5780];
      phaseLabel.textContent = 'PHASE 5';
      phaseName.textContent = 'ADVANCED PLATFORM CHALLENGE';
      gameEyebrow.textContent = 'THE EXTREME COURSE';
      gameTitle.innerHTML = 'Speed & precision <span aria-hidden="true">⚡</span>';
      gameSubtitle.textContent = 'Faster hazards, wider gaps, and one-shot platforms demand perfect timing.';
      canvas.setAttribute('aria-label', 'Phase 5 platform game. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Phase 5 platform game');
    } else if (phase === 6) {
      WORLD_W = 7180;
      FINISH_X = 6820;
      activeGround = phase6Ground;
      activePlatforms = phase6Platforms;
      activeCrates = [];
      activeSpikes = phase6Traps;
      activeCoins = phase6Coins;
      activeMovingObstacles = phase6MovingObstacles;
      activeCheckpoints = [1120, 2150, 3190, 4230, 5260, 6280];
      phaseLabel.textContent = 'PHASE 6';
      phaseName.textContent = 'DISAPPEARING PLATFORMS';
      gameEyebrow.textContent = 'TIME IS RUNNING OUT';
      gameTitle.innerHTML = 'Don’t look down <span aria-hidden="true">⌛</span>';
      gameSubtitle.textContent = 'Platforms vanish shortly after landing. Move fast, watch the traps, and keep your balance.';
      canvas.setAttribute('aria-label', 'Phase 6 platform game. Platforms disappear shortly after landing. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Phase 6 platform game');
    } else if (phase === 7) {
      WORLD_W = 8370;
      FINISH_X = 8000;
      activeGround = phase7Ground;
      activePlatforms = phase7Platforms;
      activeCrates = [];
      activeSpikes = phase7Traps;
      activeCoins = phase7Coins;
      activeMovingObstacles = phase7MovingObstacles;
      activeCheckpoints = [1040, 1960, 2870, 3770, 4670, 5570, 6470, 7370];
      phaseLabel.textContent = 'PHASE 7';
      phaseName.textContent = 'LEVEL 1 FINAL CHALLENGE';
      gameEyebrow.textContent = 'ONE LAST RUN';
      gameTitle.innerHTML = 'The grand finale <span aria-hidden="true">✦</span>';
      gameSubtitle.textContent = 'The platforms vanish faster, the gaps stretch farther, and every hazard is moving.';
      canvas.setAttribute('aria-label', 'Phase 7 final challenge. Platforms disappear shortly after landing. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Phase 7 final challenge');
    } else if (phase === 8) {
      WORLD_W = 7540;
      FINISH_X = 7360;
      activeGround = phase8Ground;
      activePlatforms = phase8Platforms;
      activeCrates = [];
      activeSpikes = phase8Traps;
      activeCoins = phase8Coins;
      activeMovingObstacles = phase8MovingObstacles;
      activeCheckpoints = [1480, 2780, 4060, 5340, 6620];
      phaseLabel.textContent = 'LEVEL 2 · PHASE 8';
      phaseName.textContent = 'MOVING PLATFORMS';
      gameEyebrow.textContent = 'WELCOME TO THE GRID';
      gameTitle.innerHTML = 'Neon transfer <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Ride shifting platforms through the grid, leap the gaps, and avoid the security drones.';
      canvas.setAttribute('aria-label', 'Level 2 Phase 8 moving platforms challenge. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 2 Phase 8 platform game');
    } else if (phase === 9) {
      WORLD_W = 9140;
      FINISH_X = 8880;
      activeGround = phase9Ground;
      activePlatforms = phase9Platforms;
      activeCrates = [];
      activeSpikes = phase9Traps;
      activeCoins = phase9Coins;
      activeMovingObstacles = phase9MovingObstacles;
      activeLasers = phase9Lasers;
      activeCheckpoints = [1410, 2660, 3900, 5150, 6400, 7650];
      phaseLabel.textContent = 'LEVEL 2 · PHASE 9';
      phaseName.textContent = 'LASER TRAP CHALLENGE';
      gameEyebrow.textContent = 'SECURITY GRID ACTIVE';
      gameTitle.innerHTML = 'Run the gauntlet <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Read the laser cycles, dodge the moving barriers, and time every leap.';
      canvas.setAttribute('aria-label', 'Level 2 Phase 9 laser trap challenge. Avoid active laser beams. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 2 Phase 9 laser challenge');
    } else if (phase === 10) {
      WORLD_W = 10165;
      FINISH_X = 9740;
      activeGround = phase10Ground;
      activePlatforms = phase10Platforms;
      activeCrates = [];
      activeSpikes = phase10Traps;
      activeCoins = phase10Coins;
      activeMovingObstacles = phase10MovingObstacles;
      activeLasers = [];
      activeCheckpoints = [1645, 3170, 4725, 6265, 7815, 9365];
      phaseLabel.textContent = 'LEVEL 2 · PHASE 10';
      phaseName.textContent = 'MOVING ENEMY CHALLENGE';
      gameEyebrow.textContent = 'NEON SECURITY GRID';
      gameTitle.innerHTML = 'Bots on the run <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Read each bot’s movement, leap the floor traps, and keep moving across one-landing platforms.';
      canvas.setAttribute('aria-label', 'Level 2 Phase 10 moving enemy challenge. Avoid patrol, hovering, and zigzag security bots and floor traps. Temporary platforms disappear after one landing. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 2 Phase 10 moving enemy challenge');
    } else if (phase === 11) {
      WORLD_W = 11020;
      FINISH_X = 10840;
      activeGround = phase11Ground;
      activePlatforms = phase11Platforms;
      activeCrates = [];
      activeSpikes = phase11Traps;
      activeCoins = phase11Coins;
      activeMovingObstacles = phase11MovingObstacles;
      activeDoors = phase11Doors;
      activeKeys = phase11Keys;
      activeCheckpoints = [1320, 2520, 3720, 4920, 6120, 7320, 8520, 9720, 10320];
      phaseLabel.textContent = 'LEVEL 2 · PHASE 11';
      phaseName.textContent = 'SECURITY DOOR CHALLENGE';
      gameEyebrow.textContent = 'ACCESS CONTROL ACTIVE';
      gameTitle.innerHTML = 'Unlock the grid <span aria-hidden="true">⌑</span>';
      gameSubtitle.textContent = 'Find each matching access key to open its security door. Watch the moving guards and one-landing platforms.';
      canvas.setAttribute('aria-label', 'Level 2 Phase 11 security door challenge. Collect each key to open its matching security door. Avoid moving obstacles and floor traps. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 2 Phase 11 security door challenge');
    } else if (phase === 12) {
      WORLD_W = 11800;
      FINISH_X = 11520;
      activeGround = phase12Ground;
      activePlatforms = phase12Platforms;
      activeCrates = [];
      activeSpikes = phase12Traps;
      activeCoins = phase12Coins;
      activeMovingObstacles = [];
      activeLasers = phase12Lasers;
      activeRotatingHazards = phase12RotatingHazards;
      activeCheckpoints = [1600, 2800, 4000, 5200, 6400, 7600, 8800, 10000, 10900];
      phaseLabel.textContent = 'LEVEL 2 · PHASE 12';
      phaseName.textContent = 'ELECTRIC TRAP CHALLENGE';
      gameEyebrow.textContent = 'HIGH VOLTAGE GRID ACTIVE';
      gameTitle.innerHTML = 'Power surge <span aria-hidden="true">⚡</span>';
      gameSubtitle.textContent = 'Time your jumps through pulsing shock barriers, spinning blades, floor traps, and one-landing platforms.';
      canvas.setAttribute('aria-label', 'Level 2 Phase 12 electric trap challenge. Avoid pulsing electric barriers, rotating hazards, and floor traps. Temporary platforms disappear after one landing. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 2 Phase 12 electric trap challenge');
    } else if (phase === 13) {
      WORLD_W = 9700;
      FINISH_X = 9290;
      activeGround = phase13Ground;
      activePlatforms = phase13Platforms;
      activeCrates = [];
      activeSpikes = phase13Traps;
      activeCoins = phase13Coins;
      activeMovingObstacles = phase13MovingObstacles;
      activePortals = phase13Portals;
      activeCheckpoints = [1030, 1990, 2950, 3920, 4870, 5820, 6770, 7720, 8670];
      phaseLabel.textContent = 'LEVEL 2 · PHASE 13';
      phaseName.textContent = 'TELEPORTATION CHALLENGE';
      gameEyebrow.textContent = 'PORTAL NETWORK ONLINE';
      gameTitle.innerHTML = 'Across the rift <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Use linked portals to cross fractured platforms, dodge security drones, and leap the electric traps.';
      canvas.setAttribute('aria-label', 'Level 2 Phase 13 teleportation challenge. Touch linked portals to warp between locations. Avoid moving obstacles and electric floor traps. Temporary platforms disappear after one landing. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 2 Phase 13 teleportation challenge');
    } else if (phase === 14) {
      WORLD_W = 9200;
      FINISH_X = 8690;
      activeGround = phase14Ground;
      activePlatforms = phase14Platforms;
      activeCrates = [];
      activeSpikes = phase14Traps;
      activeCoins = phase14Coins;
      activeMovingObstacles = phase14MovingObstacles;
      activeCeilings = phase14Ceilings;
      activeGravityZones = phase14GravityZones;
      activeCheckpoints = [1150, 2250, 3420, 4580, 5740, 6900, 8060, 8500];
      phaseLabel.textContent = 'LEVEL 2 · PHASE 14';
      phaseName.textContent = 'GRAVITY SHIFT CHALLENGE';
      gameEyebrow.textContent = 'GRAVITY SYSTEM ONLINE';
      gameTitle.innerHTML = 'Upside down <span aria-hidden="true">↕</span>';
      gameSubtitle.textContent = 'Enter blue inversion fields to run along the ceiling, then return to normal gravity for the next stretch.';
      canvas.setAttribute('aria-label', 'Level 2 Phase 14 gravity challenge. Walk into gravity zones to switch between floor and ceiling gravity. Jump, avoid moving obstacles and electric traps, and cross disappearing platforms. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 2 Phase 14 gravity shift challenge');
    } else if (phase === 15) {
      WORLD_W = 8600;
      FINISH_X = 8420;
      activeGround = phase15Ground;
      activePlatforms = phase15Platforms;
      activeCrates = [];
      activeSpikes = phase15Traps;
      activeCoins = phase15Coins;
      activeMovingObstacles = phase15MovingObstacles;
      activeFallingBlocks = phase15FallingBlocks;
      activeCheckpoints = [1000, 2100, 3200, 4300, 5400, 6500, 7600];
      phaseLabel.textContent = 'LEVEL 3 · PHASE 15';
      phaseName.textContent = 'ICY FRONTIER CHALLENGE';
      gameEyebrow.textContent = 'FROST SYSTEMS ONLINE';
      gameTitle.innerHTML = 'Frost frontier <span aria-hidden="true">❄</span>';
      gameSubtitle.textContent = 'Glide across slick ice, outrun falling blocks, and keep moving over one-landing platforms.';
      canvas.setAttribute('aria-label', 'Level 3 Phase 15 icy platform challenge. Slippery paths reduce traction. Avoid falling ice blocks, moving obstacles, floor traps, and gaps. Temporary platforms disappear after one landing. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 3 Phase 15 icy challenge');
    } else if (phase === 16) {
      WORLD_W = 9000;
      FINISH_X = 8840;
      activeGround = phase16Ground;
      activePlatforms = phase16Platforms;
      activeCrates = [];
      activeSpikes = phase16Traps;
      activeCoins = phase16Coins;
      activeMovingObstacles = phase16MovingObstacles;
      activeFireHazards = phase16FireHazards;
      activeLava = phase16Lava;
      activeCheckpoints = [1000, 2080, 3160, 4240, 5320, 6400, 7480, 8560];
      phaseLabel.textContent = 'LEVEL 3 · PHASE 16';
      phaseName.textContent = 'RISING LAVA CHALLENGE';
      gameEyebrow.textContent = 'THERMAL CORE OVERLOAD';
      gameTitle.innerHTML = 'Lava run <span aria-hidden="true">🔥</span>';
      gameSubtitle.textContent = 'Keep moving as the lava rises, time your jumps past fire vents, and cross the narrow moving bridges.';
      canvas.setAttribute('aria-label', 'Level 3 Phase 16 fire and lava platform challenge. Avoid rising lava, timed fire vents, moving fire hazards, and floor traps. Temporary platforms disappear after one landing. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 3 Phase 16 rising lava challenge');
    } else if (phase === 17) {
      WORLD_W = 9260;
      FINISH_X = 9080;
      activeGround = phase17Ground;
      activePlatforms = phase17Platforms;
      activeCrates = [];
      activeSpikes = phase17Traps;
      activeCoins = phase17Coins;
      activeMovingObstacles = phase17FloatingObstacles;
      activeWindZones = phase17WindZones;
      activeCheckpoints = [1000, 2080, 3160, 4240, 5320, 6400, 7480, 8560];
      phaseLabel.textContent = 'LEVEL 3 · PHASE 17';
      phaseName.textContent = 'WIND GAUNTLET';
      gameEyebrow.textContent = 'UPDRAFTS INCOMING';
      gameTitle.innerHTML = 'Skybound <span aria-hidden="true">〰</span>';
      gameSubtitle.textContent = 'Read the gusts, ride the updrafts, and keep your footing on narrow moving platforms.';
      canvas.setAttribute('aria-label', 'Level 3 Phase 17 wind platform challenge. Strong wind zones push the player horizontally and vertically. Avoid floating obstacles and floor traps, and cross gaps using temporary and moving platforms. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 3 Phase 17 wind challenge');
    } else if (phase === 18) {
      WORLD_W = 9300;
      FINISH_X = 9120;
      activeGround = phase18Ground;
      activePlatforms = phase18Platforms;
      activeCrates = [];
      activeSpikes = phase18Traps;
      activeCoins = phase18Coins;
      activeMovingObstacles = phase18MovingObstacles;
      activeWaterZones = phase18WaterZones;
      activeCheckpoints = [1000, 2120, 3240, 4360, 5480, 6600, 7720, 8840];
      phaseLabel.textContent = 'LEVEL 3 · PHASE 18';
      phaseName.textContent = 'RISING TIDE CHALLENGE';
      gameEyebrow.textContent = 'AQUATIC SYSTEMS ONLINE';
      gameTitle.innerHTML = 'Into the blue <span aria-hidden="true">≈</span>';
      gameSubtitle.textContent = 'Swim through shifting tides, dodge underwater hazards, and keep moving across floating, one-landing platforms.';
      canvas.setAttribute('aria-label', 'Level 3 Phase 18 water platform challenge. Rising and falling water zones reduce gravity and slow movement. Tap Space, W, or Up to swim upward. Avoid underwater moving hazards, floor traps, and gaps. Temporary platforms disappear after one landing. Use left and right arrows or A and D to move. Reach the finish flag to unlock Phase 19.');
      document.getElementById('game').setAttribute('aria-label', 'Level 3 Phase 18 rising tide challenge');
    } else if (phase === 19) {
      WORLD_W = 9300;
      FINISH_X = 9120;
      activeGround = phase19Ground;
      activePlatforms = phase19Platforms;
      activeCrates = [];
      activeSpikes = phase19Traps;
      activeCoins = phase19Coins;
      activeMovingObstacles = phase19MovingObstacles;
      activeCheckpoints = [1000, 2120, 3240, 4360, 5480, 6600, 7720, 9000];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 19';
      phaseName.textContent = 'SHADOW GAUNTLET';
      gameEyebrow.textContent = 'THE SHADOWS ARE MOVING';
      gameTitle.innerHTML = 'Into the dark <span aria-hidden="true">☾</span>';
      gameSubtitle.textContent = 'Read the hidden steps, outrun living shadows, and cross each gap before the platforms vanish.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 19 shadow platform challenge. Reveal invisible platforms by approaching them, leap across gaps on temporary platforms, and avoid moving shadow hazards. Use left and right arrows or A and D to move. Press Space or W to jump. Reach the finish flag to unlock Phase 20.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 19 shadow gauntlet');
    } else if (phase === 20) {
      WORLD_W = 10000;
      FINISH_X = 9780;
      activeGround = phase20Ground;
      activePlatforms = phase20Platforms;
      activeCrates = [];
      activeSpikes = phase20Traps;
      activeCoins = phase20Coins;
      activeMovingObstacles = phase20MagneticObstacles;
      activeCheckpoints = [1000, 2200, 3400, 4600, 5800, 7000, 8200, 9400];
      phaseLabel.textContent = 'LEVEL 5 · PHASE 20';
      phaseName.textContent = 'MAGNETIC GAUNTLET';
      gameEyebrow.textContent = 'POLARITY SYSTEMS ONLINE';
      gameTitle.innerHTML = 'Polarity shift <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Attract and repel magnetic platforms, ride shifting ledges, and dodge charged drones across the gaps.';
      canvas.setAttribute('aria-label', 'Level 5 Phase 20 futuristic magnetic platform challenge. Magnetic platforms and charged drones attract or repel the player. Cross gaps using moving and temporary platforms, avoid magnetic hazards, collect stars, and reach the finish flag to unlock Phase 21. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 5 Phase 20 magnetic gauntlet');
    } else if (phase === 21) {
      WORLD_W = 10000;
      FINISH_X = 9780;
      activeGround = phase21Ground;
      activePlatforms = phase21Platforms;
      activeCrates = [];
      activeSpikes = phase21Traps;
      activeCoins = phase21Coins;
      activeMovingObstacles = phase21MovingObstacles;
      activeCheckpoints = [1030, 2130, 3230, 4330, 5430, 6530, 7630, 8730];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 21';
      phaseName.textContent = 'ORBITAL GAUNTLET';
      gameEyebrow.textContent = 'LOW-GRAVITY SYSTEMS ONLINE';
      gameTitle.innerHTML = 'Across the stars <span aria-hidden="true">✦</span>';
      gameSubtitle.textContent = 'Float between drifting platforms, leap long gaps, and dodge asteroids on your way to the orbital finish.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 21 space platform challenge. Low gravity creates higher, longer jumps. Cross gaps using floating and temporary platforms, avoid moving asteroids and space hazards, collect stars, and reach the finish flag to unlock Phase 22. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 21 orbital gauntlet');
    } else if (phase === 22) {
      WORLD_W = 10000;
      FINISH_X = 9780;
      activeGround = phase22Ground;
      activePlatforms = phase22Platforms;
      activeCrates = [];
      activeSpikes = phase22Traps;
      activeCoins = phase22Coins;
      activeMovingObstacles = phase22MovingObstacles;
      activeCheckpoints = [930, 1880, 2830, 3780, 4730, 5680, 6630, 7580, 8530];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 22';
      phaseName.textContent = 'ROCKET LAUNCH';
      gameEyebrow.textContent = 'LAUNCH SEQUENCE ACTIVE';
      gameTitle.innerHTML = 'Ignition <span aria-hidden="true">▲</span>';
      gameSubtitle.textContent = 'Land on rocket pads to blast upward, ride shifting platforms, and dodge asteroids across the launch corridor.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 22 rocket launch challenge. Rocket launch platforms boost the player upward. Cross gaps using temporary and moving platforms, avoid moving asteroids and space hazards, collect stars, and reach the finish flag to unlock Phase 23. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 22 rocket launch');
    } else if (phase === 23) {
      WORLD_W = 10000;
      FINISH_X = 9800;
      activeGround = phase23Ground;
      activePlatforms = phase23Platforms;
      activeCrates = [];
      activeSpikes = phase23Traps;
      activeCoins = phase23Coins;
      activeMovingObstacles = phase23MovingObstacles;
      activeCeilings = phase23Ceilings;
      activeGravityZones = phase23GravityZones;
      activeCheckpoints = [940, 1930, 2950, 3970, 4990, 6010, 7030, 8050, 9070];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 23';
      phaseName.textContent = 'GRAVITY CURRENT';
      gameEyebrow.textContent = 'GRAVITY FIELD SHIFTING';
      gameTitle.innerHTML = 'Orbital inversion <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Read changing gravity zones, land on gravity-switch pads, and ride moving or temporary platforms through the asteroid corridor.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 23 gravity current challenge. Changing gravity zones switch between floor and ceiling movement. Gravity-switch platforms invert gravity, while moving and temporary platforms cross gaps. Avoid floating asteroids and space obstacles, collect stars, and reach the finish flag to unlock Phase 24. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 23 gravity current');
    } else if (phase === 24) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase24Ground;
      activePlatforms = phase24Platforms;
      activeCrates = [];
      activeSpikes = phase24Traps;
      activeCoins = phase24Coins;
      activeMovingObstacles = phase24MovingObstacles;
      activeBlackHoles = phase24BlackHoles;
      activeCheckpoints = [980, 1960, 2940, 3920, 4900, 5880, 6860, 7840, 8820];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 24';
      phaseName.textContent = 'EVENT HORIZON';
      gameEyebrow.textContent = 'BLACK-HOLE FIELD ACTIVE';
      gameTitle.innerHTML = 'Into the void <span aria-hidden="true">◉</span>';
      gameSubtitle.textContent = 'Fight the pull of black holes, ride shifting and temporary platforms, and dodge asteroids on the way to the finish.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 24 black-hole challenge. Black holes pull the player toward their center. Cross gaps using temporary and moving platforms, avoid asteroids and space obstacles, collect stars, and reach the finish flag to unlock Phase 25. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 24 event horizon');
    } else if (phase === 25) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase25Ground;
      activePlatforms = phase25Platforms;
      activeCrates = [];
      activeSpikes = phase25Traps;
      activeCoins = phase25Coins;
      activeMovingObstacles = phase25Drones;
      activeLasers = phase25Lasers;
      activeCheckpoints = [980, 1970, 2970, 3970, 4970, 5970, 6970, 7970, 8970];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 25';
      phaseName.textContent = 'STATION CORE';
      gameEyebrow.textContent = 'SECURITY NETWORK ACTIVE';
      gameTitle.innerHTML = 'Station breach <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Ride rotating platforms and moving elevators, evade laser grids and security drones, and cross the station gaps.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 25 futuristic space station challenge. Ride rotating platforms and moving elevators, cross gaps on temporary platforms, and avoid laser obstacles and security drones. Use left and right arrows or A and D to move. Press Space or W to jump. Reach the finish flag to unlock Phase 26.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 25 station core');
    } else if (phase === 26) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase26Ground;
      activePlatforms = phase26Platforms;
      activeCrates = [];
      activeSpikes = phase26Traps;
      activeCoins = phase26Coins;
      activeMovingObstacles = phase26Meteors;
      activeLasers = phase26Lasers;
      activeCheckpoints = [970, 1960, 2950, 3940, 4930, 5920, 6910, 7900, 8890];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 26';
      phaseName.textContent = 'METEOR STORM';
      gameEyebrow.textContent = 'METEOR SHOWER INCOMING';
      gameTitle.innerHTML = 'Fire from the void <span aria-hidden="true">☄</span>';
      gameSubtitle.textContent = 'Cross dangerous gaps, evade laser grids, and outrun falling meteors on temporary and moving platforms.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 26 meteor shower challenge. Falling meteors move across the level as hazards. Cross dangerous gaps using temporary and moving platforms, avoid laser obstacles, collect stars, and reach the finish flag to unlock Phase 27. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 26 meteor storm');
    } else if (phase === 27) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase27Ground;
      activePlatforms = phase27Platforms;
      activeCrates = [];
      activeSpikes = phase27Traps;
      activeCoins = phase27Coins;
      activeMovingObstacles = phase27Creatures;
      activeFireHazards = phase27AlienPlants;
      activeCheckpoints = [960, 1950, 2950, 3950, 4950, 5950, 6950, 7950, 8950];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 27';
      phaseName.textContent = 'ALIEN FRONTIER';
      gameEyebrow.textContent = 'EXOTIC LIFE DETECTED';
      gameTitle.innerHTML = 'World of wonder <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Cross colorful gaps, dodge wandering alien creatures and venom plants, and ride temporary and moving platforms.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 27 alien planet challenge. Alien creatures use hover, sweep, and zigzag movement patterns. Avoid alien plants, space traps, and challenging gaps using temporary and moving platforms. Use left and right arrows or A and D to move. Press Space or W to jump. Reach the finish flag to unlock Phase 28.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 27 alien frontier');
    } else if (phase === 28) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase28Ground;
      activePlatforms = phase28Platforms;
      activeCrates = [];
      activeSpikes = phase28Traps;
      activeCoins = phase28Coins;
      activeMovingObstacles = phase28Drones;
      activeLasers = phase28Lasers;
      activeCheckpoints = [970, 1960, 2960, 3960, 4960, 5960, 6960, 7960, 8960];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 28';
      phaseName.textContent = 'CYBER CITY';
      gameEyebrow.textContent = 'NEON GRID ACTIVE';
      gameTitle.innerHTML = 'City of signals <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Ride neon moving platforms and elevators, evade laser grids and flying drones, and cross the cyber-city gaps.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 28 futuristic cyber-city challenge. Ride neon moving platforms and elevators, cross gaps on temporary platforms, and avoid laser obstacles and flying drones. Use left and right arrows or A and D to move. Press Space or W to jump. Reach the finish flag to unlock Phase 29.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 28 cyber city');
    } else if (phase === 29) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase29Ground;
      activePlatforms = phase29Platforms;
      activeCrates = [];
      activeSpikes = phase29Traps;
      activeCoins = phase29Coins;
      activeMovingObstacles = phase29Enemies;
      activeLasers = phase29Lasers;
      activeCheckpoints = [970, 1960, 2960, 3960, 4960, 5960, 6960, 7960, 8960];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 29';
      phaseName.textContent = 'HOLOGRAM GRID';
      gameEyebrow.textContent = 'HOLOGRAM MATRIX ONLINE';
      gameTitle.innerHTML = 'Projected worlds <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Read flickering hologram platforms, ride moving ledges, and evade laser traps and holographic enemies.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 29 hologram challenge. Holographic platforms appear and disappear. Cross gaps using temporary and moving platforms, avoid laser traps and holographic enemies, collect stars, and reach the finish flag to unlock Phase 30. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 29 hologram grid');
    } else if (phase === 30) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase30Ground;
      activePlatforms = phase30Platforms;
      activeCrates = [];
      activeSpikes = phase30Traps;
      activeCoins = phase30Coins;
      activeMovingObstacles = phase30Robots;
      activeLasers = phase30Lasers;
      activeFireHazards = phase30ElectricHazards;
      activeCheckpoints = [970, 1960, 2960, 3960, 4960, 5960, 6960, 7960, 8960];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 30';
      phaseName.textContent = 'ROBOT NETWORK';
      gameEyebrow.textContent = 'CYBER ROBOT GRID ACTIVE';
      gameTitle.innerHTML = 'Machine uprising <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Outmaneuver moving robots, dodge electric traps and laser barriers, and cross the network gaps.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 30 cyber robot challenge. Moving robots use hover, sweep, and zigzag patterns. Cross gaps using temporary and moving platforms, avoid laser barriers and electric traps, collect stars, and reach the finish flag to unlock Phase 31. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 30 robot network');
    } else if (phase === 31) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase31Ground;
      activePlatforms = phase31Platforms;
      activeCrates = [];
      activeSpikes = phase31Traps;
      activeCoins = phase31Coins;
      activeMovingObstacles = phase31MovingObstacles;
      activeDoors = phase31Doors;
      activeKeys = phase31Keys;
      activeCheckpoints = [860, 1910, 2960, 4010, 5060, 6110, 7160, 8210, 9260];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 31';
      phaseName.textContent = 'DIGITAL MAZE';
      gameEyebrow.textContent = 'MAZE PROTOCOL ACTIVE';
      gameTitle.innerHTML = 'Decode the maze <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Find hidden paths, collect access keys, unlock maze doors, and dodge moving obstacles.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 31 digital maze challenge. Hidden paths reveal when approached. Collect keys to unlock matching doors, cross gaps using temporary and moving platforms, and avoid moving obstacles. Use left and right arrows or A and D to move. Press Space or W to jump. Reach the finish flag to unlock Phase 32.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 31 digital maze');
    } else if (phase === 32) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase32Ground;
      activePlatforms = phase32Platforms;
      activeCrates = [];
      activeSpikes = phase32Traps;
      activeCoins = phase32Coins;
      activeMovingObstacles = [];
      activeLasers = phase32Lasers;
      activeRotatingHazards = phase32RotatingLasers;
      activeFireHazards = phase32ElectricHazards;
      activeCheckpoints = [970, 1960, 2960, 3960, 4960, 5960, 6960, 7960, 8960];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 32';
      phaseName.textContent = 'LASER GRID';
      gameEyebrow.textContent = 'LASER MATRIX ACTIVE';
      gameTitle.innerHTML = 'Grid of light <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Cross moving and temporary platforms, evade moving laser barriers, rotating laser beams, and electric traps.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 32 laser-grid challenge. Moving laser barriers and rotating laser beams sweep across the level. Cross gaps using temporary and moving platforms, avoid electric traps, collect stars, and reach the finish flag to unlock Phase 33. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 32 laser grid');
    } else if (phase === 33) {
      WORLD_W = 4500;
      FINISH_X = 4300;
      activeGround = phase33Ground;
      activePlatforms = phase33Platforms;
      activeCrates = [];
      activeSpikes = phase33Traps;
      activeCoins = phase33Coins;
      activeMovingObstacles = [];
      activeLasers = phase33Lasers;
      activeFireHazards = phase33ElectricHazards;
      activeBoss = phase33Boss;
      activeCheckpoints = [900, 1800, 2700, 3600];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 33';
      phaseName.textContent = 'ULTIMATE BOSS';
      gameEyebrow.textContent = 'ROBOT OVERLORD ONLINE';
      gameTitle.innerHTML = 'The final machine <span aria-hidden="true">⌁</span>';
      gameSubtitle.textContent = 'Reach the robot overlord, press K or X to attack, dodge laser strikes and electric traps, and win the arena.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 33 ultimate boss arena. Reach the powerful robot boss and press K or X to attack. Dodge laser attacks and electric obstacles, use temporary and moving platforms, and defeat the boss to unlock Phase 34. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 33 ultimate boss arena');
      canvasTip.innerHTML = '<span class="tip-key">K</span> / <span class="tip-key">X</span> attack <i>·</i> <span class="tip-key">SPACE</span> / <span class="tip-key">W</span> jump';
    } else if (phase === 34) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase34Ground;
      activePlatforms = phase34Platforms;
      activeCrates = [];
      activeSpikes = phase34Traps;
      activeCoins = phase34Coins;
      activeMovingObstacles = phase34MovingObstacles;
      activeLasers = phase34Lasers;
      activeFireHazards = phase34ElectricHazards;
      activeClosingGate = phase34ClosingGate;
      activeCheckpoints = [930, 1920, 2910, 3900, 4890, 5880, 6870, 7860, 8850];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 34';
      phaseName.textContent = 'FINAL ESCAPE';
      gameEyebrow.textContent = 'ESCAPE SEQUENCE ACTIVE';
      gameTitle.innerHTML = 'The final countdown <span aria-hidden="true">⏳</span>';
      gameSubtitle.textContent = 'Outrun the closing gate, dodge lasers and electric traps, and cross the final escape corridor.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 34 final escape challenge. A closing gate advances behind the player. Cross gaps using temporary and moving platforms, avoid lasers, electric traps, and moving obstacles, collect stars, and reach the finish flag to unlock Phase 35. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 34 final escape');
    } else if (phase === 35) {
      WORLD_W = 10000;
      FINISH_X = 9820;
      activeGround = phase35Ground;
      activePlatforms = phase35Platforms;
      activeCrates = [];
      activeSpikes = phase35Traps;
      activeCoins = phase35Coins;
      activeMovingObstacles = phase35MovingObstacles;
      activeLasers = phase35Lasers;
      activeFireHazards = phase35ElectricHazards;
      activeBoss = phase35Boss;
      activeCheckpoints = [900, 1900, 2900, 3900, 4900, 5900, 6900, 7900, 8900];
      phaseLabel.textContent = 'LEVEL 4 · PHASE 35';
      phaseName.textContent = 'ULTIMATE FINAL';
      gameEyebrow.textContent = 'FINAL OVERLORD ONLINE';
      gameTitle.innerHTML = 'The ultimate final <span aria-hidden="true">✦</span>';
      gameSubtitle.textContent = 'Combine every skill: cross difficult gaps, evade lasers and electric traps, and defeat the final overlord.';
      canvas.setAttribute('aria-label', 'Level 4 Phase 35 ultimate final level. Cross difficult gaps using temporary and moving platforms, avoid lasers, electric traps, and moving obstacles, then reach and defeat the final boss with K or X. Collect stars, reach the finish flag, and complete the game. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Level 4 Phase 35 ultimate final');
      canvasTip.innerHTML = '<span class="tip-key">K</span> / <span class="tip-key">X</span> attack <i>·</i> <span class="tip-key">SPACE</span> / <span class="tip-key">W</span> jump';
    } else {
      WORLD_W = 4700;
      FINISH_X = 4480;
      activeGround = ground;
      activePlatforms = platforms;
      activeCrates = crates;
      activeSpikes = spikes;
      activeCoins = phase1Coins;
      activeMovingObstacles = [];
      activeCheckpoints = [1250, 2170, 3020, 3910];
      phaseLabel.textContent = 'PHASE 1';
      phaseName.textContent = 'FIRST STEPS';
      gameEyebrow.textContent = 'A LITTLE ADVENTURE';
      gameTitle.innerHTML = 'Sunny side up <span aria-hidden="true">☀</span>';
      gameSubtitle.textContent = 'Find your rhythm, grab the stars, and make it to the flag.';
      canvas.setAttribute('aria-label', 'Platform game. Use left and right arrows or A and D to move. Press Space or W to jump.');
      document.getElementById('game').setAttribute('aria-label', 'Phase 1 platform game');
    }
    updatePhaseNavigation();
    document.getElementById('restartButton').title = `Restart ${phaseLabel.textContent}`;
    restart();
  }

  document.getElementById('restartButton').addEventListener('click', restart);
  document.getElementById('playAgainButton').addEventListener('click', restart);
  phase1Button.addEventListener('click', () => selectPhase(1));
  phase2Button.addEventListener('click', () => selectPhase(2));
  phase3Button.addEventListener('click', () => selectPhase(3));
  phase4Button.addEventListener('click', () => selectPhase(4));
  phase5Button.addEventListener('click', () => selectPhase(5));
  phase6Button.addEventListener('click', () => selectPhase(6));
  phase7Button.addEventListener('click', () => selectPhase(7));
  phase8Button.addEventListener('click', () => selectPhase(8));
  phase9Button.addEventListener('click', () => selectPhase(9));
  phase10Button.addEventListener('click', () => selectPhase(10));
  phase11Button.addEventListener('click', () => selectPhase(11));
  phase12Button.addEventListener('click', () => selectPhase(12));
  phase13Button.addEventListener('click', () => selectPhase(13));
  phase14Button.addEventListener('click', () => selectPhase(14));
  phase15Button.addEventListener('click', () => selectPhase(15));
  phase16Button.addEventListener('click', () => selectPhase(16));
  phase17Button.addEventListener('click', () => selectPhase(17));
  phase18Button.addEventListener('click', () => selectPhase(18));
  phase19Button.addEventListener('click', () => selectPhase(19));
  phase20Button.addEventListener('click', () => selectPhase(20));
  phase21Button.addEventListener('click', () => selectPhase(21));
  phase22Button.addEventListener('click', () => selectPhase(22));
  phase23Button.addEventListener('click', () => selectPhase(23));
  phase24Button.addEventListener('click', () => selectPhase(24));
  phase25Button.addEventListener('click', () => selectPhase(25));
  phase26Button.addEventListener('click', () => selectPhase(26));
  phase27Button.addEventListener('click', () => selectPhase(27));
  phase28Button.addEventListener('click', () => selectPhase(28));
  phase29Button.addEventListener('click', () => selectPhase(29));
  phase30Button.addEventListener('click', () => selectPhase(30));
  phase31Button.addEventListener('click', () => selectPhase(31));
  phase32Button.addEventListener('click', () => selectPhase(32));
  phase33Button.addEventListener('click', () => selectPhase(33));
  phase34Button.addEventListener('click', () => selectPhase(34));
  phase35Button.addEventListener('click', () => selectPhase(35));
  canvas.addEventListener('pointerdown', () => canvas.focus({ preventScroll: true }));

  updateHud();
  requestAnimationFrame(frame);
})();
