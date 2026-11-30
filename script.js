(function () {
  "use strict";

  const STORAGE_KEY = "money_saathi_v2_state";

  const SVG_ICONS = {
    "basic-banking": `<svg viewBox="0 0 48 48" width="36" height="36" fill="none"><rect x="6" y="16" width="36" height="24" rx="4" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/><path d="M4 16L24 6L44 16H4Z" fill="#1D4ED8"/><rect x="14" y="23" width="4" height="11" rx="1" fill="#0F172A"/><rect x="22" y="23" width="4" height="11" rx="1" fill="#0F172A"/><rect x="30" y="23" width="4" height="11" rx="1" fill="#0F172A"/></svg>`,
    "savings-budgeting": `<svg viewBox="0 0 48 48" width="36" height="36" fill="none"><circle cx="24" cy="24" r="18" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/><circle cx="24" cy="24" r="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/><text x="24" y="28.5" text-anchor="middle" font-size="13" font-weight="bold" fill="#1D4ED8">₹</text></svg>`,
    "fraud-awareness": `<svg viewBox="0 0 48 48" width="36" height="36" fill="none"><path d="M24 5L40 11V23C40 33 32 40 24 43C16 40 8 33 8 23V11L24 5Z" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/><path d="M24 15V26" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="32" r="2" fill="#DC2626"/></svg>`,
    "local-language": `<svg viewBox="0 0 48 48" width="36" height="36" fill="none"><rect x="6" y="8" width="36" height="28" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/><path d="M16 41L22 36H16V41Z" fill="#1D4ED8"/><text x="24" y="26" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">A ಕ अ</text></svg>`,
    "interactive-quizzes": `<svg viewBox="0 0 48 48" width="36" height="36" fill="none"><rect x="8" y="6" width="32" height="36" rx="5" fill="#F1F5F9" stroke="#0F172A" stroke-width="2.5"/><path d="M15 17L18 20L24 14" stroke="#1D4ED8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 17H34M15 27H34M15 34H28" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    "digital-payment": `<svg viewBox="0 0 48 48" width="36" height="36" fill="none"><rect x="13" y="4" width="22" height="40" rx="4" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/><rect x="17" y="10" width="14" height="21" rx="2" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/><path d="M21 21L24 16L27 21H21Z" fill="#DC2626"/><circle cx="24" cy="37" r="2" fill="#0F172A"/></svg>`,
    "govt-schemes": `<svg viewBox="0 0 48 48" width="36" height="36" fill="none"><rect x="8" y="8" width="32" height="32" rx="5" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/><path d="M16 18H32M16 24H32M16 30H24" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="31" r="5" fill="#DC2626"/></svg>`
  };

  const UI_STRINGS = {
    en: {
      appName: "Money Saathi",
      tagline: "Banking Made Simple",
      defaultUserName: "Saathi",
      learnerRole: "Learner",
      welcomeUser: "Welcome, {name}!",
      navDashboard: "Dashboard",
      sidebarModules: "Modules",
      setupBtn: "Language & Audio Setup",
      headerVisual: "Read",
      headerAudio: "Listen",
      themeDark: "Dark",
      themeLight: "Light",
      backLanguage: "Language",
      step2Heading: "How would you like to learn?",
      step2Subtext: "Choose what feels comfortable. You can switch anytime.",
      visualCardTitle: "Read & Explore",
      visualCardDesc: "Clear cards, simple pictures, and optional Listen buttons.",
      audioCardTitle: "Learn by Listening",
      audioCardDesc: "Audio guide speaks everything aloud step by step — great if reading is hard.",
      listenLabel: "Listen",
      heroPill: "Free Banking Guide",
      heroTitle: "Welcome to Money Saathi, {name}",
      heroSubtitle: "Learn basic banking, saving, fraud protection, digital payments, and government schemes in simple words.",
      speakDashboard: "Hear Dashboard Guide",
      quickStart: "Start Module 1",
      progressTitle: "Your Learning Journey",
      progressText: "{done} of {total} modules finished",
      tipBadge: "Safety Alert",
      dashLangHeading: "Available Languages",
      dashLangSubtext: "Switch the entire Money Saathi website and audio guide anytime.",
      topicsHeading: "Available Modules",
      topicsSubheading: "Choose any module to start, or move to the next one. Attempting the quiz is optional.",
      legendSingle: "Module Finished",
      legendDouble: "Module + Quiz Done",
      startModule: "Start This Module",
      reviewModule: "Open Module",
      skipNextShort: "Next",
      statusNew: "Not started",
      statusSingle: "✓ Finished",
      statusDouble: "✓✓ Finished + Quiz",
      topicTag: "Module {n} of {total}",
      backDashboard: "Back to Dashboard",
      listenFullLesson: "Listen to Full Module",
      stepsTitle: "Step-by-Step Guide",
      stepWord: "Step {n}",
      rememberLabel: "Remember:",
      practiceBadge: "Hands-On Practice",
      hearInstructions: "Hear Instructions",
      decisionTitle: "Ready to finish this module?",
      decisionSubtitle: "Quiz below is optional. Finish the module for a single tick (✓), or also attempt the quiz for a double tick (✓✓).",
      decisionFinishedOnly: "Module finished (✓). You can also try the optional quiz below for a double tick (✓✓), or move on.",
      decisionFinishedBoth: "Great job! Module finished and quiz completed (✓✓).",
      finishModuleBtn: "Mark Module Finished",
      moduleFinishedDoneBtn: "Module Finished",
      skipToNextBtn: "Skip to Next Module",
      quizOptionalBadge: "Optional",
      quizTitle: "Quick Check (Optional)",
      quizIntro: "Attempting this quiz is optional. Completing all {total} questions adds a second tick (✓✓) once the module is finished.",
      quizProgress: "Answered: {done} / {total}",
      hubScore: "Score: {score} / {total} • Answered: {done} / {total}",
      hubReset: "Reset Quiz",
      prevTopic: "Previous",
      nextTopic: "Next Module",
      backHome: "Back to Dashboard",
      footer: "Money Saathi • Simple, safe banking education for everyone • Runs directly in your browser",
      profileModalTitle: "Your Profile",
      profileNameLabel: "Your Name",
      profLangLabel: "Language",
      profModeLabel: "Mode",
      profDoneLabel: "Finished",
      profileThemeSwitch: "Switch Dark / Light Theme",
      saveBtn: "Save",
      langDisplayName: "English",
      audioReady: "Audio Guide Ready",
      audioSpeaking: "Speaking...",
      audioPaused: "Paused",
      pause: "Pause",
      resume: "Resume",
      repeat: "Repeat",
      slowSpeed: "Slow (0.8x)",
      normalSpeed: "Normal (1.0x)",
      stop: "Stop",
      voiceUnavailable: "Note: Your browser may not have a built-in voice for this language on this device. Captions and sound cues remain active.",
      dashboardSpeech: "Welcome to Money Saathi. You have seven simple banking modules on the dashboard and sidebar: Basic Banking Education, Savings and Budgeting, Fraud Awareness, Local Language Support, Digital Payment Safety, Government Scheme Awareness, and Interactive Quizzes at the end. You can start any module or skip to the next one.",
      dailyTips: [
        "Never share your ATM PIN or OTP on a phone call, even if the caller says they are from the bank.",
        "You NEVER need to enter your UPI PIN to receive money in your account.",
        "Always count your cash and take back your debit card before leaving the ATM.",
        "Update your bank passbook once a month to check your balance and government benefits."
      ],
      previewLanguageSpeech: "This is English. Tap the English card to continue in English.",
      previewVisualSpeech: "Read and Explore mode shows clear text cards with pictures, and you can press Listen whenever you want.",
      previewAudioSpeech: "Learn by Listening mode reads every screen and step aloud automatically so you can learn without needing to read."
    },
    kn: {
      appName: "ಮನಿ ಸಾಥಿ",
      tagline: "ಸುಲಭ ಬ್ಯಾಂಕಿಂಗ್ ಮಾರ್ಗದರ್ಶಿ",
      defaultUserName: "ಸಾಥಿ",
      learnerRole: "ಕಲಿಯುವವರು",
      welcomeUser: "ಸ್ವಾಗತ, {name}!",
      navDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      sidebarModules: "ಮಾಡ್ಯೂಲ್‌ಗಳು",
      setupBtn: "ಭಾಷೆ ಮತ್ತು ಆಡಿಯೋ ಸೆಟಪ್",
      headerVisual: "ಓದಿ",
      headerAudio: "ಕೇಳಿ",
      themeDark: "ಡಾರ್ಕ್",
      themeLight: "ಲೈಟ್",
      backLanguage: "ಭಾಷೆ",
      step2Heading: "ನೀವು ಹೇಗೆ ಕಲಿಯಲು ಬಯಸುತ್ತೀರಿ?",
      step2Subtext: "ನಿಮಗೆ ಅನುಕೂಲಕರವಾದುದನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಾಯಿಸಬಹುದು.",
      visualCardTitle: "ಓದಿ ಮತ್ತು ಕಲಿಯಿರಿ",
      visualCardDesc: "ಸರಳ ಬರಹ, ಚಿತ್ರಗಳು ಮತ್ತು ಬೇಕಾದಾಗ ಕೇಳಲು ಆಡಿಯೋ ಬಟನ್.",
      audioCardTitle: "ಕೇಳಿ ಕಲಿಯಿರಿ (ಆಡಿಯೋ)",
      audioCardDesc: "ಓದಲು ಕಷ್ಟವಾದರೆ, ಆಡಿಯೋ ಮಾರ್ಗದರ್ಶಿ ಎಲ್ಲವನ್ನೂ ಹಂತ ಹಂತವಾಗಿ ಓದಿ ಹೇಳುತ್ತದೆ.",
      listenLabel: "ಕೇಳಿ",
      heroPill: "ಉಚಿತ ಬ್ಯಾಂಕಿಂಗ್ ಮಾರ್ಗದರ್ಶಿ",
      heroTitle: "ಮನಿ ಸಾಥಿಗೆ ಸ್ವಾಗತ, {name}",
      heroSubtitle: "ಮೂಲ ಬ್ಯಾಂಕಿಂಗ್, ಉಳಿತಾಯ, ವಂಚನೆ ತಡೆ, ಡಿಜಿಟಲ್ ಪಾವತಿ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಸರಳವಾಗಿ ಕಲಿಯಿರಿ.",
      speakDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ವಿವರ ಕೇಳಿ",
      quickStart: "ಮಾಡ್ಯೂಲ್ 1 ಪ್ರಾರಂಭಿಸಿ",
      progressTitle: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಗತಿ",
      progressText: "{total} ರಲ್ಲಿ {done} ಮಾಡ್ಯೂಲ್‌ಗಳು ಮುಗಿದಿವೆ",
      tipBadge: "ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ",
      dashLangHeading: "ಲಭ್ಯವಿರುವ ಭಾಷೆಗಳು",
      dashLangSubtext: "ಇಡೀ ಮನಿ ಸಾಥಿ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಆಡಿಯೋ ಭಾಷೆಯನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಾಯಿಸಿ.",
      topicsHeading: "ಲಭ್ಯವಿರುವ ಮಾಡ್ಯೂಲ್‌ಗಳು",
      topicsSubheading: "ಯಾವುದೇ ಮಾಡ್ಯೂಲ್ ಪ್ರಾರಂಭಿಸಿ ಅಥವಾ ಮುಂದಿನದಕ್ಕೆ ಹೋಗಿ. ಕ್ವಿಜ್ ಐಚ್ಛಿಕವಾಗಿದೆ.",
      legendSingle: "ಮಾಡ್ಯೂಲ್ ಮುಗಿದಿದೆ",
      legendDouble: "ಮಾಡ್ಯೂಲ್ + ಕ್ವಿಜ್ ಮುಗಿದಿದೆ",
      startModule: "ಈ ಮಾಡ್ಯೂಲ್ ಪ್ರಾರಂಭಿಸಿ",
      reviewModule: "ಮಾಡ್ಯೂಲ್ ತೆರೆಯಿರಿ",
      skipNextShort: "ಮುಂದೆ",
      statusNew: "ಪ್ರಾರಂಭಿಸಿಲ್ಲ",
      statusSingle: "✓ ಮುಗಿದಿದೆ",
      statusDouble: "✓✓ ಮುಗಿದಿದೆ + ಕ್ವಿಜ್",
      topicTag: "ಮಾಡ್ಯೂಲ್ {n} / {total}",
      backDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      listenFullLesson: "ಪೂರ್ತಿ ಮಾಡ್ಯೂಲ್ ಕೇಳಿ",
      stepsTitle: "ಹಂತ ಹಂತದ ಮಾರ್ಗದರ್ಶಿ",
      stepWord: "ಹಂತ {n}",
      rememberLabel: "ನೆನಪಿಡಿ:",
      practiceBadge: "ಪ್ರಾಯೋಗಿಕ ಅಭ್ಯಾಸ",
      hearInstructions: "ಸೂಚನೆಗಳನ್ನು ಕೇಳಿ",
      decisionTitle: "ಈ ಮಾಡ್ಯೂಲ್ ಮುಗಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
      decisionSubtitle: "ಕೆಳಗಿನ ಕ್ವಿಜ್ ಐಚ್ಛಿಕವಾಗಿದೆ. ಕೇವಲ ಮಾಡ್ಯೂಲ್ ಮುಗಿಸಿದರೆ ಒಂದು ಟಿಕ್ (✓) ಬರುತ್ತದೆ, ಕ್ವಿಜ್ ಮಾಡಿದರೆ ಎರಡು ಟಿಕ್ (✓✓) ಬರುತ್ತದೆ.",
      decisionFinishedOnly: "ಮಾಡ್ಯೂಲ್ ಮುಗಿದಿದೆ (✓). ಎರಡು ಟಿಕ್ (✓✓) ಪಡೆಯಲು ಬೇಕಿದ್ದರೆ ಕೆಳಗಿನ ಕ್ವಿಜ್ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಮುಂದೆ ಹೋಗಿ.",
      decisionFinishedBoth: "ಅತ್ಯುತ್ತಮ! ಮಾಡ್ಯೂಲ್ ಮತ್ತು ಕ್ವಿಜ್ ಎರಡೂ ಪೂರ್ಣಗೊಂಡಿವೆ (✓✓).",
      finishModuleBtn: "ಮಾಡ್ಯೂಲ್ ಮುಗಿದಿದೆ ಎಂದು ಗುರುತಿಸಿ",
      moduleFinishedDoneBtn: "ಮಾಡ್ಯೂಲ್ ಮುಗಿದಿದೆ",
      skipToNextBtn: "ಮುಂದಿನ ಮಾಡ್ಯೂಲ್‌ಗೆ ಹೋಗಿ",
      quizOptionalBadge: "ಐಚ್ಛಿಕ (Optional)",
      quizTitle: "ಸರಳ ಪರೀಕ್ಷೆ (ಐಚ್ಛಿಕ)",
      quizIntro: "ಈ ಕ್ವಿಜ್ ಮಾಡುವುದು ಐಚ್ಛಿಕ. ಎಲ್ಲಾ {total} ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿದರೆ ಮಾಡ್ಯೂಲ್ ಮುಗಿಸಿದ ನಂತರ ಎರಡನೇ ಟಿಕ್ (✓✓) ಸೇರುತ್ತದೆ.",
      quizProgress: "ಉತ್ತರಿಸಿದ್ದು: {done} / {total}",
      hubScore: "ಅಂಕಗಳು: {score} / {total} • ಉತ್ತರಿಸಿದ್ದು: {done} / {total}",
      hubReset: "ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",
      prevTopic: "ಹಿಂದಿನದು",
      nextTopic: "ಮುಂದಿನ ಮಾಡ್ಯೂಲ್",
      backHome: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      footer: "ಮನಿ ಸಾಥಿ • ಎಲ್ಲರಿಗೂ ಸರಳ ಮತ್ತು ಸುರಕ್ಷಿತ ಬ್ಯಾಂಕಿಂಗ್ ಶಿಕ್ಷಣ • ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಡೆಯುತ್ತದೆ",
      profileModalTitle: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್",
      profileNameLabel: "ನಿಮ್ಮ ಹೆಸರು",
      profLangLabel: "ಭಾಷೆ",
      profModeLabel: "ವಿಧಾನ",
      profDoneLabel: "ಮುಗಿದವು",
      profileThemeSwitch: "ಡಾರ್ಕ್ / ಲೈಟ್ ಥೀಮ್ ಬದಲಿಸಿ",
      saveBtn: "ಉಳಿಸಿ",
      langDisplayName: "ಕನ್ನಡ",
      audioReady: "ಆಡಿಯೋ ಮಾರ್ಗದರ್ಶಿ ಸಿದ್ಧವಾಗಿದೆ",
      audioSpeaking: "ಮಾತನಾಡುತ್ತಿದೆ...",
      audioPaused: "ನಿಲ್ಲಿಸಲಾಗಿದೆ",
      pause: "ನಿಲ್ಲಿಸಿ",
      resume: "ಮುಂದುವರಿಸಿ",
      repeat: "ಮತ್ತೆ ಕೇಳಿ",
      slowSpeed: "ನಿಧಾನ (0.8x)",
      normalSpeed: "ಸಾಮಾನ್ಯ (1.0x)",
      stop: "ಬಂದ್ ಮಾಡಿ",
      voiceUnavailable: "ಸೂಚನೆ: ನಿಮ್ಮ ಸಾಧನದ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ (TTS) ಲಭ್ಯವಿಲ್ಲದಿರಬಹುದು. ಬರಹ ಮತ್ತು ಧ್ವನಿ ಸೂಚನೆಗಳು ಸಕ್ರಿಯವಾಗಿವೆ.",
      dashboardSpeech: "ಮನಿ ಸಾಥಿಗೆ ಸ್ವಾಗತ. ಇಲ್ಲಿ ಏಳು ಸರಳ ಬ್ಯಾಂಕಿಂಗ್ ಮಾಡ್ಯೂಲ್‌ಗಳಿವೆ: ಮೂಲ ಬ್ಯಾಂಕಿಂಗ್ ಶಿಕ್ಷಣ, ಉಳಿತಾಯ ಮತ್ತು ಬಜೆಟ್, ವಂಚನೆ ಅರಿವು, ಸ್ಥಳೀಯ ಭಾಷಾ ಬೆಂಬಲ, ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಅರಿವು, ಮತ್ತು ಕೊನೆಯಲ್ಲಿ ಸಂವಾದಾತ್ಮಕ ಕ್ವಿಜ್‌ಗಳು.",
      dailyTips: [
        "ಬ್ಯಾಂಕ್‌ನವರು ಎಂದು ಹೇಳಿಕೊಂಡು ಕರೆ ಮಾಡಿದರೂ ಯಾರಿಗೂ ನಿಮ್ಮ ಎಟಿಎಂ ಪಿನ್ ಅಥವಾ ಓಟಿಪಿ ಹೇಳಬೇಡಿ.",
        "ಹಣವನ್ನು ಸ್ವೀಕರಿಸಲು ನೀವು ಎಂದಿಗೂ ಯುಪಿಐ ಪಿನ್ ನಮೂದಿಸಬೇಕಾಗಿಲ್ಲ.",
        "ಎಟಿಎಂನಿಂದ ಹೊರಡುವ ಮೊದಲು ನಿಮ್ಮ ಹಣವನ್ನು ಎಣಿಸಿ ಮತ್ತು ಕಾರ್ಡ್ ವಾಪಸ್ ತೆಗೆದುಕೊಳ್ಳಿ.",
        "ತಿಂಗಳಿಗೊಮ್ಮೆ ಪಾಸ್‌ಬುಕ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಮತ್ತು ಸರ್ಕಾರಿ ಹಣವನ್ನು ಪರಿಶೀಲಿಸಿ."
      ],
      previewLanguageSpeech: "ಇದು ಕನ್ನಡ. ಕನ್ನಡದಲ್ಲಿ ಮುಂದುವರಿಯಲು ಕನ್ನಡ ಕಾರ್ಡ್ ಒತ್ತಿ.",
      previewVisualSpeech: "ಓದಿ ಮತ್ತು ಕಲಿಯಿರಿ ಆಯ್ಕೆಯಲ್ಲಿ ಚಿತ್ರಗಳೊಂದಿಗೆ ಸರಳ ಬರಹ ಇರುತ್ತದೆ, ಬೇಕಾದಾಗ ಕೇಳಿ ಬಟನ್ ಒತ್ತಬಹುದು.",
      previewAudioSpeech: "ಕೇಳಿ ಕಲಿಯಿರಿ ಆಯ್ಕೆಯಲ್ಲಿ ಪ್ರತಿ ಪುಟ ಮತ್ತು ಹಂತವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಓದಿ ಹೇಳಲಾಗುತ್ತದೆ."
    },
    hi: {
      appName: "मनी साथी",
      tagline: "सरल बैंकिंग साथी",
      defaultUserName: "साथी",
      learnerRole: "शिक्षार्थी",
      welcomeUser: "स्वागत है, {name}!",
      navDashboard: "डैशबोर्ड",
      sidebarModules: "मॉड्यूल",
      setupBtn: "भाषा और ऑडियो सेटिंग",
      headerVisual: "पढ़ें",
      headerAudio: "सुनें",
      themeDark: "डार्क",
      themeLight: "लाइट",
      backLanguage: "भाषा",
      step2Heading: "आप कैसे सीखना चाहेंगे?",
      step2Subtext: "जो आसान लगे चुनें। आप इसे कभी भी बदल सकते हैं।",
      visualCardTitle: "पढ़ें और सीखें",
      visualCardDesc: "साफ़ कार्ड, चित्र और ज़रूरत पड़ने पर सुनने का बटन।",
      audioCardTitle: "सुनकर सीखें (ऑडियो)",
      audioCardDesc: "अगर पढ़ने में कठिनाई हो तो ऑडियो गाइड हर बात अपने आप बोलकर सिखाएगा।",
      listenLabel: "सुनें",
      heroPill: "मुफ़्त बैंकिंग गाइड",
      heroTitle: "मनी साथी में आपका स्वागत है, {name}",
      heroSubtitle: "आसान शब्दों में जानें कि बैंक खाता, बचत, धोखाधड़ी से बचाव, डिजिटल भुगतान और सरकारी योजनाएं कैसे काम करती हैं।",
      speakDashboard: "डैशबोर्ड गाइड सुनें",
      quickStart: "मॉड्यूल 1 शुरू करें",
      progressTitle: "आपकी सीखने की प्रगति",
      progressText: "{total} में से {done} मॉड्यूल पूरे हुए",
      tipBadge: "सुरक्षा चेतावनी",
      dashLangHeading: "उपलब्ध भाषाएँ",
      dashLangSubtext: "पूरी मनी साथी वेबसाइट और ऑडियो गाइड की भाषा कभी भी बदलें।",
      topicsHeading: "उपलब्ध मॉड्यूल",
      topicsSubheading: "अपनी पसंद का कोई भी मॉड्यूल शुरू करें या अगले पर जाएं। क्विज़ करना वैकल्पिक है।",
      legendSingle: "मॉड्यूल पूरा हुआ",
      legendDouble: "मॉड्यूल + क्विज़ पूरा हुआ",
      startModule: "यह मॉड्यूल शुरू करें",
      reviewModule: "मॉड्यूल खोलें",
      skipNextShort: "अगला",
      statusNew: "शुरू नहीं हुआ",
      statusSingle: "✓ पूरा हुआ",
      statusDouble: "✓✓ पूरा + क्विज़",
      topicTag: "मॉड्यूल {n} / {total}",
      backDashboard: "डैशबोर्ड पर लौटें",
      listenFullLesson: "पूरा मॉड्यूल सुनें",
      stepsTitle: "कदम-दर-कदम जानकारी",
      stepWord: "कदम {n}",
      rememberLabel: "याद रखें:",
      practiceBadge: "अभ्यास करें",
      hearInstructions: "निर्देश सुनें",
      decisionTitle: "क्या आप यह मॉड्यूल पूरा करने के लिए तैयार हैं?",
      decisionSubtitle: "नीचे दिया गया क्विज़ वैकल्पिक है। सिर्फ़ मॉड्यूल पूरा करने पर एक टिक (✓) मिलेगा, और क्विज़ करने पर दो टिक (✓✓) मिलेंगे।",
      decisionFinishedOnly: "मॉड्यूल पूरा हुआ (✓)। दो टिक (✓✓) पाने के लिए चाहें तो नीचे का वैकल्पिक क्विज़ करें या आगे बढ़ें।",
      decisionFinishedBoth: "शाबाश! मॉड्यूल और क्विज़ दोनों पूरे हो गए हैं (✓✓)।",
      finishModuleBtn: "मॉड्यूल पूरा चिह्नित करें",
      moduleFinishedDoneBtn: "मॉड्यूल पूरा हुआ",
      skipToNextBtn: "अगले मॉड्यूल पर जाएं",
      quizOptionalBadge: "वैकल्पिक (Optional)",
      quizTitle: "छोटी जाँच (वैकल्पिक)",
      quizIntro: "क्विज़ हल करना आपकी इच्छा पर है। सभी {total} सवालों के जवाब देने पर मॉड्यूल पूरा होने के बाद दूसरा टिक (✓✓) जुड़ता है।",
      quizProgress: "हल किए गए: {done} / {total}",
      hubScore: "स्कोर: {score} / {total} • हल किए: {done} / {total}",
      hubReset: "फिर से शुरू करें",
      prevTopic: "पिछला",
      nextTopic: "अगला मॉड्यूल",
      backHome: "डैशबोर्ड पर लौटें",
      footer: "मनी साथी • सभी के लिए सरल और सुरक्षित बैंकिंग शिक्षा • सीधे आपके ब्राउज़र में चलता है",
      profileModalTitle: "आपकी प्रोफ़ाइल",
      profileNameLabel: "आपका नाम",
      profLangLabel: "भाषा",
      profModeLabel: "तरीका",
      profDoneLabel: "पूरे हुए",
      profileThemeSwitch: "डार्क / लाइट थीम बदलें",
      saveBtn: "सहेजें",
      langDisplayName: "हिन्दी",
      audioReady: "ऑडियो गाइड तैयार है",
      audioSpeaking: "बोल रहा है...",
      audioPaused: "रुका हुआ",
      pause: "रोकें",
      resume: "जारी रखें",
      repeat: "दोहराएं",
      slowSpeed: "धीमा (0.8x)",
      normalSpeed: "सामान्य (1.0x)",
      stop: "बंद करें",
      voiceUnavailable: "नोट: आपके ब्राउज़र में इस भाषा की आवाज़ उपलब्ध नहीं हो सकती है। स्क्रीन पर लिखे निर्देश और ध्वनि संकेत सक्रिय हैं।",
      dashboardSpeech: "मनी साथी में आपका स्वागत है। यहाँ सात आसान बैंकिंग मॉड्यूल हैं: बुनियादी बैंकिंग शिक्षा, बचत और बजट, धोखाधड़ी जागरूकता, स्थानीय भाषा सहायता, डिजिटल भुगतान सुरक्षा, सरकारी योजना जागरूकता, और अंत में इंटरैक्टिव क्विज़।",
      dailyTips: [
        "कभी भी फ़ोन पर अपना एटीएम पिन या ओटीपी न बताएं, चाहे कोई खुद को बैंक अधिकारी बताए।",
        "खाते में पैसे प्राप्त करने के लिए कभी भी यूपीआई पिन नहीं डालना पड़ता।",
        "एटीएम से निकलने से पहले अपने पैसे गिनें और अपना डेबिट कार्ड वापस ज़रूर लें।",
        "महीने में एक बार अपनी पासबुक अपडेट करवाएं ताकि बैलेंस और सरकारी मदद देख सकें।"
      ],
      previewLanguageSpeech: "यह हिन्दी है। हिन्दी में आगे बढ़ने के लिए हिन्दी कार्ड दबाएं।",
      previewVisualSpeech: "पढ़ें और सीखें मोड में साफ़ कार्ड और चित्र दिखते हैं, और आप चाहें तो सुनने का बटन दबा सकते हैं।",
      previewAudioSpeech: "सुनकर सीखें मोड में हर स्क्रीन और जानकारी अपने आप बोलकर सुनाई जाती है ताकि बिना पढ़े भी आसानी से सीखा जा सके।"
    }
  };

  // 7 Modules strictly matching the user's Sidebar list (Interactive Quizzes last)
  const MODULES = [
    {
      id: "basic-banking",
      practiceType: "atm_sim",
      content: {
        en: {
          title: "Basic Banking Education",
          summary: "Learn how bank accounts, passbooks, cheques, nominees, damaged notes exchange, and ATMs work.",
          practiceTitle: "Safe ATM Practice Machine",
          practiceInstruction: "Practice using an ATM safely. Insert the demo card, enter demo PIN 1234, and check balance or withdraw cash.",
          steps: [
            { title: "What a Bank Account Does", text: "A bank account keeps your money safe from theft or loss. You can open a basic zero-balance account using your Aadhaar card, PAN/Form-60, and photo.", tip: "Every rupee inside your account belongs to you." },
            { title: "Passbook, KYC & Nominee", text: "Your passbook prints every deposit, withdrawal, and balance. Always register a family Nominee on your account so your loved ones can claim your money safely in any emergency.", tip: "Update your passbook monthly and keep KYC details current." },
            { title: "Cheques & Bank Transfers (NEFT/IMPS)", text: "A cheque lets you pay someone without carrying bundles of cash—write the exact name, date, amount in words & numbers, and cross two lines at the top-left for safety. Banks also send money between accounts using NEFT or instant IMPS.", tip: "Never sign a blank cheque." },
            { title: "Exchanging Torn or Soiled Notes", text: "Under Reserve Bank of India (RBI) rules, any bank branch must exchange dirty, torn, or taped currency notes for fresh notes free of charge.", tip: "Do not pay middlemen to exchange damaged notes." },
            { title: "Using a Debit (ATM) Card", text: "Your ATM card lets you withdraw cash anytime without waiting in a branch line. Insert the card chip-first, choose cash withdrawal, and enter your 4-digit PIN.", tip: "Cover the keypad with your hand while typing your PIN." },
            { title: "Bank Loans vs. Moneylenders", text: "Banks offer fair yearly interest on farming, tractor, dairy, or small shop loans, whereas informal moneylenders charge very high monthly interest.", tip: "Always ask your bank branch before borrowing elsewhere." }
          ],
          quiz: [
            { q: "Which document records all your bank deposits and withdrawals?", options: ["Bank Passbook", "Bus Pass", "Electricity Bill"], answer: 0, explain: "Your bank passbook shows every deposit, withdrawal, and balance." },
            { q: "What should you do when typing your PIN at an ATM?", options: ["Say it aloud", "Cover the keypad with your hand", "Write it on the card"], answer: 1, explain: "Always hide the keypad so nobody sees your secret 4-digit PIN." },
            { q: "Why should you register a Nominee for your bank account?", options: ["So a trusted family member can claim the money safely in an emergency", "To get a free phone", "To pay higher fees"], answer: 0, explain: "A nominee ensures your family can receive your bank money without legal trouble." },
            { q: "Where can you exchange torn or soiled currency notes for free?", options: ["At any bank branch", "Only at a grocery shop", "Nowhere, throw them away"], answer: 0, explain: "Under RBI rules, banks exchange soiled or torn notes free of cost." },
            { q: "What should you NEVER do with a paper bank cheque?", options: ["Sign a blank cheque without writing name and amount", "Write the date carefully", "Draw two crossing lines for account-payee safety"], answer: 0, explain: "Anyone can fill in any amount on a signed blank cheque." }
          ]
        },
        kn: {
          title: "ಮೂಲ ಬ್ಯಾಂಕಿಂಗ್ ಶಿಕ್ಷಣ",
          summary: "ಬ್ಯಾಂಕ್ ಖಾತೆ, ಪಾಸ್‌ಬುಕ್, ಚೆಕ್, ನಾಮಿನಿ, ಹರಿದ ನೋಟು ಬದಲಾವಣೆ ಮತ್ತು ಎಟಿಎಂ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂದು ಕಲಿಯಿರಿ.",
          practiceTitle: "ಪ್ರಾಯೋಗಿಕ ಎಟಿಎಂ ಯಂತ್ರ",
          practiceInstruction: "ಸುರಕ್ಷಿತವಾಗಿ ಎಟಿಎಂ ಬಳಸುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಡೆಮೊ ಕಾರ್ಡ್ ಹಾಕಿ, ಪಿನ್ 1234 ಒತ್ತಿ ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ.",
          steps: [
            { title: "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಉಪಯೋಗ", text: "ಬ್ಯಾಂಕ್ ಖಾತೆ ನಿಮ್ಮ ಹಣವನ್ನು ಕಳ್ಳತನದಿಂದ ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತದೆ. ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಫೋಟೋದಿಂದ ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಖಾತೆ ತೆರೆಯಬಹುದು.", tip: "ಖಾತೆಯಲ್ಲಿರುವ ಪ್ರತಿಯೊಂದು ರೂಪಾಯಿಯೂ ನಿಮ್ಮದೇ." },
            { title: "ಪಾಸ್‌ಬುಕ್, ಕೆವೈಸಿ ಮತ್ತು ನಾಮಿನಿ", text: "ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿ ಪ್ರತಿ ಜಮಾ ಮತ್ತು ಖರ್ಚಿನ ವಿವರ ಮುದ್ರಣವಾಗುತ್ತದೆ. ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಕುಟುಂಬದವರಿಗೆ ಹಣ ಸಿಗಲು ಖಾತೆಗೆ ನಾಮಿನಿ (Nominee) ಸೇರಿಸಿ.", tip: "ತಿಂಗಳಿಗೊಮ್ಮೆ ಪಾಸ್‌ಬುಕ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿಸಿ." },
            { title: "ಚೆಕ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ (NEFT/IMPS)", text: "ದೊಡ್ಡ ನಗದು ಕೊಂಡೊಯ್ಯುವ ಬದಲು ಚೆಕ್ ಬಳಸಬಹುದು. ಚೆಕ್ ಮೇಲೆ ಹೆಸರು, ದಿನಾಂಕ, ಮೊತ್ತ ಬರೆದು ಮೇಲ್ಭಾಗದಲ್ಲಿ ಎರಡು ಗೆರೆ ಹಾಕಿದರೆ ಸುರಕ್ಷಿತ. NEFT/IMPS ಮೂಲಕ ಖಾತೆಯಿಂದ ಖಾತೆಗೆ ಹಣ ಕಳುಹಿಸಬಹುದು.", tip: "ಖಾಲಿ ಚೆಕ್ ಮೇಲೆ ಎಂದಿಗೂ ಸಹಿ ಮಾಡಬೇಡಿ." },
            { title: "ಹರಿದ ಅಥವಾ ಕೊಳೆಯಾದ ನೋಟು ಬದಲಾವಣೆ", text: "ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕ್ (RBI) ನಿಯಮದಂತೆ ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಹರಿದ ಅಥವಾ ಹಳೆಯ ನೋಟುಗಳನ್ನು ಉಚಿತವಾಗಿ ಬದಲಾಯಿಸಿಕೊಳ್ಳಬಹುದು.", tip: "ನೋಟು ಬದಲಾಯಿಸಲು ಯಾರಿಗೂ ಕಮಿಷನ್ ಕೊಡಬೇಡಿ." },
            { title: "ಡೆಬಿಟ್ (ಎಟಿಎಂ) ಕಾರ್ಡ್ ಬಳಕೆ", text: "ಬ್ಯಾಂಕ್ ಸಾಲಿನಲ್ಲಿ ನಿಲ್ಲದೆ ಹಣ ತೆಗೆಯಲು ಎಟಿಎಂ ಕಾರ್ಡ್ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಕಾರ್ಡ್ ಹಾಕಿ ನಿಮ್ಮ 4-ಅಂಕಿಯ ಪಿನ್ ನಮೂದಿಸಿ.", tip: "ಪಿನ್ ಒತ್ತುವಾಗ ಕೈಯಿಂದ ಕೀಪ್ಯಾಡ್ ಮುಚ್ಚಿ." },
            { title: "ಬ್ಯಾಂಕ್ ಸಾಲ vs ಖಾಸಗಿ ಸಾಲ", text: "ಕೃಷಿ, ಹೈನುಗಾರಿಕೆ ಅಥವಾ ಸಣ್ಣ ವ್ಯಾಪಾರಕ್ಕೆ ಬ್ಯಾಂಕ್‌ಗಳು ಕಡಿಮೆ ವಾರ್ಷಿಕ ಬಡ್ಡಿ ದರದಲ್ಲಿ ಸಾಲ ನೀಡುತ್ತವೆ. ಖಾಸಗಿ ಸಾಲದ ಬಡ್ಡಿ ಬಹಳ ಹೆಚ್ಚು.", tip: "ಸಾಲ ಬೇಕಾದಾಗ ಮೊದಲು ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ." }
          ],
          quiz: [
            { q: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಎಲ್ಲಾ ವ್ಯವಹಾರಗಳನ್ನು ಯಾವ ಪುಸ್ತಕದಲ್ಲಿ ದಾಖಲಿಸಲಾಗುತ್ತದೆ?", options: ["ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್", "ಬಸ್ ಪಾಸ್", "ಕರೆಂಟ್ ಬಿಲ್"], answer: 0, explain: "ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ಜಮಾ ಮತ್ತು ಖರ್ಚಿನ ವಿವರ ಇರುತ್ತದೆ." },
            { q: "ಎಟಿಎಂನಲ್ಲಿ ಪಿನ್ ಟೈಪ್ ಮಾಡುವಾಗ ಏನು ಮಾಡಬೇಕು?", options: ["ಜೋರಾಗಿ ಹೇಳಬೇಕು", "ಕೈಯಿಂದ ಕೀಪ್ಯಾಡ್ ಮುಚ್ಚಬೇಕು", "ಕಾರ್ಡ್ ಮೇಲೆ ಬರೆಯಬೇಕು"], answer: 1, explain: "ಯಾರೂ ನೋಡದಂತೆ ಕೈಯಿಂದ ಕೀಪ್ಯಾಡ್ ಮುಚ್ಚಿ ಪಿನ್ ಒತ್ತಿ." },
            { q: "ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನಾಮಿನಿ (Nominee) ಏಕೆ ಸೇರಿಸಬೇಕು?", options: ["ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಕುಟುಂಬದವರಿಗೆ ಹಣ ಸುಲಭವಾಗಿ ಸಿಗಲು", "ಉಚಿತ ಫೋನ್ ಪಡೆಯಲು", "ಹೆಚ್ಚು ಶುಲ್ಕ ಕಟ್ಟಲು"], answer: 0, explain: "ನಾಮಿನಿ ಇದ್ದರೆ ಕುಟುಂಬದವರಿಗೆ ಹಣ ಪಡೆಯುವುದು ಸುಲಭವಾಗುತ್ತದೆ." },
            { q: "ಹರಿದ ಅಥವಾ ಹಳೆಯ ನೋಟುಗಳನ್ನು ಉಚಿತವಾಗಿ ಎಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು?", options: ["ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ", "ಕಿರಾಣಿ ಅಂಗಡಿಯಲ್ಲಿ ಮಾತ್ರ", "ಎಲ್ಲಿಯೂ ಇಲ್ಲ"], answer: 0, explain: "ಆರ್‌ಬಿಐ ನಿಯಮದಂತೆ ಬ್ಯಾಂಕ್‌ಗಳು ಹರಿದ ನೋಟುಗಳನ್ನು ಉಚಿತವಾಗಿ ಬದಲಾಯಿಸುತ್ತವೆ." },
            { q: "ಚೆಕ್ ಬಳಸುವಾಗ ಏನನ್ನು ಎಂದಿಗೂ ಮಾಡಬಾರದು?", options: ["ಹೆಸರು ಮತ್ತು ಮೊತ್ತ ಬರೆಯದೆ ಖಾಲಿ ಚೆಕ್‌ಗೆ ಸಹಿ ಹಾಕುವುದು", "ದಿನಾಂಕ ಬರೆಯುವುದು", "ಮೇಲ್ಭಾಗದಲ್ಲಿ ಎರಡು ಗೆರೆ ಎಳೆಯುವುದು"], answer: 0, explain: "ಖಾಲಿ ಚೆಕ್‌ಗೆ ಸಹಿ ಹಾಕಿದರೆ ಬೇರೆಯವರು ಎಷ್ಟು ಬೇಕಾದರೂ ಮೊತ್ತ ಬರೆಯಬಹುದು." }
          ]
        },
        hi: {
          title: "बुनियादी बैंकिंग शिक्षा",
          summary: "जानें कि बैंक खाता, पासबुक, चेक, नॉमिनी, कटे-फटे नोट बदलना और एटीएम रोज़मर्रा में कैसे काम करते हैं।",
          practiceTitle: "अभ्यास एटीएम मशीन",
          practiceInstruction: "एटीएम का सुरक्षित अभ्यास करें। डेमो कार्ड डालें, पिन 1234 दबाएं और बैलेंस या नकद निकालें।",
          steps: [
            { title: "बैंक खाता क्या करता है", text: "बैंक खाता आपके पैसे को चोरी या खोने से सुरक्षित रखता है। आप आधार कार्ड और फ़ोटो से ज़ीरो-बैलेंस खाता खोल सकते हैं।", tip: "खाते में रखा हर रुपया आपका है।" },
            { title: "पासबुक, केवाईसी और नॉमिनी", text: "पासबुक में हर जमा-निकासी छपती है। अपने खाते में परिवार के किसी सदस्य को नॉमिनी (Nominee) ज़रूर बनाएं ताकि मुसीबत में उन्हें पैसा आसानी से मिले।", tip: "महीने में एक बार पासबुक अपडेट करवाएं।" },
            { title: "चेक और बैंक ट्रांसफ़र (NEFT/IMPS)", text: "ज्यादा नकद ले जाने के बजाय चेक से भुगतान सुरक्षित है। चेक पर नाम, तारीख़, रकम लिखकर ऊपर बाएं दो तिरछी लाइनें खींचें। NEFT/IMPS से एक खाते से दूसरे खाते में पैसे भेजे जाते हैं।", tip: "खाली चेक पर कभी हस्ताक्षर न करें।" },
            { title: "कटे-फटे या गंदे नोट बदलना", text: "भारतीय रिज़र्व बैंक (RBI) के नियम के अनुसार कोई भी बैंक शाखा गंदे, पुराने या फटे नोट बिना किसी शुल्क के बदलकर नए नोट देती है।", tip: "नोट बदलने के लिए किसी दलाल को पैसे न दें।" },
            { title: "डेबिट (एटीएम) कार्ड का उपयोग", text: "एटीएम कार्ड से आप बिना लाइन में लगे पैसे निकाल सकते हैं। कार्ड डालें, रकम चुनें और 4-अंकों का पिन दबाएं।", tip: "पिन दबाते समय हाथ से कीपैड ढक लें।" },
            { title: "बैंक लोन बनाम साहूकार", text: "बैंक खेती, डेयरी या दुकान के लिए कम सालाना ब्याज पर लोन देते हैं, जबकि साहूकार हर महीने बहुत ज़्यादा ब्याज लेते हैं।", tip: "कर्ज़ लेने से पहले हमेशा बैंक में पूछें।" }
          ],
          quiz: [
            { q: "आपके सभी जमा और निकासी का हिसाब किस किताब में रहता है?", options: ["बैंक पासबुक", "बस पास", "बिजली बिल"], answer: 0, explain: "बैंक पासबुक में हर लेन-देन और बैलेंस लिखा होता है।" },
            { q: "एटीएम में पिन डालते समय क्या करना चाहिए?", options: ["ज़ोर से बोलें", "हाथ से कीपैड ढक लें", "कार्ड पर लिख दें"], answer: 1, explain: "ताकि कोई देख न सके, हमेशा हाथ से ढककर पिन डालें।" },
            { q: "बैंक खाते में नॉमिनी (Nominee) क्यों जोड़ना चाहिए?", options: ["आपात स्थिति में परिवार को पैसा आसानी से मिलने के लिए", "मुफ़्त फ़ोन पाने के लिए", "ज़्यादा फ़ीस देने के लिए"], answer: 0, explain: "नॉमिनी होने से परिवार को बिना परेशानी आपका पैसा मिल जाता है।" },
            { q: "कटे-फटे या पुराने नोट मुफ़्त में कहाँ बदले जा सकते हैं?", options: ["किसी भी बैंक शाखा में", "सिर्फ़ किराना दुकान में", "कहीं नहीं"], answer: 0, explain: "RBI नियम के तहत बैंक बिना शुल्क फटे नोट बदलते हैं।" },
            { q: "कागज़ के बैंक चेक के साथ क्या कभी नहीं करना चाहिए?", options: ["नाम और रकम लिखे बिना खाली चेक पर साइन करना", "तारीख़ लिखना", "ऊपर दो सुरक्षा लाइन खींचना"], answer: 0, explain: "साइन किए खाली चेक पर कोई भी कितनी भी रकम भर सकता है।" }
          ]
        }
      }
    },
    {
      id: "savings-budgeting",
      practiceType: "savings_calc",
      content: {
        en: {
          title: "Savings and Budgeting",
          summary: "Plan monthly spending, understand RD & FD deposits, manage cash wisely, and earn bank interest.",
          practiceTitle: "Monthly Budget & Savings Calculator",
          practiceInstruction: "Move the sliders to see how regular small savings grow in a bank account with interest.",
          steps: [
            { title: "Separate Needs from Wants", text: "Plan essential expenses first—food, farming seeds, school fees, medicine—before spending on non-essential items or festivals.", tip: "Needs always come before wants." },
            { title: "Save First, Spend Later", text: "Whenever you receive wages or crop income, put even a small part (₹100 or ₹500) aside in your bank account right away.", tip: "Small regular savings beat waiting for big amounts." },
            { title: "Savings, RD & Fixed Deposit (FD)", text: "A Savings account lets you withdraw anytime. A Recurring Deposit (RD) saves a fixed amount every month, while a Fixed Deposit (FD) locks lump-sum money for higher interest.", tip: "RD and FD earn more interest than normal savings." },
            { title: "Track Daily Cash & Avoid Impulse Debt", text: "Note down small daily expenses in a diary or passbook. Avoid taking high-interest loans for non-emergency purchases.", tip: "Small leaks can empty a big bucket." },
            { title: "Understanding Compound Interest", text: "When you leave interest inside your bank deposit, you earn interest on top of your earlier interest—making money grow faster over years.", tip: "The longer you keep savings untouched, the faster they grow." },
            { title: "Build an Emergency Cushion", text: "Saved money in your bank protects your family during illness, crop delay, or urgent repairs without needing costly moneylenders.", tip: "Goal: slowly build 2–3 months of household expenses." }
          ],
          quiz: [
            { q: "What is the best habit when you receive monthly or crop income?", options: ["Save a small part in the bank first", "Spend everything on the same day", "Borrow more money"], answer: 0, explain: "Putting even a small amount into your bank first builds security." },
            { q: "What extra reward does the bank pay on your savings account?", options: ["Interest", "Fine", "Tax"], answer: 0, explain: "The bank adds extra interest money to your savings." },
            { q: "Which bank deposit lets you save a fixed small amount every single month for higher interest?", options: ["Recurring Deposit (RD)", "ATM Slip", "Cheque Book"], answer: 0, explain: "A Recurring Deposit (RD) helps you deposit a fixed amount monthly." },
            { q: "Which expense should come FIRST in a family budget?", options: ["Essential food, medicine, and school needs", "Expensive party items", "Unplanned gifts"], answer: 0, explain: "Needs like food, health, and education always come before wants." },
            { q: "Why is keeping an emergency fund in a bank better than borrowing from a moneylender?", options: ["You avoid heavy monthly interest and stay debt-free", "Banks never return money", "Moneylenders charge zero interest"], answer: 0, explain: "Your own emergency fund saves you from expensive debt." }
          ]
        },
        kn: {
          title: "ಉಳಿತಾಯ ಮತ್ತು ಬಜೆಟ್",
          summary: "ತಿಂಗಳ ಖರ್ಚು ಯೋಜನೆ, ಆರ್‌ಡಿ (RD) ಮತ್ತು ಎಫ್‌ಡಿ (FD), ತುರ್ತು ನಿಧಿ ಹಾಗೂ ಬ್ಯಾಂಕ್ ಬಡ್ಡಿಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
          practiceTitle: "ಉಳಿತಾಯ ಮತ್ತು ಬಜೆಟ್ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
          practiceInstruction: "ಪ್ರತಿ ತಿಂಗಳು ಸ್ವಲ್ಪ ಉಳಿತಾಯ ಮಾಡಿದರೆ ಬಡ್ಡಿಯೊಂದಿಗೆ ಎಷ್ಟು ಹಣ ಸೇರುತ್ತದೆ ಎಂದು ನೋಡಲು ಸ್ಲೈಡರ್ ಸರಿಸಿ.",
          steps: [
            { title: "ಅಗತ್ಯ ಮತ್ತು ಆಸೆಗಳ ವ್ಯತ್ಯಾಸ", text: "ಮೊದಲು ಆಹಾರ, ಔಷಧಿ, ಶಾಲೆ ಮತ್ತು ಕೃಷಿ ಅಗತ್ಯಗಳಿಗೆ ಹಣ ಮೀಸಲಿಡಿ. ಆನಂತರ ಬೇಡಿಕೆಗಳ ಬಗ್ಗೆ ಯೋಚಿಸಿ.", tip: "ಮೊದಲು ಅಗತ್ಯಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ." },
            { title: "ಮೊದಲು ಉಳಿಸಿ, ನಂತರ ಖರ್ಚು ಮಾಡಿ", text: "ಕೂಲಿ ಅಥವಾ ಬೆಳೆ ಹಣ ಬಂದ ತಕ್ಷಣ ಕನಿಷ್ಠ ₹100 ಅಥವಾ ₹500 ಅನ್ನು ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿ ಉಳಿಸಿ.", tip: "ಸಣ್ಣ ನಿಯಮಿತ ಉಳಿತಾಯವೇ ದೊಡ್ಡ ಶಕ್ತಿ." },
            { title: "ಉಳಿತಾಯ, ಆರ್‌ಡಿ (RD) ಮತ್ತು ಎಫ್‌ಡಿ (FD)", text: "ಉಳಿತಾಯ ಖಾತೆಯಿಂದ ಯಾವಾಗ ಬೇಕಾದರೂ ಹಣ ತೆಗೆಯಬಹುದು. ಆರ್‌ಡಿಯಲ್ಲಿ ಪ್ರತಿ ತಿಂಗಳು ನಿಗದಿತ ಹಣ ಉಳಿಸಬಹುದು, ಎಫ್‌ಡಿಯಲ್ಲಿ ಒಮ್ಮೆ ಹಣ ಇಟ್ಟರೆ ಹೆಚ್ಚು ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ.", tip: "ಆರ್‌ಡಿ ಮತ್ತು ಎಫ್‌ಡಿಯಲ್ಲಿ ಸಾಮಾನ್ಯ ಖಾತೆಗಿಂತ ಹೆಚ್ಚು ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ." },
            { title: "ದೈನಂದಿನ ಖರ್ಚಿನ ಲೆಕ್ಕ ಇಡಿ", text: "ಪ್ರತಿ ದಿನದ ಸಣ್ಣ ಖರ್ಚುಗಳನ್ನು ಡೈರಿಯಲ್ಲಿ ಬರೆದಿಡಿ. ಅನಗತ್ಯ ವಸ್ತುಗಳಿಗಾಗಿ ಹೆಚ್ಚು ಬಡ್ಡಿ ಸಾಲ ಮಾಡಬೇಡಿ.", tip: "ಸಣ್ಣ ಅನಗತ್ಯ ಖರ್ಚುಗಳೇ ದೊಡ್ಡ ಉಳಿತಾಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ." },
            { title: "ಚಕ್ರಬಡ್ಡಿ (Compound Interest) ಶಕ್ತಿ", text: "ಬ್ಯಾಂಕಿನಲ್ಲಿ ಬಂದ ಬಡ್ಡಿಯನ್ನು ತೆಗೆಯದೆ ಹಾಗೆಯೇ ಬಿಟ್ಟರೆ ಆ ಬಡ್ಡಿಗೂ ಬಡ್ಡಿ ಸೇರಿ ಹಣ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.", tip: "ಹೆಚ್ಚು ಕಾಲ ಉಳಿಸಿದಷ್ಟೂ ಹಣ ಹೆಚ್ಚಾಗುತ್ತದೆ." },
            { title: "ತುರ್ತು ಪರಿಸ್ಥಿತಿಗೆ ಆಧಾರ", text: "ಬ್ಯಾಂಕಿನಲ್ಲಿರುವ ಉಳಿತಾಯ ಅನಾರೋಗ್ಯ ಅಥವಾ ತುರ್ತು ಸಮಯದಲ್ಲಿ ಸಾಲ ಮಾಡದಂತೆ ಕುಟುಂಬವನ್ನು ಕಾಪಾಡುತ್ತದೆ.", tip: "ಕನಿಷ್ಠ 2-3 ತಿಂಗಳ ಖರ್ಚಿನಷ್ಟು ಉಳಿತಾಯ ಗುರಿ ಇಟ್ಟುಕೊಳ್ಳಿ." }
          ],
          quiz: [
            { q: "ಆದಾಯ ಬಂದಾಗ ಮಾಡಬೇಕಾದ ಉತ್ತಮ ಅಭ್ಯಾಸ ಯಾವುದು?", options: ["ಮೊದಲು ಸ್ವಲ್ಪ ಹಣವನ್ನು ಬ್ಯಾಂಕಿನಲ್ಲಿ ಉಳಿಸುವುದು", "ಅದೇ ದಿನ ಎಲ್ಲವನ್ನೂ ಖರ್ಚು ಮಾಡುವುದು", "ಹೆಚ್ಚು ಸಾಲ ಮಾಡುವುದು"], answer: 0, explain: "ಮೊದಲು ಸ್ವಲ್ಪ ಉಳಿಸುವುದರಿಂದ ಭವಿಷ್ಯ ಸುರಕ್ಷಿತವಾಗುತ್ತದೆ." },
            { q: "ಬ್ಯಾಂಕ್ ನಿಮ್ಮ ಉಳಿತಾಯದ ಮೇಲೆ ನೀಡುವ ಹೆಚ್ಚುವರಿ ಹಣವನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", options: ["ಬಡ್ಡಿ", "ದಂಡ", "ತೆರಿಗೆ"], answer: 0, explain: "ಬ್ಯಾಂಕ್ ನಿಮ್ಮ ಹಣಕ್ಕೆ ಬಡ್ಡಿ ಸೇರಿಸುತ್ತದೆ." },
            { q: "ಪ್ರತಿ ತಿಂಗಳು ನಿಗದಿತ ಹಣ ಉಳಿಸಿ ಹೆಚ್ಚು ಬಡ್ಡಿ ಪಡೆಯುವ ಬ್ಯಾಂಕ್ ಯೋಜನೆ ಯಾವುದು?", options: ["ರೆಕರಿಂಗ್ ಡೆಪಾಸಿಟ್ (RD)", "ಎಟಿಎಂ ರಶೀದಿ", "ಚೆಕ್ ಪುಸ್ತಕ"], answer: 0, explain: "ಆರ್‌ಡಿ ಮೂಲಕ ಪ್ರತಿ ತಿಂಗಳು ಸ್ವಲ್ಪ ಹಣ ಉಳಿಸಿ ಹೆಚ್ಚು ಬಡ್ಡಿ ಗಳಿಸಬಹುದು." },
            { q: "ಕುಟುಂಬದ ಬಜೆಟ್‌ನಲ್ಲಿ ಯಾವ ಖರ್ಚಿಗೆ ಮೊದಲ ಆದ್ಯತೆ ನೀಡಬೇಕು?", options: ["ಆಹಾರ, ಔಷಧಿ ಮತ್ತು ಶಾಲಾ ವೆಚ್ಚ", "ದುಬಾರಿ ಪಾರ್ಟಿ ವಸ್ತುಗಳು", "ಯೋಜನೆಯಿಲ್ಲದ ಖರ್ಚು"], answer: 0, explain: "ಮೂಲಭೂತ ಅಗತ್ಯಗಳಿಗೆ ಯಾವಾಗಲೂ ಮೊದಲ ಆದ್ಯತೆ ಇರಬೇಕು." },
            { q: "ತುರ್ತು ನಿಧಿಯನ್ನು ಬ್ಯಾಂಕಿನಲ್ಲಿಡುವುದರಿಂದ ಏನು ಲಾಭ?", options: ["ಹೆಚ್ಚು ಬಡ್ಡಿಯ ಖಾಸಗಿ ಸಾಲದಿಂದ ತಪ್ಪಿಸಿಕೊಳ್ಳಬಹುದು", "ಬ್ಯಾಂಕ್ ಹಣ ಕೊಡುವುದಿಲ್ಲ", "ಖಾಸಗಿ ಸಾಲದಲ್ಲಿ ಬಡ್ಡಿ ಇರುವುದಿಲ್ಲ"], answer: 0, explain: "ನಿಮ್ಮ ಉಳಿತಾಯವೇ ಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ಸಾಲದಿಂದ ರಕ್ಷಿಸುತ್ತದೆ." }
          ]
        },
        hi: {
          title: "बचत और बजट",
          summary: "मासिक बजट, RD और FD जमा योजना, रोज़मर्रा के खर्च का हिसाब और बैंक ब्याज की ताकत समझें।",
          practiceTitle: "मासिक बचत कैलकुलेटर",
          practiceInstruction: "स्लाइडर चलाकर देखें कि हर महीने की छोटी बचत बैंक ब्याज के साथ कितनी बढ़ जाती है।",
          steps: [
            { title: "ज़रूरत और शौक में फ़र्क समझें", text: "पहले ज़रूरी खर्च—जैसे भोजन, दवाई, खेती और पढ़ाई—का हिसाब रखें, फिर बाकी चीज़ों पर खर्च करें।", tip: "ज़रूरत हमेशा पहले आती है।" },
            { title: "पहले बचाएं, फिर खर्च करें", text: "मज़दूरी या फ़सल का पैसा मिलते ही सबसे पहले ₹100 या ₹500 अपने बैंक खाते में अलग रख लें।", tip: "नियमित छोटी बचत बड़े काम आती है।" },
            { title: "बचत खाता, RD और FD में अंतर", text: "बचत खाते से कभी भी पैसा निकाल सकते हैं। RD (आवर्ती जमा) में हर महीने तय रकम जमा होती है, और FD में एकमुश्त पैसे पर ज़्यादा ब्याज मिलता है।", tip: "RD और FD पर सामान्य बचत से ज़्यादा ब्याज मिलता है।" },
            { title: "रोज़ का हिसाब रखें और कर्ज़ से बचें", text: "छोटे-छोटे नकद खर्च एक कॉपी में लिखें। बिना ज़रूरत के सामान के लिए महँगा कर्ज़ लेने से बचें।", tip: "छोटे फ़ालतू खर्च रोककर बड़ी बचत होती है।" },
            { title: "चक्रवृद्धि ब्याज (Interest on Interest)", text: "बैंक जमा में मिले ब्याज को वहीं छोड़ देने पर ब्याज के ऊपर भी ब्याज मिलता है और पैसा तेज़ी से बढ़ता है।", tip: "पैसा जितना लंबा रखा रहेगा, उतना ज़्यादा बढ़ेगा।" },
            { title: "मुसीबत के समय सहारा", text: "बैंक में जमा बचत बीमारी या अचानक आए खर्च में महँगे कर्ज़ से बचाती है।", tip: "धीरे-धीरे 2-3 महीने के खर्च जितनी बचत बनाने का लक्ष्य रखें।" }
          ],
          quiz: [
            { q: "कमाई मिलने पर सबसे अच्छी आदत क्या है?", options: ["पहले थोड़ा पैसा बैंक में बचाना", "उसी दिन सब खर्च कर देना", "और उधार लेना"], answer: 0, explain: "पहले कुछ पैसा बचाने से परिवार सुरक्षित रहता है।" },
            { q: "बैंक बचत पर जो अतिरिक्त पैसा जोड़ता है उसे क्या कहते हैं?", options: ["ब्याज", "जुर्माना", "टैक्स"], answer: 0, explain: "बैंक आपकी बचत पर ब्याज देता है।" },
            { q: "हर महीने एक तय छोटी रकम जमा करके ज़्यादा ब्याज पाने की योजना कौन-सी है?", options: ["रेकरिंग डिपॉज़िट (RD)", "एटीएम पर्ची", "चेक बुक"], answer: 0, explain: "RD में हर महीने नियमित बचत पर अच्छा ब्याज मिलता है।" },
            { q: "परिवार के बजट में सबसे पहले किसका खर्च रखना चाहिए?", options: ["राशन, दवाई और पढ़ाई की ज़रूरतें", "महँगी सजावट", "बिना सोचे खरीदारी"], answer: 0, explain: "ज़रूरी चीज़ें हमेशा शौक से पहले आती हैं।" },
            { q: "बैंक में आपातकालीन बचत रखने का सबसे बड़ा फ़ायदा क्या है?", options: ["मुसीबत में साहूकार से महँगा कर्ज़ नहीं लेना पड़ता", "बैंक पैसे नहीं लौटाता", "साहूकार ब्याज नहीं लेते"], answer: 0, explain: "आपकी अपनी बचत आपको भारी कर्ज़ के जाल से बचाती है।" }
          ]
        }
      }
    },
    {
      id: "fraud-awareness",
      practiceType: "scam_check",
      content: {
        en: {
          title: "Fraud Awareness",
          summary: "Spot fake calls, screen-sharing scams, fake helpline numbers, protect OTP/PIN, and call 1930.",
          practiceTitle: "Safe or Scam? Quick Detector",
          practiceInstruction: "Check each real-life scenario and decide whether it is Safe or a Scam.",
          steps: [
            { title: "OTP, PIN & CVV Are Secret", text: "Never tell anyone your SMS OTP, 4-digit PIN, or 3-digit card CVV—even if they claim to be a bank manager or police.", tip: "Real bank staff NEVER ask for OTP on calls." },
            { title: "Fake KYC & Account Block Threats", text: "Fraudsters scare you saying 'Your account will close today, click this link.' Always go to your bank branch for KYC.", tip: "Do not panic when receiving scary calls." },
            { title: "Never Install Screen-Sharing Apps", text: "Scammers ask you to install remote-control apps (like AnyDesk or TeamViewer) to 'fix' your account, which lets them see your phone and steal money.", tip: "Delete any app a stranger asks you to download." },
            { title: "Beware Fake Customer Care Numbers", text: "Do not trust random customer care numbers found via web search. Always use the official toll-free number printed on your bank passbook or debit card.", tip: "Verify numbers only from your passbook or card." },
            { title: "Fake Prize, Job & Loan Links", text: "Messages claiming you won a ₹50,000 lottery or instant loan after paying a 'processing fee' are traps designed to steal your money.", tip: "Never pay money in advance to get a loan or prize." },
            { title: "Call 1930 Immediately", text: "If money is stolen through fraud, immediately call Helpline 1930 and report it to your bank branch.", tip: "Reporting within the first hour helps freeze stolen funds." }
          ],
          quiz: [
            { q: "Someone calls asking for your OTP to update bank KYC. What should you do?", options: ["Hang up immediately and never share OTP", "Tell them the OTP", "Send your ATM photo"], answer: 0, explain: "Banks never ask for OTP over phone calls." },
            { q: "Which helpline number is for reporting bank or cyber fraud?", options: ["1930", "1234", "9999"], answer: 0, explain: "Call 1930 immediately if you notice banking fraud." },
            { q: "Where should you look for your bank's genuine customer care phone number?", options: ["Printed on your bank passbook or back of debit card", "Random unknown WhatsApp forward", "An advertisement SMS"], answer: 0, explain: "Official numbers are printed on your passbook and debit card." },
            { q: "If a caller tells you to download a screen-sharing app for a refund, what is it?", options: ["A dangerous scam — refuse immediately", "A standard bank rule", "Free cashback"], answer: 0, explain: "Screen-sharing apps let fraudsters see your PINs and steal money." },
            { q: "Someone promises a ₹1 Lakh loan if you first pay ₹2,000 'processing fee' on UPI. Is it safe?", options: ["No, it is a fake loan scam", "Yes, always pay upfront", "Only on weekends"], answer: 0, explain: "Genuine banks never ask for upfront UPI transfers to strangers for loans." }
          ]
        },
        kn: {
          title: "ವಂಚನೆ ಅರಿವು",
          summary: "ನಕಲಿ ಕರೆಗಳು, ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಮೋಸ, ನಕಲಿ ಹೆಲ್ಪ್‌ಲೈನ್ ಗುರುತಿಸಿ ಮತ್ತು 1930 ಸಹಾಯವಾಣಿ ಬಳಸಿ.",
          practiceTitle: "ಸುರಕ್ಷಿತವೇ ಅಥವಾ ವಂಚನೆಯೇ?",
          practiceInstruction: "ಪ್ರತಿಯೊಂದು ಸನ್ನಿವೇಶವನ್ನು ನೋಡಿ ಅದು ಸುರಕ್ಷಿತವೇ ಅಥವಾ ವಂಚನೆಯೇ ಎಂದು ಪರೀಕ್ಷಿಸಿ.",
          steps: [
            { title: "ಓಟಿಪಿ, ಪಿನ್, ಸಿವಿವಿ ರಹಸ್ಯವಾಗಿಡಿ", text: "ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್ ಎಂದು ಹೇಳಿ ಕರೆ ಮಾಡಿದರೂ ಯಾರಿಗೂ ಓಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಕಾರ್ಡ್ ಹಿಂಬದಿಯ 3 ಅಂಕೆಗಳನ್ನು ಹೇಳಬೇಡಿ.", tip: "ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ ಎಂದಿಗೂ ಓಟಿಪಿ ಕೇಳುವುದಿಲ್ಲ." },
            { title: "ನಕಲಿ ಕೆವೈಸಿ ಬೆದರಿಕೆ ಕರೆಗಳು", text: "'ನಿಮ್ಮ ಖಾತೆ ಇಂದೇ ಬಂದ್ ಆಗುತ್ತದೆ, ಲಿಂಕ್ ಒತ್ತಿ' ಎಂದು ಹೆದರಿಸುವುದು ಮೋಸ. ಕೆವೈಸಿಗೆ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಹೋಗಿ.", tip: "ಭಯಪಡಿಸುವ ಕರೆಗಳಿಗೆ ಮರುಳಾಗಬೇಡಿ." },
            { title: "ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳನ್ನು ಹಾಕಬೇಡಿ", text: "ಸಹಾಯ ಮಾಡುವ ನೆಪದಲ್ಲಿ ವಂಚಕರು ನಿಮ್ಮ ಫೋನ್ ಪರದೆ ನೋಡುವ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳುತ್ತಾರೆ. ಇದರಿಂದ ನಿಮ್ಮ ಪಿನ್ ಕಾಣಿಸುತ್ತದೆ.", tip: "ಅಪರಿಚಿತರು ಹೇಳಿದ ಯಾವುದೇ ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ." },
            { title: "ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಗಳ ಎಚ್ಚರಿಕೆ", text: "ಇಂಟರ್ನೆಟ್‌ನಲ್ಲಿ ಸಿಗುವ ಎಲ್ಲಾ ನಂಬರ್‌ಗಳನ್ನು ನಂಬಬೇಡಿ. ನಿಮ್ಮ ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಎಟಿಎಂ ಕಾರ್ಡ್ ಹಿಂದೆ ಇರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆ ಮಾತ್ರ ಬಳಸಿ.", tip: "ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿರುವ ನಂಬರ್ ಮಾತ್ರ ನಂಬಿ." },
            { title: "ನಕಲಿ ಲಾಟರಿ ಮತ್ತು ಮುಂಗಡ ಶುಲ್ಕದ ಸಾಲ", text: "'₹50,000 ಬಹುಮಾನ ಬಂದಿದೆ' ಅಥವಾ 'ಸಾಲಕ್ಕೆ ₹2,000 ಮುಂಗಡ ಕಟ್ಟಿ' ಎನ್ನುವುದು ಮೋಸದ ಜಾಲ.", tip: "ಬಹುಮಾನ ಅಥವಾ ಸಾಲಕ್ಕಾಗಿ ಮೊದಲೇ ಹಣ ಕಳುಹಿಸಬೇಡಿ." },
            { title: "ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ", text: "ವಂಚನೆಯಿಂದ ಹಣ ಕಡಿತವಾದರೆ ತಕ್ಷಣ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಬ್ಯಾಂಕಿಗೆ ತಿಳಿಸಿ.", tip: "ತಕ್ಷಣ ದೂರು ನೀಡಿದರೆ ಹಣವನ್ನು ತಡೆಯಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ." }
          ],
          quiz: [
            { q: "ಕೆವೈಸಿ ಅಪ್‌ಡೇಟ್‌ಗೆ ಓಟಿಪಿ ಹೇಳಿ ಎಂದು ಕರೆ ಬಂದರೆ ಏನು ಮಾಡಬೇಕು?", options: ["ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ, ಓಟಿಪಿ ಹೇಳಬಾರದು", "ಓಟಿಪಿ ಹೇಳಬೇಕು", "ಕಾರ್ಡ್ ಫೋಟೋ ಕಳುಹಿಸಬೇಕು"], answer: 0, explain: "ಬ್ಯಾಂಕ್ ಎಂದಿಗೂ ಕರೆ ಮಾಡಿ ಓಟಿಪಿ ಕೇಳುವುದಿಲ್ಲ." },
            { q: "ಬ್ಯಾಂಕ್ ಅಥವಾ ಆನ್‌ಲೈನ್ ವಂಚನೆ ನಡೆದರೆ ಯಾವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಕು?", options: ["1930", "1234", "9999"], answer: 0, explain: "ತಕ್ಷಣ 1930 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ." },
            { q: "ಬ್ಯಾಂಕ್‌ನ ನಿಜವಾದ ಕಸ್ಟಮರ್ ಕೇರ್ ನಂಬರ್ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?", options: ["ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಹಿಂಭಾಗದಲ್ಲಿ", "ಅಪರಿಚಿತ ವಾಟ್ಸಾಪ್ ಮೆಸೇಜ್‌ನಲ್ಲಿ", "ಲಾಟರಿ ಎಸ್‌ಎಂಎಸ್‌ನಲ್ಲಿ"], answer: 0, explain: "ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಕಾರ್ಡ್ ಮೇಲಿರುವ ಸಂಖ್ಯೆ ಮಾತ್ರ ಅಧಿಕೃತ." },
            { q: "ರೀಫಂಡ್‌ಗಾಗಿ ಫೋನ್ ಸ್ಕ್ರೀನ್ ಶೇರ್ ಮಾಡುವ ಆ್ಯಪ್ ಹಾಕಿ ಎಂದರೆ ಏನು ಮಾಡಬೇಕು?", options: ["ನಿರಾಕರಿಸಬೇಕು, ಅದು ವಂಚನೆ", "ತಕ್ಷಣ ಹಾಕಬೇಕು", "ಪಿನ್ ತೋರಿಸಬೇಕು"], answer: 0, explain: "ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಮೂಲಕ ವಂಚಕರು ನಿಮ್ಮ ಹಣ ಕದಿಯುತ್ತಾರೆ." },
            { q: "ಸಾಲ ಕೊಡುತ್ತೇವೆಂದು ಮೊದಲೇ ₹2,000 ಕಟ್ಟಿ ಎಂದರೆ ಅದು ಸುರಕ್ಷಿತವೇ?", options: ["ಇಲ್ಲ, ಅದು ನಕಲಿ ಸಾಲದ ವಂಚನೆ", "ಹೌದು, ಕಟ್ಟಬೇಕು", "ರಾತ್ರಿ ಮಾತ್ರ"], answer: 0, explain: "ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು ಸಾಲಕ್ಕೆ ಮೊದಲೇ ಯುಪಿಐ ಹಣ ಕೇಳುವುದಿಲ್ಲ." }
          ]
        },
        hi: {
          title: "धोखाधड़ी जागरूकता",
          summary: "फ़र्ज़ी कॉल, स्क्रीन-शेयरिंग ऐप धोखा, नकली हेल्पलाइन पहचानें, ओटीपी बचाएं और 1930 पर कॉल करें।",
          practiceTitle: "सुरक्षित या धोखा? पहचानें",
          practiceInstruction: "हर परिस्थिति को देखें और बताएं कि वह सुरक्षित है या धोखाधड़ी।",
          steps: [
            { title: "ओटीपी, पिन और सीवीवी गुप्त रखें", text: "कोई खुद को बैंक मैनेजर बताए तब भी एसएमएस ओटीपी, पिन या कार्ड के पीछे के 3 नंबर कभी न बताएं।", tip: "असली बैंक कर्मचारी फ़ोन पर कभी ओटीपी नहीं माँगता।" },
            { title: "फ़र्ज़ी केवाईसी की धमकी", text: "ठग डराते हैं कि 'आपका खाता आज बंद हो जाएगा, इस लिंक पर क्लिक करें।' केवाईसी के लिए हमेशा खुद बैंक शाखा जाएं।", tip: "डराने वाली कॉल से घबराएं नहीं।" },
            { title: "स्क्रीन-शेयरिंग ऐप कभी न डालें", text: "ठग मदद के नाम पर ऐसा ऐप डाउनलोड कराते हैं जिससे वे आपके फ़ोन की स्क्रीन देख सकें और आपके पिन चुरा सकें।", tip: "अनजान कॉलर के कहने पर कोई ऐप इंस्टॉल न करें।" },
            { title: "नकली कस्टमर केयर नंबर से बचें", text: "इंटरनेट सर्च से मिले किसी भी नंबर पर भरोसा न करें। हमेशा अपनी पासबुक या एटीएम कार्ड के पीछे छपे असली नंबर पर कॉल करें।", tip: "असली नंबर सिर्फ़ पासबुक या कार्ड पर देखें।" },
            { title: "नकली लॉटरी और एडवांस फ़ीस लोन", text: "इनाम या तुरंत लोन के नाम पर पहले ₹2,000 'प्रोसेसिंग फ़ीस' माँगना पूरी तरह धोखाधड़ी है।", tip: "लोन या इनाम पाने के लिए पहले कभी पैसे न भेजें।" },
            { title: "तुरंत 1930 पर कॉल करें", text: "अगर धोखे से पैसे कट जाएं तो बिना देर किए हेल्पलाइन 1930 पर कॉल करें और बैंक को बताएं।", tip: "पहले एक घंटे में शिकायत करने से पैसे बच सकते हैं।" }
          ],
          quiz: [
            { q: "कोई केवाईसी के नाम पर फ़ोन करके ओटीपी माँगे तो क्या करें?", options: ["तुरंत फ़ोन काट दें और ओटीपी न बताएं", "ओटीपी बता दें", "कार्ड की फ़ोटो भेजें"], answer: 0, explain: "बैंक कभी भी फ़ोन पर ओटीपी नहीं माँगता।" },
            { q: "ऑनलाइन या बैंक धोखाधड़ी की शिकायत के लिए कौन-सा हेल्पलाइन नंबर है?", options: ["1930", "1234", "9999"], answer: 0, explain: "धोखाधड़ी होने पर तुरंत 1930 पर कॉल करें।" },
            { q: "अपने बैंक का असली कस्टमर केयर नंबर कहाँ देखना चाहिए?", options: ["बैंक पासबुक या डेबिट कार्ड के पीछे", "अनजान व्हाट्सऐप फ़ॉरवर्ड में", "लॉटरी मैसेज में"], answer: 0, explain: "असली नंबर पासबुक और कार्ड पर छपा होता है।" },
            { q: "अगर कोई रिफ़ंड के लिए स्क्रीन-शेयरिंग ऐप डाउनलोड करने को कहे तो क्या करें?", options: ["मना कर दें, यह ठगी है", "तुरंत डाउनलोड करें", "अपना पिन दिखाएं"], answer: 0, explain: "स्क्रीन-शेयरिंग ऐप से ठग आपके फ़ोन से पैसे चुरा सकते हैं।" },
            { q: "कोई ₹1 लाख लोन के लिए पहले ₹2,000 यूपीआई भेजने को कहे तो क्या यह सही है?", options: ["नहीं, यह फ़र्ज़ी लोन धोखाधड़ी है", "हाँ, भेज देना चाहिए", "सिर्फ़ रविवार को"], answer: 0, explain: "असली बैंक लोन के लिए पहले किसी अनजान को पैसे नहीं माँगते।" }
          ]
        }
      }
    },
    {
      id: "local-language",
      practiceType: "phrasebook",
      content: {
        en: {
          title: "Local Language Support",
          summary: "Use banking, Bank Mitra centers, ATM screens, SMS alerts, and Money Saathi audio in your language.",
          practiceTitle: "Banking Phrasebook & Voice Tester",
          practiceInstruction: "Tap Listen on any everyday banking sentence below to hear how to say it in your chosen language.",
          steps: [
            { title: "Your Language Is Your Right", text: "Banks in India provide deposit slips, account opening forms, ATM screens, and passbook help in Kannada, Hindi, and English.", tip: "Ask bank staff for forms in your local language." },
            { title: "Village Bank Mitra (BC) Help", text: "In rural areas, a Bank Mitra (Business Correspondent) sits near your village and explains deposits, balance checks, and Aadhaar withdrawals in your local tongue.", tip: "Always take a printed receipt after transactions at Bank Mitra." },
            { title: "Using Audio Learning Mode", text: "If reading is difficult, turn on 'Listen' mode in the top bar. Money Saathi reads every button, lesson, and quiz aloud.", tip: "Use the 'Slow (0.8x)' button if the voice is too fast." },
            { title: "ATM & IVR Voice Menus", text: "At ATMs and official bank toll-free helplines, you can choose Kannada, Hindi, or English right at the start so nothing is confusing.", tip: "Take your time listening to menu options." },
            { title: "Understanding Bank SMS Alerts", text: "Words like 'Credited / Cr' mean money came INTO your account, while 'Debited / Dr' mean money went OUT of your account.", tip: "Remember: Cr = Cash Came In, Dr = Cash Deducted." },
            { title: "Switch Anytime on Money Saathi", text: "You can switch between English, Kannada, and Hindi anytime from the Dashboard without losing your progress.", tip: "Help elders in your family by switching to their preferred language." }
          ],
          quiz: [
            { q: "Can you choose Kannada or Hindi on most bank ATMs?", options: ["Yes, ATMs offer regional language options", "No, only numbers exist", "Only bank staff can use ATMs"], answer: 0, explain: "ATMs let you select your preferred local language at the start." },
            { q: "How does Money Saathi help if someone cannot read easily?", options: ["It uses Audio Mode to speak lessons aloud", "It locks the screen", "It asks for money"], answer: 0, explain: "Audio Learning Mode speaks steps, tips, and quizzes aloud." },
            { q: "In a bank SMS, what does 'Credited (Cr)' mean?", options: ["Money has been added INTO your account", "Money was stolen", "Account is closed"], answer: 0, explain: "'Credited' means money came into your bank account." },
            { q: "Who provides local-language banking services right inside or near villages?", options: ["Bank Mitra (Business Correspondent)", "Unknown lottery caller", "Bus conductor"], answer: 0, explain: "Bank Mitras help rural citizens with deposits, withdrawals, and balance checks." },
            { q: "In a bank SMS, what does 'Debited (Dr)' mean?", options: ["Money was taken OUT / spent from your account", "Free bonus added", "Passbook is full"], answer: 0, explain: "'Debited' means money left your bank account." }
          ]
        },
        kn: {
          title: "ಸ್ಥಳೀಯ ಭಾಷಾ ಬೆಂಬಲ",
          summary: "ಕನ್ನಡ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬ್ಯಾಂಕಿಂಗ್, ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಸೇವೆ, ಎಟಿಎಂ ಮತ್ತು ಆಡಿಯೋ ಮಾರ್ಗದರ್ಶಿ ಬಳಸಿ.",
          practiceTitle: "ದೈನಂದಿನ ಬ್ಯಾಂಕ್ ವಾಕ್ಯಗಳು ಮತ್ತು ಧ್ವನಿ ಪರೀಕ್ಷೆ",
          practiceInstruction: "ಬ್ಯಾಂಕಿನಲ್ಲಿ ಮಾತನಾಡುವ ಸಾಮಾನ್ಯ ವಾಕ್ಯಗಳನ್ನು ಕೇಳಲು ಕೆಳಗಿನ 'ಕೇಳಿ' ಬಟನ್ ಒತ್ತಿ.",
          steps: [
            { title: "ನಿಮ್ಮ ಭಾಷೆ ನಿಮ್ಮ ಹಕ್ಕು", text: "ಭಾರತದ ಬ್ಯಾಂಕ್‌ಗಳು ಕನ್ನಡ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಜಮಾ ಚೀಟಿ, ಎಟಿಎಂ ಪರದೆ ಮತ್ತು ಸಹಾಯ ಒದಗಿಸುತ್ತವೆ.", tip: "ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಕನ್ನಡದ ಫಾರ್ಮ್‌ಗಳನ್ನು ಕೇಳಿ ಪಡೆಯಿರಿ." },
            { title: "ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಸೇವೆ", text: "ಹಳ್ಳಿಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್ ಮಿತ್ರ (BC) ಕೇಂದ್ರಗಳಿದ್ದು, ನಿಮ್ಮ ಸ್ಥಳೀಯ ಭಾಷೆಯಲ್ಲಿಯೇ ಹಣ ಜಮಾ, ಬ್ಯಾಲೆನ್ಸ್ ಮತ್ತು ಆಧಾರ್ ಹಣ ಪಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ.", tip: "ವ್ಯವಹಾರ ಮುಗಿದ ನಂತರ ಪ್ರಿಂಟೆಡ್ ರಶೀದಿ ಪಡೆಯಿರಿ." },
            { title: "ಆಡಿಯೋ ಕಲಿಕೆ ವಿಧಾನ", text: "ಓದಲು ಕಷ್ಟವಾದರೆ ಮೇಲಿನ 'ಕೇಳಿ' ಬಟನ್ ಆನ್ ಮಾಡಿ. ಮನಿ ಸಾಥಿ ಪ್ರತಿ ಪಾಠ ಮತ್ತು ಪ್ರಶ್ನೆಯನ್ನು ಓದಿ ಹೇಳುತ್ತದೆ.", tip: "ಧ್ವನಿ ವೇಗವಾಗಿದ್ದರೆ 'ನಿಧಾನ (0.8x)' ಬಟನ್ ಬಳಸಿ." },
            { title: "ಎಟಿಎಂ ಮತ್ತು ಫೋನ್ ಧ್ವನಿ ಆಯ್ಕೆ", text: "ಎಟಿಎಂ ಬಳಸುವಾಗ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಹಾಯವಾಣಿಯಲ್ಲಿ ಮೊದಲಿಗೆ ಕನ್ನಡ, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್ ಆಯ್ಕೆ ಮಾಡಿಕೊಳ್ಳಬಹುದು.", tip: "ಗಡಿಬಿಡಿ ಮಾಡದೆ ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ." },
            { title: "ಬ್ಯಾಂಕ್ ಎಸ್‌ಎಂಎಸ್ ಪದಗಳ ಅರ್ಥ", text: "ಮೆಸೇಜ್‌ನಲ್ಲಿ 'Credited (Cr)' ಎಂದರೆ ಖಾತೆಗೆ ಹಣ ಬಂದಿದೆ ಎಂದು ಅರ್ಥ. 'Debited (Dr)' ಎಂದರೆ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗಿದೆ ಎಂದು ಅರ್ಥ.", tip: "Cr = ಹಣ ಜಮಾ, Dr = ಹಣ ಖರ್ಚು." },
            { title: "ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಾಯಿಸಿ", text: "ನಿಮ್ಮ ಪ್ರಗತಿ ಕಳೆದುಕೊಳ್ಳದೆ ಯಾವಾಗ ಬೇಕಾದರೂ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಭಾಷೆ ಬದಲಾಯಿಸಬಹುದು.", tip: "ಕುಟುಂಬದವರಿಗೆ ಅವರ ಭಾಷೆಯಲ್ಲಿ ತೋರಿಸಿ ಕಲಿಸಿ." }
          ],
          quiz: [
            { q: "ಬಹುತೇಕ ಬ್ಯಾಂಕ್ ಎಟಿಎಂಗಳಲ್ಲಿ ಕನ್ನಡ ಅಥವಾ ಹಿಂದಿ ಆಯ್ಕೆ ಮಾಡಬಹುದೇ?", options: ["ಹೌದು, ಸ್ಥಳೀಯ ಭಾಷೆ ಆಯ್ಕೆ ಲಭ್ಯವಿದೆ", "ಇಲ್ಲ", "ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿಗೆ ಮಾತ್ರ"], answer: 0, explain: "ಎಟಿಎಂ ಪರದೆಯಲ್ಲೇ ನಿಮಗೆ ಬೇಕಾದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಬಹುದು." },
            { q: "ಓದಲು ಬಾರದವರಿಗೆ ಮನಿ ಸಾಥಿ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", options: ["ಆಡಿಯೋ ಮೂಲಕ ಪಾಠಗಳನ್ನು ಓದಿ ಹೇಳುತ್ತದೆ", "ಪರದೆ ಬಂದ್ ಮಾಡುತ್ತದೆ", "ಹಣ ಕೇಳುತ್ತದೆ"], answer: 0, explain: "ಕೇಳಿ ಕಲಿಯಿರಿ ವಿಧಾನವು ಎಲ್ಲವನ್ನೂ ಧ್ವನಿಯ ಮೂಲಕ ಕಲಿಸುತ್ತದೆ." },
            { q: "ಬ್ಯಾಂಕ್ ಎಸ್‌ಎಂಎಸ್‌ನಲ್ಲಿ 'Credited (Cr)' ಎಂದರೆ ಏನು?", options: ["ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಜಮಾ ಆಗಿದೆ", "ಹಣ ಕಳುವಾಗಿದೆ", "ಖಾತೆ ಬಂದ್ ಆಗಿದೆ"], answer: 0, explain: "'Credited' ಎಂದರೆ ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಬಂದಿದೆ ಎಂದು ಅರ್ಥ." },
            { q: "ಹಳ್ಳಿಗಳಲ್ಲಿ ಸ್ಥಳೀಯ ಭಾಷೆಯಲ್ಲಿ ಬ್ಯಾಂಕಿಂಗ್ ಸಹಾಯ ಯಾರು ನೀಡುತ್ತಾರೆ?", options: ["ಬ್ಯಾಂಕ್ ಮಿತ್ರ (Business Correspondent)", "ನಕಲಿ ಲಾಟರಿ ಕರೆಗಾರ", "ಬಸ್ ಕಂಡಕ್ಟರ್"], answer: 0, explain: "ಬ್ಯಾಂಕ್ ಮಿತ್ರರು ಹಳ್ಳಿಗಳಲ್ಲೇ ಸುಲಭ ಬ್ಯಾಂಕಿಂಗ್ ಸೇವೆ ನೀಡುತ್ತಾರೆ." },
            { q: "ಬ್ಯಾಂಕ್ ಎಸ್‌ಎಂಎಸ್‌ನಲ್ಲಿ 'Debited (Dr)' ಎಂದರೆ ಏನು?", options: ["ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗಿದೆ", "ಉಚಿತ ಬೋನಸ್ ಬಂದಿದೆ", "ಪಾಸ್‌ಬುಕ್ ತುಂಬಿದೆ"], answer: 0, explain: "'Debited' ಎಂದರೆ ಖಾತೆಯಿಂದ ಹಣ ಹೊರಗೆ ಹೋಗಿದೆ ಎಂದು ಅರ್ಥ." }
          ]
        },
        hi: {
          title: "स्थानीय भाषा सहायता",
          summary: "हिन्दी, कन्नड़ और अंग्रेज़ी में बैंकिंग, बैंक मित्र सेवा, एटीएम, एसएमएस और ऑडियो गाइड का उपयोग सीखें।",
          practiceTitle: "बैंक बातचीत अभ्यास और आवाज़ जाँच",
          practiceInstruction: "नीचे दिए गए रोज़मर्रा के बैंक वाक्यों को अपनी भाषा में सुनने के लिए 'सुनें' दबाएं।",
          steps: [
            { title: "अपनी भाषा में बैंकिंग आपका अधिकार है", text: "बैंक आपको हिन्दी, कन्नड़ और अंग्रेज़ी जैसी भाषाओं में जमा पर्ची, फ़ॉर्म, एटीएम स्क्रीन और सहायता देते हैं।", tip: "बैंक काउंटर पर अपनी भाषा में फ़ॉर्म माँगें।" },
            { title: "गाँव में बैंक मित्र (BC) की मदद", text: "गाँवों के पास बैंक मित्र केंद्र होते हैं जहाँ आपकी ही भाषा में पैसे जमा करने, निकालने और बैलेंस जाँचने की सुविधा मिलती है।", tip: "लेन-देन के बाद बैंक मित्र से रसीद ज़रूर लें।" },
            { title: "ऑडियो सीखने का तरीका", text: "अगर पढ़ने में कठिनाई हो तो ऊपर 'सुनें' मोड चालू करें। मनी साथी हर पाठ और सवाल बोलकर सुनाता है।", tip: "आवाज़ तेज़ लगे तो 'धीमा (0.8x)' बटन दबाएं।" },
            { title: "एटीएम और फ़ोन हेल्पलाइन भाषा", text: "एटीएम शुरू करते ही और आधिकारिक बैंक हेल्पलाइन पर आप हिन्दी, कन्नड़ या अंग्रेज़ी चुन सकते हैं।", tip: "आराम से विकल्प सुनकर अपनी भाषा चुनें।" },
            { title: "बैंक एसएमएस के शब्दों का मतलब", text: "मैसेज में 'Credited (Cr)' का मतलब है खाते में पैसा आया है, और 'Debited (Dr)' का मतलब है खाते से पैसा कटा है।", tip: "Cr = पैसा आया, Dr = पैसा कटा।" },
            { title: "कभी भी भाषा बदलें", text: "आप बिना अपनी प्रगति खोए डैशबोर्ड से कभी भी भाषा बदल सकते हैं।", tip: "परिवार के बड़ों को भी उनकी भाषा में सिखाएं।" }
          ],
          quiz: [
            { q: "क्या अधिकतर बैंक एटीएम में हिन्दी या स्थानीय भाषा चुनी जा सकती है?", options: ["हाँ, एटीएम में स्थानीय भाषा का विकल्प होता है", "नहीं", "सिर्फ़ बैंक स्टाफ़ के लिए"], answer: 0, explain: "एटीएम शुरू होते ही आप अपनी पसंदीदा भाषा चुन सकते हैं।" },
            { q: "जिन्हें पढ़ना कठिन लगता है, उनकी मदद मनी साथी कैसे करता है?", options: ["ऑडियो मोड से बोलकर सिखाता है", "स्क्रीन बंद कर देता है", "पैसे माँगता है"], answer: 0, explain: "ऑडियो मोड हर कदम और सवाल को बोलकर सुनाता है।" },
            { q: "बैंक के एसएमएस में 'Credited (Cr)' का क्या मतलब होता है?", options: ["आपके खाते में पैसा जमा हुआ है", "पैसा चोरी हो गया", "खाता बंद है"], answer: 0, explain: "'Credited' का अर्थ है खाते में पैसे आए हैं।" },
            { q: "गाँवों में स्थानीय भाषा में बैंकिंग सेवा कौन देता है?", options: ["बैंक मित्र (बिज़नेस कॉरेस्पॉन्डेंट)", "नकली लॉटरी कॉलर", "बस कंडक्टर"], answer: 0, explain: "बैंक मित्र ग्रामीण लोगों को पास ही बैंकिंग मदद देते हैं।" },
            { q: "बैंक के एसएमएस में 'Debited (Dr)' का क्या मतलब होता है?", options: ["खाते से पैसा कटा / निकाला गया है", "मुफ़्त बोनस मिला", "पासबुक भर गई"], answer: 0, explain: "'Debited' का अर्थ है खाते से पैसे निकले हैं।" }
          ]
        }
      }
    },
    {
      id: "digital-payment",
      practiceType: "upi_sim",
      content: {
        en: {
          title: "Digital Payment Safety",
          summary: "Use UPI & QR codes safely, avoid unknown collect requests, understand failed-payment refunds, and lock your SIM.",
          practiceTitle: "Safe QR Payment Simulator",
          practiceInstruction: "Practice checking a shop name before paying and see what happens if a trickster asks for PIN to send you money.",
          steps: [
            { title: "Paying via Shop QR Codes", text: "Scanning a shop's QR code sends money straight from your bank account to theirs without needing exact cash change.", tip: "Wait for the green confirmation tick." },
            { title: "Verify Name & Amount", text: "Before entering your UPI PIN, always read or verify the shopkeeper's name and exact rupee amount on screen.", tip: "Ask the shopkeeper to confirm if unsure." },
            { title: "Golden Rule: Receiving Money", text: "You enter your UPI PIN ONLY to send money OUT. To RECEIVE money, you NEVER enter your PIN or approve a 'Collect / Pay Request'.", tip: "If someone says 'Enter PIN for refund/prize', it is fraud!" },
            { title: "Check SMS Alerts & Transaction ID", text: "Always check the bank SMS after a digital payment to confirm how much was paid, the Transaction ID, and your remaining balance.", tip: "Keep SMS alerts active on your mobile number." },
            { title: "What If a Payment Fails?", text: "If money is deducted during a failed UPI payment, do NOT panic or search random helpline numbers—most failed amounts auto-refund within 2–3 working days.", tip: "Check your bank passbook or official app support." },
            { title: "Phone & SIM Lock Safety", text: "Keep a screen lock on your phone and never hand your unlocked phone with UPI apps to strangers. If your phone is lost, call your mobile network and bank immediately.", tip: "Your phone lock protects your mobile banking." }
          ],
          quiz: [
            { q: "To RECEIVE ₹500 from someone via UPI, should you enter your UPI PIN?", options: ["No, NEVER enter PIN to receive money", "Yes, always", "Only twice"], answer: 0, explain: "Entering your UPI PIN always sends money OUT, never brings money in." },
            { q: "What should you check on screen after scanning a shop QR code?", options: ["Receiver's name and amount", "Only phone signal", "Nothing"], answer: 0, explain: "Always verify the shopkeeper's name and amount before paying." },
            { q: "If a stranger sends a UPI 'Collect Request' claiming it will credit a prize, what should you do?", options: ["Decline it — approving takes money out of your account", "Approve and type your PIN", "Send them extra money"], answer: 0, explain: "Approving a collect request pays money out, never receives money." },
            { q: "If money is cut during a failed UPI payment, what usually happens?", options: ["The bank auto-refunds it within 2–3 working days", "You must pay the shopkeeper 5 times more", "You should tell your PIN on a random website"], answer: 0, explain: "Banks automatically refund failed digital transactions within a few days." },
            { q: "If your mobile phone with UPI apps is lost or stolen, what should you do first?", options: ["Block your SIM and inform your bank to pause UPI/mobile banking", "Do nothing for a month", "Write your PIN on social media"], answer: 0, explain: "Blocking your SIM and alerting your bank immediately keeps your money safe." }
          ]
        },
        kn: {
          title: "ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ",
          summary: "ಯುಪಿಐ ಮತ್ತು ಕ್ಯೂಆರ್ ಕೋಡ್ ಸುರಕ್ಷಿತ ಬಳಕೆ, ಕಲೆಕ್ಟ್ ವಿನಂತಿ ಎಚ್ಚರಿಕೆ, ವಿಫಲ ಪಾವತಿ ರೀಫಂಡ್ ಮತ್ತು ಫೋನ್ ಲಾಕ್ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
          practiceTitle: "ಸುರಕ್ಷಿತ ಕ್ಯೂಆರ್ ಪಾವತಿ ಅಭ್ಯಾಸ",
          practiceInstruction: "ಪಾವತಿ ಮಾಡುವ ಮೊದಲು ಅಂಗಡಿ ಹೆಸರು ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ಹಣ ಪಡೆಯಲು ಪಿನ್ ಕೇಳಿದರೆ ಏನಾಗುತ್ತದೆ ಎಂದು ನೋಡಿ.",
          steps: [
            { title: "ಕ್ಯೂಆರ್ ಕೋಡ್ ಪಾವತಿ", text: "ಅಂಗಡಿಯ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದರಿಂದ ಚಿಲ್ಲರೆ ತೊಂದರೆಯಿಲ್ಲದೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನಿಂದ ಹಣ ಪಾವತಿಯಾಗುತ್ತದೆ.", tip: "ಹಸಿರು ಗುರುತು ಬರುವವರೆಗೆ ಕಾಯಿರಿ." },
            { title: "ಹೆಸರು ಮತ್ತು ಮೊತ್ತ ಪರೀಕ್ಷಿಸಿ", text: "ಪಿನ್ ಹಾಕುವ ಮೊದಲು ಪರದೆಯ ಮೇಲೆ ಅಂಗಡಿಯವರ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ರೂಪಾಯಿ ಮೊತ್ತವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.", tip: "ಸಂದೇಹವಿದ್ದರೆ ಅಂಗಡಿಯವರನ್ನು ಕೇಳಿ." },
            { title: "ಮುಖ್ಯ ನಿಯಮ: ಹಣ ಪಡೆಯುವುದು", text: "ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ ಪಿನ್ ಬೇಕು. ಹಣ ಸ್ವೀಕರಿಸಲು ಎಂದಿಗೂ ಯುಪಿಐ ಪಿನ್ ಹಾಕಬೇಡಿ ಅಥವಾ 'Pay / Collect' ವಿನಂತಿ ಒಪ್ಪಿಕೊಳ್ಳಬೇಡಿ!", tip: "ರೀಫಂಡ್ ಅಥವಾ ಬಹುಮಾನಕ್ಕೆ ಪಿನ್ ಹಾಕಿ ಎಂದರೆ ಅದು ವಂಚನೆ!" },
            { title: "ಎಸ್‌ಎಂಎಸ್ ಮತ್ತು ಟ್ರಾನ್ಸಾಕ್ಷನ್ ಐಡಿ", text: "ಪಾವತಿ ನಂತರ ಬ್ಯಾಂಕ್‌ನಿಂದ ಬರುವ ಎಸ್‌ಎಂಎಸ್ ಮೂಲಕ ಕಡಿತವಾದ ಹಣ ಮತ್ತು ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸಿ.", tip: "ಮೊಬೈಲ್ ಎಸ್‌ಎಂಎಸ್ ಅಲರ್ಟ್ ಸಕ್ರಿಯವಾಗಿಡಿ." },
            { title: "ಪಾವತಿ ವಿಫಲವಾದರೆ ಏನಾಗುತ್ತದೆ?", text: "ಪಾವತಿ ಫೇಲ್ ಆಗಿ ಹಣ ಕಡಿತವಾದರೆ ಗಾಬರಿಯಾಗಬೇಡಿ; ಸಾಮಾನ್ಯವಾಗಿ 2-3 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ಹಣ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಖಾತೆಗೆ ವಾಪಸ್ ಬರುತ್ತದೆ.", tip: "ಇಂಟರ್ನೆಟ್‌ನಲ್ಲಿ ಅಪರಿಚಿತ ಹೆಲ್ಪ್‌ಲೈನ್ ನಂಬರ್ ಹುಡುಕಬೇಡಿ." },
            { title: "ಫೋನ್ ಮತ್ತು ಸಿಮ್ ಲಾಕ್ ಸುರಕ್ಷತೆ", text: "ಫೋನ್‌ಗೆ ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಇಡಿ. ಫೋನ್ ಕಳೆದುಹೋದರೆ ತಕ್ಷಣ ಸಿಮ್ ಬ್ಲಾಕ್ ಮಾಡಿಸಿ ಮತ್ತು ಬ್ಯಾಂಕಿಗೆ ತಿಳಿಸಿ.", tip: "ಫೋನ್ ಲಾಕ್ ನಿಮ್ಮ ಯುಪಿಐ ಖಾತೆಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ." }
          ],
          quiz: [
            { q: "ಯುಪಿಐ ಮೂಲಕ ₹500 ಪಡೆಯಲು ನೀವು ಪಿನ್ ಹಾಕಬೇಕೇ?", options: ["ಇಲ್ಲ, ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಹಾಕಬಾರದು", "ಹೌದು, ಹಾಕಬೇಕು", "ಎರಡು ಬಾರಿ ಹಾಕಬೇಕು"], answer: 0, explain: "ಪಿನ್ ಹಾಕಿದರೆ ಹಣ ಖಾತೆಯಿಂದ ಹೊರಗೆ ಹೋಗುತ್ತದೆ, ಒಳಗೆ ಬರುವುದಿಲ್ಲ." },
            { q: "ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ನಂತರ ಪರದೆಯಲ್ಲಿ ಏನು ನೋಡಬೇಕು?", options: ["ಅಂಗಡಿಯವರ ಹೆಸರು ಮತ್ತು ಹಣದ ಮೊತ್ತ", "ಸಿಗ್ನಲ್ ಮಾತ್ರ", "ಏನೂ ಬೇಡ"], answer: 0, explain: "ಯಾವಾಗಲೂ ಹೆಸರು ಮತ್ತು ಮೊತ್ತವನ್ನು ಪರೀಕ್ಷಿಸಿ ಪಾವತಿಸಿ." },
            { q: "ಅಪರಿಚಿತರು ಯುಪಿಐ 'Collect Request' ಕಳುಹಿಸಿ ಹಣ ಬರುತ್ತದೆ ಎಂದರೆ ಏನು ಮಾಡಬೇಕು?", options: ["ತಿರಸ್ಕರಿಸಬೇಕು — ಅದನ್ನು ಒಪ್ಪಿದರೆ ನಿಮ್ಮ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ", "ಪಿನ್ ಹಾಕಿ ಒಪ್ಪಿಕೊಳ್ಳಬೇಕು", "ಹೆಚ್ಚುವರಿ ಹಣ ಕಳುಹಿಸಬೇಕು"], answer: 0, explain: "ಕಲೆಕ್ಟ್ ವಿನಂತಿ ಒಪ್ಪಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಹೋಗುತ್ತದೆ." },
            { q: "ಯುಪಿಐ ಪಾವತಿ ವಿಫಲವಾಗಿ ಹಣ ಕಡಿತವಾದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಏನಾಗುತ್ತದೆ?", options: ["2-3 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ಹಣ ವಾಪಸ್ ಬರುತ್ತದೆ", "ಹಣ ಶಾಶ್ವತವಾಗಿ ಹೋಗುತ್ತದೆ", "ಅಪರಿಚಿತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪಿನ್ ಹಾಕಬೇಕು"], answer: 0, explain: "ವಿಫಲವಾದ ವಹಿವಾಟಿನ ಹಣವನ್ನು ಬ್ಯಾಂಕ್ ತಾನಾಗಿಯೇ ವಾಪಸ್ ನೀಡುತ್ತದೆ." },
            { q: "ಯುಪಿಐ ಆ್ಯಪ್ ಇರುವ ಮೊಬೈಲ್ ಕಳೆದುಹೋದರೆ ಮೊದಲು ಏನು ಮಾಡಬೇಕು?", options: ["ತಕ್ಷಣ ಸಿಮ್ ಬ್ಲಾಕ್ ಮಾಡಿ ಬ್ಯಾಂಕಿಗೆ ತಿಳಿಸಬೇಕು", "ಒಂದು ತಿಂಗಳು ಸುಮ್ಮನಿರಬೇಕು", "ಪಿನ್ ಎಲ್ಲರಿಗೂ ಹೇಳಬೇಕು"], answer: 0, explain: "ಸಿಮ್ ಬ್ಲಾಕ್ ಮಾಡಿ ಬ್ಯಾಂಕಿಗೆ ತಿಳಿಸುವುದರಿಂದ ಹಣ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ." }
          ]
        },
        hi: {
          title: "डिजिटल भुगतान सुरक्षा",
          summary: "यूपीआई और क्यूआर कोड का सुरक्षित उपयोग, कलेक्ट रिक्वेस्ट से बचाव, फ़ेल पेमेंट रिफ़ंड और फ़ोन सुरक्षा सीखें।",
          practiceTitle: "सुरक्षित क्यूआर भुगतान अभ्यास",
          practiceInstruction: "भुगतान से पहले दुकान का नाम जाँचने और पैसे लेने के नाम पर पिन के जाल से बचने का अभ्यास करें।",
          steps: [
            { title: "दुकान के क्यूआर कोड से भुगतान", text: "क्यूआर कोड स्कैन करने से छुट्टे पैसों के बिना सीधे आपके बैंक खाते से दुकानदार के खाते में पैसा जाता है।", tip: "हरा सही निशान आने तक प्रतीक्षा करें।" },
            { title: "नाम और रकम की जाँच", text: "यूपीआई पिन डालने से पहले स्क्रीन पर दुकानदार का नाम और सही रुपये ध्यान से जाँचें।", tip: "शक हो तो दुकानदार से नाम पूछें।" },
            { title: "सुनहरा नियम: पैसे प्राप्त करना", text: "पिन सिर्फ़ पैसे भेजने के लिए होता है। पैसे प्राप्त करने के लिए कभी पिन न डालें और न ही किसी अनजान 'Collect / Pay' रिक्वेस्ट को स्वीकार करें!", tip: "कोई रिफ़ंड या इनाम के नाम पर पिन माँगे तो वह धोखा है!" },
            { title: "एसएमएस और ट्रांज़ैक्शन आईडी", text: "भुगतान के बाद बैंक का एसएमएस ज़रूर पढ़ें ताकि कटी हुई रकम और बचा बैलेंस पता रहे।", tip: "अपने मोबाइल पर बैंक एसएमएस चालू रखें।" },
            { title: "पेमेंट फ़ेल होने पर क्या होता है?", text: "अगर यूपीआई पेमेंट फ़ेल हो जाए और पैसा कट जाए, तो घबराएं नहीं—ज़्यादातर मामलों में 2-3 कार्य दिवसों में पैसा अपने आप वापस आ जाता है।", tip: "इंटरनेट पर अनजान नंबरों पर कॉल न करें।" },
            { title: "फ़ोन और सिम लॉक की सुरक्षा", text: "फ़ोन पर हमेशा पासवर्ड लॉक रखें। फ़ोन खोने पर तुरंत मोबाइल सिम बंद कराएं और बैंक को सूचित करें।", tip: "फ़ोन लॉक आपके मोबाइल बैंकिंग की पहली सुरक्षा है।" }
          ],
          quiz: [
            { q: "यूपीआई से ₹500 प्राप्त करने के लिए क्या आपको पिन डालना होगा?", options: ["नहीं, पैसे लेने के लिए कभी पिन नहीं डालते", "हाँ, हमेशा", "दो बार"], answer: 0, explain: "पिन डालने से पैसा हमेशा खाते से कटता है, आता नहीं।" },
            { q: "क्यूआर स्कैन करने के बाद स्क्रीन पर क्या जाँचना ज़रूरी है?", options: ["पाने वाले का नाम और रकम", "सिर्फ़ नेटवर्क", "कुछ नहीं"], answer: 0, explain: "पिन से पहले हमेशा नाम और सही रकम जाँचें।" },
            { q: "कोई अनजान व्यक्ति यूपीआई 'Collect Request' भेजकर कहे कि इससे इनाम मिलेगा, तो क्या करें?", options: ["तुरंत अस्वीकार (Decline) करें", "पिन डालकर स्वीकार करें", "और पैसे भेजें"], answer: 0, explain: "कलेक्ट रिक्वेस्ट स्वीकार करने से पैसे आपके खाते से कटते हैं।" },
            { q: "यूपीआई पेमेंट फ़ेल होने पर कटे हुए पैसे का क्या होता है?", options: ["बैंक 2-3 कार्य दिवसों में अपने आप वापस कर देता है", "पैसा हमेशा के लिए खो जाता है", "अनजान वेबसाइट पर पिन डालना होता है"], answer: 0, explain: "फ़ेल लेन-देन का पैसा बैंक स्वतः वापस भेज देता है।" },
            { q: "यूपीआई वाला फ़ोन खो या चोरी हो जाए तो सबसे पहले क्या करें?", options: ["सिम ब्लॉक कराएं और बैंक को तुरंत सूचित करें", "एक महीने इंतज़ार करें", "सबको अपना पिन बताएं"], answer: 0, explain: "सिम और बैंकिंग बंद कराने से खाता सुरक्षित रहता है।" }
          ]
        }
      }
    },
    {
      id: "govt-schemes",
      practiceType: "dbt_check",
      content: {
        en: {
          title: "Government Scheme Awareness",
          summary: "Understand DBT, Aadhaar seeding, PMJDY Jan Dhan overdraft, Kisan Credit Card, Atal Pension, and insurance.",
          practiceTitle: "Benefit Readiness Checklist",
          practiceInstruction: "Tick the items you have ready to ensure government benefits arrive directly in your bank account.",
          steps: [
            { title: "Direct Benefit Transfer (DBT)", text: "Pensions, gas subsidies, scholarships, and farmer support are sent straight to your bank account without any middleman.", tip: "You receive 100% of your benefit directly." },
            { title: "Aadhaar Bank Seeding", text: "Visit your bank branch with your Aadhaar card and passbook to ensure Aadhaar DBT seeding is linked to your active account.", tip: "If you have multiple accounts, ask which one is DBT-active." },
            { title: "PMJDY Jan Dhan & Overdraft", text: "Jan Dhan accounts have zero minimum balance, come with a RuPay Debit card, and eligible active accounts can get an emergency overdraft facility up to ₹10,000.", tip: "Keep your account active with small regular transactions." },
            { title: "Low-Cost Insurance (PMSBY & PMJJBY)", text: "Through your bank account, you can get ₹2 lakh accident insurance (PMSBY) for ₹20/year and ₹2 lakh life insurance (PMJJBY) for ₹436/year.", tip: "Ask your bank branch or Bank Mitra for enrollment forms." },
            { title: "Atal Pension Yojana (APY) & Sukanya Samriddhi", text: "APY helps unorganized workers build a guaranteed monthly pension after age 60. Sukanya Samriddhi helps families save for a girl child's education and future.", tip: "Small monthly contributions build lifelong security." },
            { title: "Kisan Credit Card (KCC)", text: "Farmers can apply for a Kisan Credit Card at banks to get crop and farming loans at low government-supported interest rates.", tip: "Avoid borrowing farm money from high-interest moneylenders." }
          ],
          quiz: [
            { q: "How does DBT send government money to beneficiaries?", options: ["Directly into their Aadhaar-linked bank account", "Through unknown agents", "By cash in mail"], answer: 0, explain: "DBT sends full government benefits straight to your bank account." },
            { q: "Why should your Aadhaar be seeded with your bank account?", options: ["So government subsidies and pensions reach you smoothly", "To change phone wallpaper", "No reason"], answer: 0, explain: "Aadhaar seeding connects your identity to your bank account for DBT." },
            { q: "Which scheme helps farmers get crop loans at low bank interest rates?", options: ["Kisan Credit Card (KCC)", "Fake Lottery SMS", "Screen-Sharing App"], answer: 0, explain: "Kisan Credit Card provides affordable crop credit to farmers through banks." },
            { q: "What is the yearly fee for ₹2 lakh accident insurance under PMSBY through a bank?", options: ["Only ₹20 per year", "₹20,000 per year", "₹5,000 per month"], answer: 0, explain: "PMSBY provides ₹2 lakh accident cover for just ₹20 a year." },
            { q: "What benefit does Atal Pension Yojana (APY) provide?", options: ["A guaranteed monthly pension after age 60", "Free movie tickets", "Instant lottery cash"], answer: 0, explain: "APY helps workers receive a steady monthly pension in old age." }
          ]
        },
        kn: {
          title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಅರಿವು",
          summary: "ಡಿಬಿಟಿ, ಆಧಾರ್ ಸೀಡಿಂಗ್, ಜನ್ ಧನ್ ಓವರ್‌ಡ್ರಾಫ್ಟ್, ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್, ಅಟಲ್ ಪಿಂಚಣಿ ಮತ್ತು ವಿಮೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
          practiceTitle: "ಡಿಬಿಟಿ ಸಿದ್ಧತಾ ಪಟ್ಟಿ",
          practiceInstruction: "ಸರ್ಕಾರಿ ಸೌಲಭ್ಯಗಳು ನೇರವಾಗಿ ಖಾತೆಗೆ ಬರಲು ಈ ಅಂಶಗಳು ಸಿದ್ಧವಿವೆಯೇ ಎಂದು ಗುರುತಿಸಿ.",
          steps: [
            { title: "ನೇರ ನಗದು ವರ್ಗಾವಣೆ (DBT)", text: "ಪಿಂಚಣಿ, ಗ್ಯಾಸ್ ಸಬ್ಸಿಡಿ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ರೈತ ನೆರವು ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಖಾತೆಗೆ ಬರುತ್ತದೆ.", tip: "ಸಂಪೂರ್ಣ ಹಣ ನೇರವಾಗಿ ನಿಮಗೆ ತಲುಪುತ್ತದೆ." },
            { title: "ಆಧಾರ್ ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್", text: "ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಪಾಸ್‌ಬುಕ್ ತೆಗೆದುಕೊಂಡು ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಆಧಾರ್ ಡಿಬಿಟಿ ಲಿಂಕ್ ಆಗಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.", tip: "ಹೆಚ್ಚು ಖಾತೆಗಳಿದ್ದರೆ ಯಾವುದಕ್ಕೆ ಡಿಬಿಟಿ ಬರುತ್ತದೆ ಎಂದು ಕೇಳಿ." },
            { title: "ಜನ್ ಧನ್ ಖಾತೆ ಮತ್ತು ಓವರ್‌ಡ್ರಾಫ್ಟ್", text: "ಜನ್ ಧನ್ ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಖಾತೆಯೊಂದಿಗೆ ರೂಪೇ ಕಾರ್ಡ್ ಸಿಗುತ್ತದೆ ಮತ್ತು ಅರ್ಹ ಖಾತೆಗಳಿಗೆ ತುರ್ತು ₹10,000 ವರೆಗೆ ಓವರ್‌ಡ್ರಾಫ್ಟ್ ಸೌಲಭ್ಯ ಇರುತ್ತದೆ.", tip: "ಖಾತೆಯನ್ನು ಸಕ್ರಿಯವಾಗಿಡಲು ಆಗಾಗ ವ್ಯವಹಾರ ಮಾಡಿ." },
            { title: "ಕಡಿಮೆ ವೆಚ್ಚದ ವಿಮಾ ಯೋಜನೆಗಳು", text: "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮೂಲಕ ವರ್ಷಕ್ಕೆ ₹20 ಕ್ಕೆ ₹2 ಲಕ್ಷ ಅಪಘಾತ ವಿಮೆ (PMSBY) ಮತ್ತು ₹436 ಕ್ಕೆ ₹2 ಲಕ್ಷ ಜೀವ ವಿಮೆ (PMJJBY) ಸಿಗುತ್ತದೆ.", tip: "ಬ್ಯಾಂಕ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಿತ್ರರ ಬಳಿ ಅರ್ಜಿ ಕೇಳಿ." },
            { title: "ಅಟಲ್ ಪಿಂಚಣಿ ಮತ್ತು ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ", text: "ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆಯು 60 ವರ್ಷದ ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ಪಿಂಚಣಿ ನೀಡುತ್ತದೆ. ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಹೆಣ್ಣು ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯಕ್ಕೆ ಉಳಿತಾಯ ಯೋಜನೆಯಾಗಿದೆ.", tip: "ಸಣ್ಣ ಮಾಸಿಕ ಉಳಿತಾಯ ಜೀವನಪೂರ್ತಿ ಭದ್ರತೆ ನೀಡುತ್ತದೆ." },
            { title: "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)", text: "ರೈತರು ಬ್ಯಾಂಕ್‌ಗಳ ಮೂಲಕ ಕಡಿಮೆ ಬಡ್ಡಿ ದರದಲ್ಲಿ ಬೆಳೆ ಸಾಲ ಪಡೆಯಲು ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಪಡೆಯಬಹುದು.", tip: "ಹೆಚ್ಚು ಬಡ್ಡಿಯ ಖಾಸಗಿ ಸಾಲವನ್ನು ತಪ್ಪಿಸಿ." }
          ],
          quiz: [
            { q: "ಡಿಬಿಟಿ (DBT) ಮೂಲಕ ಸರ್ಕಾರಿ ಹಣ ಹೇಗೆ ತಲುಪುತ್ತದೆ?", options: ["ನೇರವಾಗಿ ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ", "ಮಧ್ಯವರ್ತಿಗಳ ಮೂಲಕ", "ಅಂಚೆಯಲ್ಲಿ ನಗದು"], answer: 0, explain: "ಡಿಬಿಟಿ ಸಂಪೂರ್ಣ ಹಣವನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ಖಾತೆಗೆ ಕಳುಹಿಸುತ್ತದೆ." },
            { q: "ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಸೀಡಿಂಗ್ ಏಕೆ ಬೇಕು?", options: ["ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ ಮತ್ತು ಪಿಂಚಣಿ ಸುಲಭವಾಗಿ ಬರಲು", "ಫೋನ್ ವಾಲ್‌ಪೇಪರ್‌ಗೆ", "ಕಾರಣವಿಲ್ಲ"], answer: 0, explain: "ಆಧಾರ್ ಸೀಡಿಂಗ್ ಡಿಬಿಟಿ ಹಣವನ್ನು ನಿಮ್ಮ ಖಾತೆಗೆ ತಲುಪಿಸುತ್ತದೆ." },
            { q: "ರೈತರಿಗೆ ಕಡಿಮೆ ಬಡ್ಡಿ ದರದಲ್ಲಿ ಬೆಳೆ ಸಾಲ ನೀಡುವ ಯೋಜನೆ ಯಾವುದು?", options: ["ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)", "ನಕಲಿ ಲಾಟರಿ ಎಸ್‌ಎಂಎಸ್", "ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್"], answer: 0, explain: "ಕೆಸಿಸಿ ಮೂಲಕ ರೈತರಿಗೆ ಕಡಿಮೆ ಬಡ್ಡಿಯಲ್ಲಿ ಕೃಷಿ ಸಾಲ ಸಿಗುತ್ತದೆ." },
            { q: "PMSBY ಯೋಜನೆಯಡಿ ₹2 ಲಕ್ಷ ಅಪಘಾತ ವಿಮೆಗೆ ವರ್ಷದ ಶುಲ್ಕ ಎಷ್ಟು?", options: ["ವರ್ಷಕ್ಕೆ ಕೇವಲ ₹20", "ವರ್ಷಕ್ಕೆ ₹20,000", "ತಿಂಗಳಿಗೆ ₹5,000"], answer: 0, explain: "ವರ್ಷಕ್ಕೆ ಕೇವಲ ₹20 ರಲ್ಲಿ ₹2 ಲಕ್ಷ ಅಪಘಾತ ವಿಮೆ ಸಿಗುತ್ತದೆ." },
            { q: "ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY) ಏನು ನೀಡುತ್ತದೆ?", options: ["60 ವರ್ಷದ ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ಖಚಿತ ಪಿಂಚಣಿ", "ಉಚಿತ ಸಿನಿಮಾ ಟಿಕೆಟ್", "ತಕ್ಷಣದ ಲಾಟರಿ ಹಣ"], answer: 0, explain: "ವೃದ್ಧಾಪ್ಯದಲ್ಲಿ ಪ್ರತಿ ತಿಂಗಳು ಪಿಂಚಣಿ ಪಡೆಯಲು APY ನೆರವಾಗುತ್ತದೆ." }
          ]
        },
        hi: {
          title: "सरकारी योजना जागरूकता",
          summary: "डीबीटी, आधार सीडिंग, जन धन ओवरड्राफ़्ट, किसान क्रेडिट कार्ड, अटल पेंशन और कम खर्च वाली बीमा योजनाएं जानें।",
          practiceTitle: "सरकारी लाभ तैयारी जाँच",
          practiceInstruction: "नीचे दिए बिंदुओं पर टिक करके देखें कि सरकारी पैसा सीधे पाने के लिए आपका खाता तैयार है या नहीं।",
          steps: [
            { title: "डायरेक्ट बेनिफ़िट ट्रांसफ़र (DBT)", text: "पेंशन, गैस सब्सिडी, छात्रवृत्ति और किसान सहायता बिना किसी बिचौलिए के सीधे आपके बैंक खाते में आती है।", tip: "पूरा लाभ सीधे आपको मिलता है।" },
            { title: "आधार बैंक सीडिंग", text: "अपना आधार और पासबुक लेकर बैंक शाखा में पक्का करें कि आपका आधार DBT के लिए खाते से लिंक है।", tip: "एक से ज़्यादा खाते हों तो पूछें कि DBT किसमें सक्रिय है।" },
            { title: "जन धन खाता और ओवरड्राफ़्ट", text: "जन धन ज़ीरो-बैलेंस खाते में रूपे कार्ड मिलता है और सक्रिय पात्र खातों को ज़रूरत पड़ने पर ₹10,000 तक की ओवरड्राफ़्ट सुविधा मिल सकती है।", tip: "खाते में समय-समय पर लेन-देन करते रहें।" },
            { title: "कम खर्च की बीमा योजनाएं (PMSBY/PMJJBY)", text: "बैंक खाते से सालाना सिर्फ़ ₹20 में ₹2 लाख का दुर्घटना बीमा (PMSBY) और ₹436 में ₹2 लाख का जीवन बीमा (PMJJBY) मिलता है।", tip: "बैंक या बैंक मित्र से फ़ॉर्म के बारे में पूछें।" },
            { title: "अटल पेंशन (APY) और सुकन्या समृद्धि", text: "अटल पेंशन योजना 60 साल की उम्र के बाद हर महीने पेंशन देती है। सुकन्या समृद्धि योजना बेटी की पढ़ाई और भविष्य के लिए बचत बनाती है।", tip: "छोटा मासिक योगदान बुढ़ापे का सहारा बनता है।" },
            { title: "किसान क्रेडिट कार्ड (KCC)", text: "किसान भाई-बहन खेती और फ़सल के लिए बहुत कम सरकारी ब्याज दर पर बैंक से किसान क्रेडिट कार्ड लोन ले सकते हैं।", tip: "साहूकार के महँगे कर्ज़ से बचें।" }
          ],
          quiz: [
            { q: "डीबीटी (DBT) से सरकारी सहायता कहाँ आती है?", options: ["सीधे आधार से जुड़े बैंक खाते में", "अजनबी एजेंट के पास", "डाक द्वारा नकद"], answer: 0, explain: "डीबीटी पूरा पैसा सीधे आपके बैंक खाते में भेजता है।" },
            { q: "बैंक खाते में आधार सीडिंग क्यों ज़रूरी है?", options: ["ताकि सरकारी सब्सिडी और पेंशन आसानी से मिले", "फ़ोन सजाने के लिए", "कोई वजह नहीं"], answer: 0, explain: "आधार सीडिंग से सरकारी लाभ सीधे खाते में पहुँचता है।" },
            { q: "किसानों को कम ब्याज पर फ़सल लोन दिलाने वाली बैंक योजना कौन-सी है?", options: ["किसान क्रेडिट कार्ड (KCC)", "नकली लॉटरी मैसेज", "स्क्रीन-शेयरिंग ऐप"], answer: 0, explain: "KCC से किसानों को सस्ते ब्याज पर खेती के लिए कर्ज़ मिलता है।" },
            { q: "PMSBY के तहत ₹2 लाख दुर्घटना बीमा का सालाना शुल्क कितना है?", options: ["साल का सिर्फ़ ₹20", "साल का ₹20,000", "महीने का ₹5,000"], answer: 0, explain: "सिर्फ़ ₹20 सालाना में ₹2 लाख का दुर्घटना सुरक्षा कवर मिलता है।" },
            { q: "अटल पेंशन योजना (APY) से क्या लाभ मिलता है?", options: ["60 साल की उम्र के बाद हर महीने पक्की पेंशन", "मुफ़्त फ़िल्म टिकट", "लॉटरी इनाम"], answer: 0, explain: "APY बुढ़ापे में हर महीने निश्चित पेंशन देती है।" }
          ]
        }
      }
    },
    {
      id: "interactive-quizzes",
      practiceType: "quiz_hub",
      content: {
        en: {
          title: "Interactive Quizzes",
          summary: "Test everything you learned about banks, money, savings, UPI, fraud safety, and schemes with 10+ audio questions.",
          practiceTitle: "Complete Banking & Money Quiz Hub (10 Questions)",
          practiceInstruction: "Test your banking and money knowledge across all 10 questions below. Listen anytime using the speaker icon!",
          steps: [
            { title: "Quizzes Are Optional", text: "You never have to take a quiz to finish a module. Learning at your own comfort comes first.", tip: "Finish a module for ✓, add quiz for ✓✓." },
            { title: "Listen to Every Question", text: "Tap the 🔊 icon next to any question to hear both the question and all answer choices aloud.", tip: "Great for practicing by ear." },
            { title: "Learn from Gentle Feedback", text: "If you pick a wrong option, Money Saathi explains why safely without penalty, so you can try again.", tip: "Making mistakes during practice keeps your real money safe." },
            { title: "Track Your Score & Double Ticks", text: "See your live score out of 10 in the Quiz Hub, and earn a double tick (✓✓) whenever you finish a module and its quiz.", tip: "Check the sidebar anytime to see your progress." }
          ],
          quiz: [
            { q: "Is attempting a quiz required to finish a module in Money Saathi?", options: ["No, attempting a quiz is optional", "Yes, mandatory before opening anything", "Only for English"], answer: 0, explain: "Quizzes are completely optional! Finishing a module gives ✓, and doing the quiz upgrades it to ✓✓." },
            { q: "What happens if someone asks for your ATM PIN on the phone?", options: ["Refuse and hang up immediately", "Share half the PIN", "Read your passbook"], answer: 0, explain: "Never share your PIN with anyone on phone calls." },
            { q: "Which Indian body issues currency notes and sets banking safety rules?", options: ["Reserve Bank of India (RBI)", "Local Bus Depot", "Private Shopkeeper"], answer: 0, explain: "The Reserve Bank of India (RBI) issues currency and regulates banks." },
            { q: "What does a single tick (✓) on a Money Saathi module mean?", options: ["Module finished, optional quiz not attempted yet", "Module deleted", "Error"], answer: 0, explain: "Single tick means module finished; double tick (✓✓) means module + quiz done." },
            { q: "Why should you check your bank SMS and passbook regularly?", options: ["To verify every rupee deposited, withdrawn, or received from schemes", "To drain phone battery", "It has no use"], answer: 0, explain: "Regularly checking passbook and SMS catches errors or fraud early." }
          ]
        },
        kn: {
          title: "ಸಂವಾದಾತ್ಮಕ ಕ್ವಿಜ್‌ಗಳು",
          summary: "ಬ್ಯಾಂಕ್, ಹಣ, ಉಳಿತಾಯ, ಯುಪಿಐ, ವಂಚನೆ ತಡೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ 10+ ಆಡಿಯೋ ಪ್ರಶ್ನೆಗಳೊಂದಿಗೆ ಅಭ್ಯಾಸ ಮಾಡಿ.",
          practiceTitle: "ಸಂಪೂರ್ಣ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಹಣದ ಕ್ವಿಜ್ (10 ಪ್ರಶ್ನೆಗಳು)",
          practiceInstruction: "ಕೆಳಗಿನ 10 ಪ್ರಶ್ನೆಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಬ್ಯಾಂಕಿಂಗ್ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ. ಕೇಳಲು 🔊 ಒತ್ತಿ!",
          steps: [
            { title: "ಕ್ವಿಜ್ ಐಚ್ಛಿಕವಾಗಿದೆ", text: "ಮಾಡ್ಯೂಲ್ ಮುಗಿಸಲು ಕ್ವಿಜ್ ಕಡ್ಡಾಯವಲ್ಲ. ನಿಮ್ಮ ಅನುಕೂಲಕ್ಕೆ ತಕ್ಕಂತೆ ಕಲಿಯುವುದು ಮುಖ್ಯ.", tip: "ಮಾಡ್ಯೂಲ್ ಮುಗಿಸಿದರೆ ✓, ಕ್ವಿಜ್ ಕೂಡ ಮಾಡಿದರೆ ✓✓." },
            { title: "ಪ್ರತಿ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ", text: "ಯಾವುದೇ ಪ್ರಶ್ನೆಯ ಪಕ್ಕದಲ್ಲಿರುವ 🔊 ಬಟನ್ ಒತ್ತಿ ಪ್ರಶ್ನೆ ಮತ್ತು ಉತ್ತರಗಳನ್ನು ಕೇಳಬಹುದು.", tip: "ಕೇಳಿ ಅಭ್ಯಾಸ ಮಾಡಲು ತುಂಬಾ ಸಹಾಯಕ." },
            { title: "ತಪ್ಪುಗಳಿಂದ ಕಲಿಯಿರಿ", text: "ತಪ್ಪು ಉತ್ತರ ಆಯ್ಕೆಮಾಡಿದರೆ ತಕ್ಷಣ ಸರಿಯಾದ ವಿವರಣೆ ಸಿಗುತ್ತದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಬಹುದು.", tip: "ಅಭ್ಯಾಸದಲ್ಲಿ ತಪ್ಪಾದರೂ ನಿಜವಾದ ಹಣ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ." },
            { title: "ಅಂಕಗಳು ಮತ್ತು ಎರಡು ಟಿಕ್ (✓✓)", text: "ಕ್ವಿಜ್ ಹಬ್‌ನಲ್ಲಿ 10 ಕ್ಕೆ ನಿಮ್ಮ ಅಂಕಗಳನ್ನು ನೋಡಿ, ಮತ್ತು ಮಾಡ್ಯೂಲ್ ಹಾಗೂ ಕ್ವಿಜ್ ಪೂರ್ಣಗೊಳಿಸಿ ✓✓ ಪಡೆಯಿರಿ.", tip: "ಸೈಡ್‌ಬಾರ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಗತಿ ನೋಡಿ." }
          ],
          quiz: [
            { q: "ಮನಿ ಸಾಥಿಯಲ್ಲಿ ಮಾಡ್ಯೂಲ್ ಮುಗಿಸಲು ಕ್ವಿಜ್ ಕಡ್ಡಾಯವೇ?", options: ["ಇಲ್ಲ, ಕ್ವಿಜ್ ಐಚ್ಛಿಕವಾಗಿದೆ", "ಹೌದು, ಕಡ್ಡಾಯ", "ಇಂಗ್ಲಿಷ್‌ಗೆ ಮಾತ್ರ"], answer: 0, explain: "ಕ್ವಿಜ್ ಐಚ್ಛಿಕ! ಮಾಡ್ಯೂಲ್ ಮುಗಿಸಿದರೆ ✓ ಮತ್ತು ಕ್ವಿಜ್ ಮಾಡಿದರೆ ✓✓ ಬರುತ್ತದೆ." },
            { q: "ಫೋನ್‌ನಲ್ಲಿ ಯಾರಾದರೂ ನಿಮ್ಮ ಎಟಿಎಂ ಪಿನ್ ಕೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?", options: ["ನಿರಾಕರಿಸಿ ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಬೇಕು", "ಅರ್ಧ ಪಿನ್ ಹೇಳಬೇಕು", "ಪಾಸ್‌ಬುಕ್ ಓದಬೇಕು"], answer: 0, explain: "ಯಾವುದೇ ಕಾರಣಕ್ಕೂ ಫೋನ್‌ನಲ್ಲಿ ಪಿನ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ." },
            { q: "ಭಾರತದಲ್ಲಿ ನೋಟುಗಳನ್ನು ಮುದ್ರಿಸುವ ಮತ್ತು ಬ್ಯಾಂಕ್ ನಿಯಮಗಳನ್ನು ರೂಪಿಸುವ ಸಂಸ್ಥೆ ಯಾವುದು?", options: ["ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕ್ (RBI)", "ಬಸ್ ನಿಲ್ದಾಣ", "ಕಿರಾಣಿ ಅಂಗಡಿ"], answer: 0, explain: "RBI ನೋಟುಗಳನ್ನು ಹೊರಡಿಸುತ್ತದೆ ಮತ್ತು ಬ್ಯಾಂಕ್‌ಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ." },
            { q: "ಮನಿ ಸಾಥಿಯಲ್ಲಿ ಒಂದು ಟಿಕ್ (✓) ಏನನ್ನು ಸೂಚಿಸುತ್ತದೆ?", options: ["ಮಾಡ್ಯೂಲ್ ಮುಗಿದಿದೆ, ಕ್ವಿಜ್ ಇನ್ನೂ ಮಾಡಿಲ್ಲ", "ಮಾಡ್ಯೂಲ್ ಅಳಿಸಲಾಗಿದೆ", "ದೋಷವಿದೆ"], answer: 0, explain: "ಒಂದು ಟಿಕ್ ಎಂದರೆ ಮಾಡ್ಯೂಲ್ ಮುಗಿದಿದೆ; ಎರಡು ಟಿಕ್ (✓✓) ಎಂದರೆ ಕ್ವಿಜ್ ಕೂಡ ಮುಗಿದಿದೆ." },
            { q: "ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಎಸ್‌ಎಂಎಸ್ ಅನ್ನು ನಿಯಮಿತವಾಗಿ ಏಕೆ ಪರಿಶೀಲಿಸಬೇಕು?", options: ["ಜಮಾ, ಖರ್ಚು ಮತ್ತು ಸರ್ಕಾರಿ ಹಣ ಸರಿಯಾಗಿ ಬಂದಿದೆಯೇ ಎಂದು ತಿಳಿಯಲು", "ಬ್ಯಾಟರಿ ಖಾಲಿ ಮಾಡಲು", "ಯಾವುದೇ ಉಪಯೋಗವಿಲ್ಲ"], answer: 0, explain: "ನಿಯಮಿತ ಪರಿಶೀಲನೆಯಿಂದ ತಪ್ಪು ಅಥವಾ ವಂಚನೆಯನ್ನು ಬೇಗ ಪತ್ತೆಹಚ್ಚಬಹುದು." }
          ]
        },
        hi: {
          title: "इंटरैक्टिव क्विज़",
          summary: "बैंक, पैसा, बचत, यूपीआई, धोखाधड़ी से बचाव और योजनाओं से जुड़े 10+ ऑडियो सवालों के साथ पूरा अभ्यास करें।",
          practiceTitle: "संपूर्ण बैंकिंग और धन क्विज़ केंद्र (10 सवाल)",
          practiceInstruction: "नीचे दिए 10 सवालों से अपनी बैंकिंग जानकारी जाँचें। सुनने के लिए 🔊 आइकन दबाएं!",
          steps: [
            { title: "क्विज़ पूरी तरह वैकल्पिक है", text: "मॉड्यूल पूरा करने के लिए क्विज़ करना ज़रूरी नहीं है। अपनी सुविधा से सीखना सबसे ज़रूरी है।", tip: "मॉड्यूल पूरा करने पर ✓ और क्विज़ जोड़ने पर ✓✓ मिलता है।" },
            { title: "हर सवाल सुनें", text: "किसी भी सवाल के पास बने 🔊 बटन को दबाकर सवाल और सभी विकल्प बोलकर सुनें।", tip: "सुनकर अभ्यास करने में बहुत मददगार।" },
            { title: "सही कारण समझें", text: "अगर गलत विकल्प चुन लें तो भी कोई नुकसान नहीं—मनी साथी प्यार से सही बात समझाता है।", tip: "अभ्यास में सीखने से असली पैसा सुरक्षित रहता है।" },
            { title: "स्कोर और डबल टिक (✓✓)", text: "क्विज़ हब में 10 में से अपना स्कोर देखें और मॉड्यूल व क्विज़ पूरा करके डबल टिक (✓✓) पाएं।", tip: "साइडबार में कभी भी अपनी प्रगति देखें।" }
          ],
          quiz: [
            { q: "क्या मनी साथी में मॉड्यूल पूरा करने के लिए क्विज़ देना ज़रूरी है?", options: ["नहीं, क्विज़ वैकल्पिक है", "हाँ, बहुत ज़रूरी है", "सिर्फ़ अंग्रेज़ी में"], answer: 0, explain: "क्विज़ वैकल्पिक है। मॉड्यूल पूरा करने पर ✓ और क्विज़ करने पर ✓✓ मिलता है।" },
            { q: "अगर कोई फ़ोन पर एटीएम पिन माँगे तो क्या करें?", options: ["मना करें और तुरंत फ़ोन काट दें", "आधा पिन बता दें", "पासबुक पढ़कर सुनाएं"], answer: 0, explain: "फ़ोन पर कभी किसी को पिन न बताएं।" },
            { q: "भारत में रुपये के नोट कौन जारी करता है और बैंकों के नियम बनाता है?", options: ["भारतीय रिज़र्व बैंक (RBI)", "स्थानीय बस अड्डा", "निजी दुकानदार"], answer: 0, explain: "RBI देश में मुद्रा जारी करता है और बैंकों की निगरानी करता है।" },
            { q: "मनी साथी में सिंगल टिक (✓) का क्या मतलब है?", options: ["मॉड्यूल पूरा हुआ है, वैकल्पिक क्विज़ अभी बाकी है", "मॉड्यूल हट गया है", "कोई गड़बड़ी है"], answer: 0, explain: "सिंगल टिक मतलब मॉड्यूल पूरा, डबल टिक (✓✓) मतलब मॉड्यूल + क्विज़ पूरा।" },
            { q: "पासबुक और बैंक एसएमएस की नियमित जाँच क्यों करनी चाहिए?", options: ["जमा, खर्च और सरकारी लाभ का सही हिसाब जानने के लिए", "बैटरी खत्म करने के लिए", "कोई फ़ायदा नहीं"], answer: 0, explain: "नियमित जाँच से किसी भी गड़बड़ी या ठगी का तुरंत पता चल जाता है।" }
          ]
        }
      }
    }
  ];

  const PRACTICE_COPY = {
    en: {
      monthlySave: "Save every month",
      monthsCount: "Number of months",
      totalSaved: "Your Total Savings",
      interestEarned: "Extra Bank Interest (approx. 4%)",
      finalAmount: "Total in Your Account",
      hearResult: "Hear Result",
      resultSpeech: "If you save {m} rupees every month for {n} months, you save {s} rupees and earn about {i} rupees interest, making {t} rupees total.",
      atmWelcome: "Welcome to Practice ATM",
      atmPromptInsert: "Step 1: Tap 'Insert Demo Debit Card' to start safely.",
      atmInsertBtn: "Insert Demo Debit Card",
      atmChooseAction: "Card Read! Choose what you want to do:",
      atmWithdraw500: "Withdraw ₹500",
      atmCheckBal: "Check Balance",
      atmCancel: "Cancel & Take Card",
      atmEnterPin: "Enter Demo PIN (1234) using keypad:",
      atmPinClear: "Clear",
      atmPinOk: "OK",
      atmWrongPin: "Wrong PIN! For practice, enter 1234.",
      atmSuccessWithdraw: "Success! Collect ₹500 cash and take back your Debit Card. Remaining Demo Balance: ₹2,000.",
      atmSuccessBal: "Your Demo Account Balance is ₹2,500. Remember to take back your Debit Card!",
      atmDoneBtn: "Take Card & Finish",
      upiShopName: "Ramesh Kirana Store",
      upiId: "ramesh.store@upi • Verified Merchant",
      upiAmountPlaceholder: "Enter ₹ amount (e.g. 120)",
      upiPayBtn: "Pay with PIN (Demo)",
      upiReceiveTrapBtn: "Test: Someone asks PIN to send you ₹500",
      upiPaidMsg: "Paid ₹{amt} safely to Ramesh Kirana Store! You checked the shop name first and used your PIN only to send money.",
      upiInvalidAmt: "Please enter a valid rupee amount first.",
      upiTrapMsg: "WARNING! Never enter your PIN to RECEIVE money. Entering a PIN always takes money OUT of your account.",
      dbtItems: [
        "I have an active personal bank account",
        "My Aadhaar card is linked (seeded) to my bank account",
        "My mobile number is linked to receive bank SMS",
        "I check or update my passbook regularly"
      ],
      dbtStatus: "Readiness: {count} of 4 checks ready.",
      scamCases: [
        { text: "1. Caller says: 'I am from the bank. Share your 6-digit OTP or your account will be blocked.'", isScam: true, explain: "SCAM! Real banks never ask for OTP on phone calls." },
        { text: "2. You visit the bank branch counter in person with your Aadhaar and passbook to update KYC.", isScam: false, explain: "SAFE! Visiting the official bank branch in person is the safest way." },
        { text: "3. SMS says: 'You won ₹50,000 lottery! Click this link and enter your UPI PIN to receive it.'", isScam: true, explain: "SCAM! Fake lottery messages steal money if you click links or enter PIN." }
      ],
      safeBtn: "Safe",
      scamBtn: "Scam",
      phrases: [
        { text: "Please update my bank passbook.", note: "At bank counter" },
        { text: "I want to deposit cash into my account.", note: "At deposit desk" },
        { text: "Please link my Aadhaar for DBT benefits.", note: "For government schemes" },
        { text: "I want to block my lost ATM card.", note: "Urgent safety" }
      ],
      hubQuestions: [
        { q: "Which of these should you NEVER share with anyone?", options: ["Your OTP and ATM PIN", "Your bank's branch address", "Your first name"], answer: 0, explain: "OTP and PIN are secret locks for your money." },
        { q: "To receive ₹1,000 via UPI, what should you do?", options: ["Wait for it — do NOT enter your PIN", "Enter your UPI PIN quickly", "Share your card photo"], answer: 0, explain: "You never enter a PIN to receive money." },
        { q: "Where do government DBT subsidies go?", options: ["Directly into your Aadhaar-linked bank account", "To a stranger's phone", "Nowhere"], answer: 0, explain: "DBT transfers benefits straight into your bank account." },
        { q: "Where can you exchange torn or dirty Indian currency notes for free?", options: ["At any bank branch under RBI rules", "Only by paying a 50% fee to agents", "Nowhere"], answer: 0, explain: "Banks exchange soiled or torn currency notes free of charge." },
        { q: "Why is adding a Nominee to your bank account important?", options: ["It ensures your family can safely receive your money in an emergency", "It increases ATM charges", "It hides your passbook"], answer: 0, explain: "A nominee protects your family's access to your savings." },
        { q: "What does 'Credited (Cr)' in a bank SMS mean?", options: ["Money has been added to your account", "Money was deducted", "Your card expired"], answer: 0, explain: "'Credited' means money came into your bank account." },
        { q: "Which deposit lets you save a fixed amount every month and earn higher interest?", options: ["Recurring Deposit (RD)", "ATM Slip", "Blank Cheque"], answer: 0, explain: "Recurring Deposits help build monthly savings with better interest." },
        { q: "What is the national helpline number to report banking or cyber fraud immediately?", options: ["1930", "1111", "8888"], answer: 0, explain: "Call 1930 right away if you face digital or banking fraud." },
        { q: "Which card gives farmers low-interest crop loans from banks?", options: ["Kisan Credit Card (KCC)", "Gift Voucher", "Bus Pass"], answer: 0, explain: "Kisan Credit Card helps farmers borrow for crops at low interest." },
        { q: "What should you do if a caller tells you to install a screen-sharing app for KYC?", options: ["Hang up — it is a scam to steal your PIN and money", "Install it quickly", "Read out your CVV"], answer: 0, explain: "Banks never ask customers to install screen-sharing apps." }
      ]
    },
    kn: {
      monthlySave: "ಪ್ರತಿ ತಿಂಗಳ ಉಳಿತಾಯ",
      monthsCount: "ತಿಂಗಳುಗಳ ಸಂಖ್ಯೆ",
      totalSaved: "ನೀವು ಉಳಿಸಿದ ಒಟ್ಟು ಹಣ",
      interestEarned: "ಬ್ಯಾಂಕ್ ಬಡ್ಡಿ (ಸುಮಾರು 4%)",
      finalAmount: "ಖಾತೆಯಲ್ಲಿರುವ ಒಟ್ಟು ಹಣ",
      hearResult: "ಫಲಿತಾಂಶ ಕೇಳಿ",
      resultSpeech: "ನೀವು {n} ತಿಂಗಳು ಪ್ರತಿ ತಿಂಗಳು {m} ರೂಪಾಯಿ ಉಳಿಸಿದರೆ, ಒಟ್ಟು {s} ರೂಪಾಯಿ ಮತ್ತು {i} ರೂಪಾಯಿ ಬಡ್ಡಿ ಸೇರಿ {t} ರೂಪಾಯಿ ಆಗುತ್ತದೆ.",
      atmWelcome: "ಪ್ರಾಯೋಗಿಕ ಎಟಿಎಂಗೆ ಸ್ವಾಗತ",
      atmPromptInsert: "ಹಂತ 1: ಪ್ರಾರಂಭಿಸಲು 'ಡೆಮೊ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಹಾಕಿ' ಬಟನ್ ಒತ್ತಿ.",
      atmInsertBtn: "ಡೆಮೊ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಹಾಕಿ",
      atmChooseAction: "ಕಾರ್ಡ್ ಓದಲಾಗಿದೆ! ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
      atmWithdraw500: "₹500 ಹಣ ತೆಗೆಯಿರಿ",
      atmCheckBal: "ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ",
      atmCancel: "ರದ್ದು ಮಾಡಿ & ಕಾರ್ಡ್ ತೆಗೆಯಿರಿ",
      atmEnterPin: "ಕೀಪ್ಯಾಡ್ ಬಳಸಿ ಡೆಮೊ ಪಿನ್ (1234) ನಮೂದಿಸಿ:",
      atmPinClear: "ಅಳಿಸಿ",
      atmPinOk: "ಸರಿ",
      atmWrongPin: "ತಪ್ಪು ಪಿನ್! ಅಭ್ಯಾಸಕ್ಕಾಗಿ 1234 ಒತ್ತಿ.",
      atmSuccessWithdraw: "ಯಶಸ್ವಿ! ₹500 ನಗದು ಮತ್ತು ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ತೆಗೆದುಕೊಳ್ಳಿ. ಉಳಿದ ಬ್ಯಾಲೆನ್ಸ್: ₹2,000.",
      atmSuccessBal: "ನಿಮ್ಮ ಡೆಮೊ ಖಾತೆಯ ಬ್ಯಾಲೆನ್ಸ್ ₹2,500. ಕಾರ್ಡ್ ಮರೆಯದೆ ತೆಗೆದುಕೊಳ್ಳಿ!",
      atmDoneBtn: "ಕಾರ್ಡ್ ತೆಗೆದು ಮುಗಿಸಿ",
      upiShopName: "ರಮೇಶ್ ಕಿರಾಣಿ ಅಂಗಡಿ",
      upiId: "ramesh.store@upi • ದೃಢೀಕೃತ ವ್ಯಾಪಾರಿ",
      upiAmountPlaceholder: "ರೂಪಾಯಿ ನಮೂದಿಸಿ (ಉದಾ: 120)",
      upiPayBtn: "ಪಿನ್ ಹಾಕಿ ಪಾವತಿಸಿ (ಡೆಮೊ)",
      upiReceiveTrapBtn: "ಪರೀಕ್ಷೆ: ₹500 ಪಡೆಯಲು ಯಾರೋ ಪಿನ್ ಕೇಳುತ್ತಿದ್ದಾರೆ",
      upiPaidMsg: "ರಮೇಶ್ ಕಿರಾಣಿ ಅಂಗಡಿಗೆ ₹{amt} ಸುರಕ್ಷಿತವಾಗಿ ಪಾವತಿಸಲಾಗಿದೆ! ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ ಪಿನ್ ಬಳಸಿದ್ದೀರಿ.",
      upiInvalidAmt: "ದಯವಿಟ್ಟು ಮೊದಲು ಸರಿಯಾದ ರೂಪಾಯಿ ಮೊತ್ತ ನಮೂದಿಸಿ.",
      upiTrapMsg: "ಎಚ್ಚರಿಕೆ! ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಯುಪಿಐ ಪಿನ್ ಹಾಕಬೇಡಿ. ಪಿನ್ ಹಾಕಿದರೆ ಹಣ ಖಾತೆಯಿಂದ ಕಡಿತವಾಗುತ್ತದೆ.",
      dbtItems: [
        "ನನ್ನ ಹೆಸರಿನಲ್ಲಿ ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆ ಇದೆ",
        "ನನ್ನ ಆಧಾರ್ ಸಂಖ್ಯೆ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಲಿಂಕ್ ಆಗಿದೆ",
        "ಎಸ್‌ಎಂಎಸ್ ಬರಲು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಜೋಡಣೆಯಾಗಿದೆ",
        "ನಾನು ನಿಯಮಿತವಾಗಿ ಪಾಸ್‌ಬುಕ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿಸುತ್ತೇನೆ"
      ],
      dbtStatus: "ಸಿದ್ಧತೆ: 4 ರಲ್ಲಿ {count} ಪೂರ್ಣಗೊಂಡಿದೆ.",
      scamCases: [
        { text: "1. ಕರೆ ಮಾಡಿ: 'ನಾನು ಬ್ಯಾಂಕ್‌ನಿಂದ ಮಾತಾಡುತ್ತಿದ್ದೇನೆ. ನಿಮ್ಮ 6-ಅಂಕಿಯ ಓಟಿಪಿ ಹೇಳಿ, ಇಲ್ಲದಿದ್ದರೆ ಖಾತೆ ಬಂದ್ ಆಗುತ್ತದೆ.'", isScam: true, explain: "ವಂಚನೆ! ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು ಫೋನ್‌ನಲ್ಲಿ ಓಟಿಪಿ ಕೇಳುವುದಿಲ್ಲ." },
        { text: "2. ಕೆವೈಸಿ ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ನೀವು ಆಧಾರ್ ಮತ್ತು ಪಾಸ್‌ಬುಕ್ ತೆಗೆದುಕೊಂಡು ಸ್ವತಃ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಹೋಗುತ್ತೀರಿ.", isScam: false, explain: "ಸುರಕ್ಷಿತ! ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ನೇರವಾಗಿ ಹೋಗುವುದು ಸುರಕ್ಷಿತ ವಿಧಾನ." },
        { text: "3. ಎಸ್‌ಎಂಎಸ್: 'ನಿಮಗೆ ₹50,000 ಲಾಟರಿ ಬಂದಿದೆ! ಹಣ ಪಡೆಯಲು ಲಿಂಕ್ ಒತ್ತಿ ಪಿನ್ ಹಾಕಿ.'", isScam: true, explain: "ವಂಚನೆ! ನಕಲಿ ಲಾಟರಿ ಸಂದೇಶಗಳು ಹಣ ಕದಿಯಲು ಬರುತ್ತವೆ." }
      ],
      safeBtn: "ಸುರಕ್ಷಿತ",
      scamBtn: "ವಂಚನೆ",
      phrases: [
        { text: "ದಯವಿಟ್ಟು ನನ್ನ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ.", note: "ಬ್ಯಾಂಕ್ ಕೌಂಟರ್‌ನಲ್ಲಿ" },
        { text: "ನನ್ನ ಖಾತೆಗೆ ನಗದು ಹಣ ಜಮಾ ಮಾಡಬೇಕು.", note: "ಜಮಾ ವಿಭಾಗದಲ್ಲಿ" },
        { text: "ಸರ್ಕಾರಿ ಯೋಜನೆ ಹಣ ಬರಲು ಆಧಾರ್ ಲಿಂಕ್ ಮಾಡಿ.", note: "ಡಿಬಿಟಿ ಸೌಲಭ್ಯಕ್ಕೆ" },
        { text: "ಕಳೆದುಹೋದ ನನ್ನ ಎಟಿಎಂ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಮಾಡಿ.", note: "ತುರ್ತು ಸುರಕ್ಷತೆ" }
      ],
      hubQuestions: [
        { q: "ಇವುಗಳಲ್ಲಿ ಯಾವುದನ್ನು ಯಾರಿಗೂ ಹೇಳಬಾರದು?", options: ["ನಿಮ್ಮ ಓಟಿಪಿ ಮತ್ತು ಎಟಿಎಂ ಪಿನ್", "ಬ್ಯಾಂಕ್ ಶಾಖೆಯ ವಿಳಾಸ", "ನಿಮ್ಮ ಹೆಸರು"], answer: 0, explain: "ಓಟಿಪಿ ಮತ್ತು ಪಿನ್ ನಿಮ್ಮ ಹಣದ ರಹಸ್ಯ ಬೀಗದ ಕೈಗಳು." },
        { q: "ಯುಪಿಐ ಮೂಲಕ ₹1,000 ಪಡೆಯಲು ಏನು ಮಾಡಬೇಕು?", options: ["ಪಿನ್ ಹಾಕಬಾರದು, ಹಣ ಬರುವವರೆಗೆ ಕಾಯಿರಿ", "ತಕ್ಷಣ ಯುಪಿಐ ಪಿನ್ ಹಾಕಿ", "ಕಾರ್ಡ್ ಫೋಟೋ ಕಳುಹಿಸಿ"], answer: 0, explain: "ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಹಾಕಬಾರದು." },
        { q: "ಸರ್ಕಾರಿ ಡಿಬಿಟಿ ಸಹಾಯಧನ ಎಲ್ಲಿಗೆ ಬರುತ್ತದೆ?", options: ["ನೇರವಾಗಿ ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ", "ಅಪರಿಚಿತರ ಫೋನ್‌ಗೆ", "ಎಲ್ಲಿಗೂ ಬರುವುದಿಲ್ಲ"], answer: 0, explain: "ಡಿಬಿಟಿ ಹಣವು ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಬರುತ್ತದೆ." },
        { q: "ಹರಿದ ಅಥವಾ ಹಳೆಯ ನೋಟುಗಳನ್ನು ಉಚಿತವಾಗಿ ಎಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು?", options: ["ಆರ್‌ಬಿಐ ನಿಯಮದಂತೆ ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ", "ಏಜೆಂಟರಿಗೆ ಶೇ.50 ಕಮಿಷನ್ ಕೊಟ್ಟು", "ಎಲ್ಲಿಯೂ ಇಲ್ಲ"], answer: 0, explain: "ಬ್ಯಾಂಕ್ ಶಾಖೆಗಳಲ್ಲಿ ಹರಿದ ನೋಟುಗಳನ್ನು ಉಚಿತವಾಗಿ ಬದಲಾಯಿಸಲಾಗುತ್ತದೆ." },
        { q: "ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನಾಮಿನಿ (Nominee) ಸೇರಿಸುವುದರ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", options: ["ತುರ್ತು ಸಮಯದಲ್ಲಿ ಕುಟುಂಬದವರಿಗೆ ಹಣ ಸುರಕ್ಷಿತವಾಗಿ ಸಿಗಲು", "ಎಟಿಎಂ ಶುಲ್ಕ ಹೆಚ್ಚಿಸಲು", "ಪಾಸ್‌ಬುಕ್ ಮುಚ್ಚಿಡಲು"], answer: 0, explain: "ನಾಮಿನಿ ಕುಟುಂಬದವರಿಗೆ ನಿಮ್ಮ ಹಣವನ್ನು ಸುಲಭವಾಗಿ ಪಡೆಯಲು ನೆರವಾಗುತ್ತದೆ." },
        { q: "ಬ್ಯಾಂಕ್ ಎಸ್‌ಎಂಎಸ್‌ನಲ್ಲಿ 'Credited (Cr)' ಎಂದರೆ ಏನು?", options: ["ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಜಮಾ ಆಗಿದೆ", "ಹಣ ಕಡಿತವಾಗಿದೆ", "ಕಾರ್ಡ್ ಅವಧಿ ಮುಗಿದಿದೆ"], answer: 0, explain: "'Credited' ಎಂದರೆ ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಬಂದಿದೆ ಎಂದು ಅರ್ಥ." },
        { q: "ಪ್ರತಿ ತಿಂಗಳು ನಿಗದಿತ ಹಣ ಉಳಿಸಿ ಹೆಚ್ಚು ಬಡ್ಡಿ ಪಡೆಯುವ ಯೋಜನೆ ಯಾವುದು?", options: ["ರೆಕರಿಂಗ್ ಡೆಪಾಸಿಟ್ (RD)", "ಎಟಿಎಂ ರಶೀದಿ", "ಖಾಲಿ ಚೆಕ್"], answer: 0, explain: "ಆರ್‌ಡಿ ಮೂಲಕ ಪ್ರತಿ ತಿಂಗಳು ನಿಯಮಿತವಾಗಿ ಉಳಿತಾಯ ಮಾಡಬಹುದು." },
        { q: "ಬ್ಯಾಂಕ್ ಅಥವಾ ಸೈಬರ್ ವಂಚನೆ ನಡೆದರೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಬೇಕಾದ ಸಹಾಯವಾಣಿ ಯಾವುದು?", options: ["1930", "1111", "8888"], answer: 0, explain: "ಡಿಜಿಟಲ್ ವಂಚನೆಗೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ." },
        { q: "ರೈತರಿಗೆ ಬ್ಯಾಂಕ್‌ನಿಂದ ಕಡಿಮೆ ಬಡ್ಡಿ ದರದಲ್ಲಿ ಬೆಳೆ ಸಾಲ ನೀಡುವ ಕಾರ್ಡ್ ಯಾವುದು?", options: ["ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)", "ಗಿಫ್ಟ್ ವೋಚರ್", "ಬಸ್ ಪಾಸ್"], answer: 0, explain: "ಕೆಸಿಸಿ ರೈತರಿಗೆ ಕಡಿಮೆ ಬಡ್ಡಿಯಲ್ಲಿ ಕೃಷಿ ಸಾಲ ಒದಗಿಸುತ್ತದೆ." },
        { q: "ಕೆವೈಸಿಗಾಗಿ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಿ ಎಂದು ಕರೆ ಬಂದರೆ ಏನು ಮಾಡಬೇಕು?", options: ["ಕರೆ ಕಟ್ ಮಾಡಿ — ಅದು ಹಣ ಕದಿಯುವ ವಂಚನೆ", "ಬೇಗ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ", "ಸಿವಿವಿ ಹೇಳಿ"], answer: 0, explain: "ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಲು ಹೇಳುವುದಿಲ್ಲ." }
      ]
    },
    hi: {
      monthlySave: "हर महीने की बचत",
      monthsCount: "महीनों की संख्या",
      totalSaved: "आपकी कुल बचत",
      interestEarned: "बैंक ब्याज (लगभग 4%)",
      finalAmount: "खाते में कुल राशि",
      hearResult: "परिणाम सुनें",
      resultSpeech: "अगर आप {n} महीने तक हर महीने {m} रुपये बचाते हैं, तो आपकी बचत {s} रुपये और लगभग {i} रुपये ब्याज मिलाकर कुल {t} रुपये हो जाएंगे।",
      atmWelcome: "अभ्यास एटीएम में स्वागत है",
      atmPromptInsert: "कदम 1: शुरू करने के लिए 'डेमो डेबिट कार्ड डालें' दबाएं।",
      atmInsertBtn: "डेमो डेबिट कार्ड डालें",
      atmChooseAction: "कार्ड पढ़ा गया! आप क्या करना चाहते हैं:",
      atmWithdraw500: "₹500 निकालें",
      atmCheckBal: "बैलेंस जाँचें",
      atmCancel: "रद्द करें और कार्ड लें",
      atmEnterPin: "कीपैड से डेमो पिन (1234) दबाएं:",
      atmPinClear: "मिटाएं",
      atmPinOk: "ठीक है",
      atmWrongPin: "गलत पिन! अभ्यास के लिए 1234 दबाएं।",
      atmSuccessWithdraw: "सफल! ₹500 नकद और अपना डेबिट कार्ड वापस लें। बचा हुआ डेमो बैलेंस: ₹2,000।",
      atmSuccessBal: "आपका डेमो बैलेंस ₹2,500 है। अपना डेबिट कार्ड वापस लेना न भूलें!",
      atmDoneBtn: "कार्ड लें और समाप्त करें",
      upiShopName: "रमेश किराना स्टोर",
      upiId: "ramesh.store@upi • सत्यापित दुकानदार",
      upiAmountPlaceholder: "रकम डालें (जैसे 120)",
      upiPayBtn: "पिन से भुगतान करें (डेमो)",
      upiReceiveTrapBtn: "जाँचें: ₹500 पाने के लिए कोई पिन माँग रहा है",
      upiPaidMsg: "रमेश किराना स्टोर को ₹{amt} सुरक्षित भुगतान हुआ! आपने नाम जाँचा और सिर्फ़ पैसे भेजने के लिए पिन डाला।",
      upiInvalidAmt: "कृपया पहले सही रकम दर्ज करें।",
      upiTrapMsg: "सावधान! पैसे प्राप्त करने के लिए कभी पिन न डालें। पिन डालने से हमेशा खाते से पैसे कटते हैं।",
      dbtItems: [
        "मेरा खुद का चालू बैंक खाता है",
        "मेरा आधार कार्ड बैंक खाते से लिंक है",
        "एसएमएस पाने के लिए मोबाइल नंबर लिंक है",
        "मैं समय-समय पर पासबुक अपडेट करवाता हूँ"
      ],
      dbtStatus: "तैयारी: 4 में से {count} बातें तैयार हैं।",
      scamCases: [
        { text: "1. कॉल आता है: 'मैं बैंक से बोल रहा हूँ। 6-अंकों का ओटीपी बताएं वरना खाता बंद हो जाएगा।'", isScam: true, explain: "धोखा! असली बैंक कभी फ़ोन पर ओटीपी नहीं माँगता।" },
        { text: "2. आप खुद आधार और पासबुक लेकर बैंक शाखा में केवाईसी कराने जाते हैं।", isScam: false, explain: "सुरक्षित! बैंक शाखा में खुद जाना सबसे सुरक्षित तरीका है।" },
        { text: "3. मैसेज आता है: 'आप ₹50,000 लॉटरी जीते हैं! लिंक दबाएं और यूपीआई पिन डालें।'", isScam: true, explain: "धोखा! ऐसे नकली लॉटरी लिंक पैसे चुराने के लिए होते हैं।" }
      ],
      safeBtn: "सुरक्षित",
      scamBtn: "धोखा",
      phrases: [
        { text: "कृपया मेरी बैंक पासबुक अपडेट कर दीजिए।", note: "बैंक काउंटर पर" },
        { text: "मुझे अपने खाते में नकद जमा करना है।", note: "जमा खिड़की पर" },
        { text: "सरकारी लाभ के लिए मेरा आधार खाते से जोड़ दें।", note: "डीबीटी योजना के लिए" },
        { text: "मेरा खोया हुआ एटीएम कार्ड तुरंत बंद कर दें।", note: "आपातकालीन सुरक्षा" }
      ],
      hubQuestions: [
        { q: "इनमें से कौन-सी जानकारी किसी को भी नहीं बतानी चाहिए?", options: ["आपका ओटीपी और एटीएम पिन", "बैंक शाखा का पता", "आपका नाम"], answer: 0, explain: "ओटीपी और पिन आपके पैसे की गुप्त चाबी हैं।" },
        { q: "यूपीआई से ₹1,000 प्राप्त करने के लिए क्या करना चाहिए?", options: ["पिन न डालें, बस पैसे आने का इंतज़ार करें", "जल्दी से यूपीआई पिन डालें", "कार्ड की फ़ोटो भेजें"], answer: 0, explain: "पैसे प्राप्त करने के लिए कभी पिन नहीं डालते।" },
        { q: "सरकारी डीबीटी मदद का पैसा कहाँ जाता है?", options: ["सीधे आधार से जुड़े बैंक खाते में", "किसी अजनबी के फ़ोन में", "कहीं नहीं"], answer: 0, explain: "डीबीटी सीधा आपके बैंक खाते में पैसा भेजता है।" },
        { q: "कटे-फटे या गंदे नोट बिना किसी शुल्क के कहाँ बदले जा सकते हैं?", options: ["RBI नियम के तहत किसी भी बैंक शाखा में", "एजेंट को आधा पैसा देकर", "कहीं नहीं"], answer: 0, explain: "बैंक बिना फ़ीस के कटे-फटे और पुराने नोट बदलते हैं।" },
        { q: "बैंक खाते में नॉमिनी (Nominee) जोड़ना क्यों ज़रूरी है?", options: ["मुसीबत में परिवार को आपका पैसा सुरक्षित मिल सके", "एटीएम फ़ीस बढ़ाने के लिए", "पासबुक छिपाने के लिए"], answer: 0, explain: "नॉमिनी से परिवार को आपके पैसे का अधिकार आसानी से मिलता है।" },
        { q: "बैंक एसएमएस में 'Credited (Cr)' का क्या अर्थ है?", options: ["आपके खाते में पैसे जमा हुए हैं", "पैसे कट गए हैं", "कार्ड बंद हो गया"], answer: 0, explain: "'Credited' का मतलब है खाते में पैसा आया है।" },
        { q: "हर महीने एक तय रकम बचाकर ज़्यादा ब्याज पाने की योजना कौन-सी है?", options: ["रेकरिंग डिपॉज़िट (RD)", "एटीएम पर्ची", "खाली चेक"], answer: 0, explain: "RD में हर महीने नियमित बचत पर अच्छा ब्याज मिलता है।" },
        { q: "बैंक या ऑनलाइन धोखाधड़ी होने पर तुरंत किस नंबर पर कॉल करें?", options: ["1930", "1111", "8888"], answer: 0, explain: "धोखाधड़ी की शिकायत तुरंत 1930 हेल्पलाइन पर करें।" },
        { q: "किसानों को कम ब्याज पर खेती का लोन दिलाने वाला कार्ड कौन-सा है?", options: ["किसान क्रेडिट कार्ड (KCC)", "गिफ़्ट कूपन", "बस पास"], answer: 0, explain: "KCC से किसानों को सस्ते ब्याज पर फ़सल लोन मिलता है।" },
        { q: "कोई केवाईसी के लिए स्क्रीन-शेयरिंग ऐप डाउनलोड करने को कहे तो क्या करें?", options: ["फ़ोन काट दें — यह पिन चुराने की ठगी है", "जल्दी ऐप डाल लें", "अपना सीवीवी बता दें"], answer: 0, explain: "बैंक कभी भी स्क्रीन-शेयरिंग ऐप इंस्टॉल करने को नहीं कहते।" }
      ]
    }
  };

  // Application State
  const state = {
    lang: "en",
    mode: "visual", // "visual" | "audio"
    theme: "light", // "light" | "dark"
    userName: "",
    setupComplete: false,
    currentView: "onboarding", // "onboarding" | "dashboard" | "lesson"
    currentTopicIndex: 0,
    finishedModules: [], // Modules finished -> single tick (✓)
    quizzedModules: [], // Modules where quiz was attempted -> upgrades ✓ to ✓✓
    dailyTipIndex: 0,
    speechRate: 1.0,
    lastSpokenText: "",
    isSpeaking: false,
    isPaused: false,
    lessonSpeechQueueCancel: false,
    atmState: { step: "idle", action: null, pin: "", msg: "" },
    dbtChecks: [false, false, false, false],
    voices: []
  };

  // DOM Cache
  const el = {
    onboardingView: document.getElementById("onboardingView"),
    setupStep1: document.getElementById("setupStep1"),
    setupStep2: document.getElementById("setupStep2"),
    appShell: document.getElementById("appShell"),
    appSidebar: document.getElementById("appSidebar"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    sidebarModulesList: document.getElementById("sidebarModulesList"),
    navDashboardBtn: document.getElementById("navDashboardBtn"),
    topPageTitle: document.getElementById("topPageTitle"),
    topWelcomeMsg: document.getElementById("topWelcomeMsg"),
    audioBar: document.getElementById("audioBar"),
    soundWaves: document.getElementById("soundWaves"),
    audioStatusTitle: document.getElementById("audioStatusTitle"),
    audioCaption: document.getElementById("audioCaption"),
    audioPlayPauseBtn: document.getElementById("audioPlayPauseBtn"),
    audioPlayPauseIcon: document.getElementById("audioPlayPauseIcon"),
    audioPlayPauseLabel: document.getElementById("audioPlayPauseLabel"),
    audioRepeatBtn: document.getElementById("audioRepeatBtn"),
    audioRepeatLabel: document.getElementById("audioRepeatLabel"),
    audioSpeedBtn: document.getElementById("audioSpeedBtn"),
    audioSpeedLabel: document.getElementById("audioSpeedLabel"),
    audioStopBtn: document.getElementById("audioStopBtn"),
    audioStopLabel: document.getElementById("audioStopLabel"),
    voiceNotice: document.getElementById("voiceNotice"),
    dashboardView: document.getElementById("dashboardView"),
    lessonView: document.getElementById("lessonView"),
    topicsGrid: document.getElementById("topicsGrid"),
    lessonSteps: document.getElementById("lessonSteps"),
    lessonPractice: document.getElementById("lessonPractice"),
    lessonQuiz: document.getElementById("lessonQuiz"),
    profileModal: document.getElementById("profileModal")
  };

  // Helper: Module Tick State ("none" | "single" | "double")
  function getModuleTickState(moduleId) {
    const finished = state.finishedModules.includes(moduleId);
    const quizzed = state.quizzedModules.includes(moduleId);
    if (finished && quizzed) return "double";
    if (finished) return "single";
    return "none";
  }

  function getUserDisplayName() {
    const t = UI_STRINGS[state.lang];
    return state.userName.trim() || t.defaultUserName;
  }

  function formatStr(str, vars) {
    return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
  }

  // Web Audio subtle sound feedback
  let audioCtx = null;
  function playTone(type) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "good") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      } else if (type === "warn") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.setValueAtTime(210, now + 0.12);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      }
    } catch (_) {
      // Ignore audio errors
    }
  }

  // Speech Synthesis Engine
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    state.voices = window.speechSynthesis.getVoices() || [];
    updateVoiceNotice();
  }

  function findBestVoice(langCode) {
    if (!state.voices.length) return null;
    const prefix = langCode === "kn" ? "kn" : langCode === "hi" ? "hi" : "en";
    const exactIN = state.voices.find((v) => v.lang && v.lang.toLowerCase() === `${prefix}-in`);
    if (exactIN) return exactIN;
    return state.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) || null;
  }

  function updateVoiceNotice() {
    const t = UI_STRINGS[state.lang];
    if (!("speechSynthesis" in window)) {
      el.voiceNotice.textContent = t.voiceUnavailable;
      el.voiceNotice.hidden = false;
      return;
    }
    if (!state.voices.length) {
      el.voiceNotice.hidden = true;
      return;
    }
    const voice = findBestVoice(state.lang);
    if (!voice && state.lang !== "en") {
      el.voiceNotice.textContent = t.voiceUnavailable;
      el.voiceNotice.hidden = false;
    } else {
      el.voiceNotice.hidden = true;
    }
  }

  function stopSpeech() {
    state.lessonSpeechQueueCancel = true;
    state.isSpeaking = false;
    state.isPaused = false;
    clearActiveStepHighlight();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    updateAudioBarUI();
  }

  function speakText(text, langOverride, onEndCallback) {
    const targetLang = langOverride || state.lang;
    state.lastSpokenText = text;
    state.lessonSpeechQueueCancel = false;
    el.audioCaption.textContent = text;
    el.audioBar.hidden = false;

    if (!("speechSynthesis" in window)) {
      state.isSpeaking = false;
      updateAudioBarUI();
      if (onEndCallback) onEndCallback();
      return;
    }

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = targetLang === "kn" ? "kn-IN" : targetLang === "hi" ? "hi-IN" : "en-IN";
    utter.rate = state.speechRate;
    const voice = findBestVoice(targetLang);
    if (voice) utter.voice = voice;

    state.isSpeaking = true;
    state.isPaused = false;
    updateAudioBarUI();

    utter.onend = function () {
      state.isSpeaking = false;
      state.isPaused = false;
      updateAudioBarUI();
      if (onEndCallback && !state.lessonSpeechQueueCancel) {
        onEndCallback();
      }
    };

    utter.onerror = function () {
      state.isSpeaking = false;
      state.isPaused = false;
      updateAudioBarUI();
    };

    window.speechSynthesis.speak(utter);
  }

  function clearActiveStepHighlight() {
    document.querySelectorAll(".step-card.speaking-active").forEach((c) => {
      c.classList.remove("speaking-active");
    });
  }

  function speakFullLesson(topicIndex) {
    const topic = MODULES[topicIndex].content[state.lang];
    const t = UI_STRINGS[state.lang];
    stopSpeech();
    state.lessonSpeechQueueCancel = false;

    const segments = [{ text: `${topic.title}. ${topic.summary}`, stepIndex: -1 }];
    topic.steps.forEach((step, idx) => {
      segments.push({
        text: `${formatStr(t.stepWord, { n: idx + 1 })}: ${step.title}. ${step.text} ${t.rememberLabel} ${step.tip}`,
        stepIndex: idx
      });
    });

    let i = 0;
    function playNext() {
      if (state.lessonSpeechQueueCancel || i >= segments.length) {
        clearActiveStepHighlight();
        return;
      }
      const seg = segments[i++];
      clearActiveStepHighlight();
      if (seg.stepIndex >= 0) {
        const card = document.querySelector(`.step-card[data-step-index="${seg.stepIndex}"]`);
        if (card) {
          card.classList.add("speaking-active");
          card.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
      speakText(seg.text, state.lang, playNext);
    }
    playNext();
  }

  function updateAudioBarUI() {
    const t = UI_STRINGS[state.lang];
    const shouldShow = state.mode === "audio" || state.isSpeaking || state.isPaused;
    el.audioBar.hidden = !state.setupComplete || !shouldShow;
    el.soundWaves.classList.toggle("speaking", state.isSpeaking && !state.isPaused);

    if (state.isPaused) {
      el.audioStatusTitle.textContent = t.audioPaused;
      el.audioPlayPauseIcon.textContent = "▶";
      el.audioPlayPauseLabel.textContent = t.resume;
    } else if (state.isSpeaking) {
      el.audioStatusTitle.textContent = t.audioSpeaking;
      el.audioPlayPauseIcon.textContent = "⏸";
      el.audioPlayPauseLabel.textContent = t.pause;
    } else {
      el.audioStatusTitle.textContent = t.audioReady;
      el.audioPlayPauseIcon.textContent = "▶";
      el.audioPlayPauseLabel.textContent = t.repeat;
    }

    el.audioRepeatLabel.textContent = t.repeat;
    el.audioStopLabel.textContent = t.stop;
    el.audioSpeedLabel.textContent = state.speechRate < 1 ? t.slowSpeed : t.normalSpeed;
  }

  // Persistence
  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          mode: state.mode,
          theme: state.theme,
          userName: state.userName,
          setupComplete: state.setupComplete,
          finishedModules: state.finishedModules,
          quizzedModules: state.quizzedModules
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.lang && UI_STRINGS[parsed.lang]) state.lang = parsed.lang;
      if (parsed.mode === "visual" || parsed.mode === "audio") state.mode = parsed.mode;
      if (parsed.theme === "light" || parsed.theme === "dark") state.theme = parsed.theme;
      if (typeof parsed.userName === "string") state.userName = parsed.userName;
      if (Array.isArray(parsed.finishedModules)) state.finishedModules = parsed.finishedModules;
      if (Array.isArray(parsed.quizzedModules)) state.quizzedModules = parsed.quizzedModules;
      if (parsed.setupComplete) state.setupComplete = true;
    } catch (_) {
      // Ignore invalid stored state
    }
  }

  // UI & Localization Updates
  function applyLocalizedStaticUI() {
    const t = UI_STRINGS[state.lang];
    const name = getUserDisplayName();
    document.documentElement.lang = state.lang;
    document.title = `${t.appName} — ${t.tagline}`;
    document.body.classList.toggle("audio-mode-active", state.mode === "audio");
    document.body.classList.toggle("theme-dark", state.theme === "dark");

    // Sidebar & Brand
    document.getElementById("brandNameText").textContent = t.appName;
    document.getElementById("headerTagline").textContent = t.tagline;
    document.getElementById("navDashboardLabel").textContent = t.navDashboard;
    document.getElementById("sidebarModulesHeading").textContent = t.sidebarModules;
    document.getElementById("setupBtnLabel").textContent = t.setupBtn;

    // Top Nav
    el.topWelcomeMsg.textContent = formatStr(t.welcomeUser, { name });
    document.getElementById("headerVisualLabel").textContent = t.headerVisual;
    document.getElementById("headerAudioLabel").textContent = t.headerAudio;
    document.getElementById("themeToggleIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
    document.getElementById("themeToggleLabel").textContent = state.theme === "dark" ? t.themeLight : t.themeDark;

    // Profile chip
    document.getElementById("profileAvatarInitials").textContent = name.charAt(0).toUpperCase();
    document.getElementById("profileNameDisplay").textContent = name;
    document.getElementById("profileRoleDisplay").textContent = `${t.learnerRole} • ${t.langDisplayName}`;

    // Onboarding Step 2
    document.getElementById("backToStep1Label").textContent = t.backLanguage;
    document.getElementById("step2Heading").textContent = t.step2Heading;
    document.getElementById("step2Subtext").textContent = t.step2Subtext;
    document.getElementById("visualCardTitle").textContent = t.visualCardTitle;
    document.getElementById("visualCardDesc").textContent = t.visualCardDesc;
    document.getElementById("audioCardTitle").textContent = t.audioCardTitle;
    document.getElementById("audioCardDesc").textContent = t.audioCardDesc;
    document.querySelectorAll(".preview-listen-label").forEach((n) => {
      n.textContent = t.listenLabel;
    });

    // Dashboard
    document.getElementById("heroPill").textContent = t.heroPill;
    document.getElementById("heroTitle").textContent = formatStr(t.heroTitle, { name });
    document.getElementById("heroSubtitle").textContent = t.heroSubtitle;
    document.getElementById("speakDashboardLabel").textContent = t.speakDashboard;
    document.getElementById("quickStartLabel").textContent = t.quickStart;
    document.getElementById("progressTitle").textContent = t.progressTitle;
    document.getElementById("tipBadgeLabel").textContent = t.tipBadge;
    document.getElementById("dashLangHeading").textContent = t.dashLangHeading;
    document.getElementById("dashLangSubtext").textContent = t.dashLangSubtext;
    document.getElementById("topicsHeading").textContent = t.topicsHeading;
    document.getElementById("topicsSubheading").textContent = t.topicsSubheading;
    document.getElementById("legendSingleText").textContent = t.legendSingle;
    document.getElementById("legendDoubleText").textContent = t.legendDouble;

    // Lesson View static labels
    document.getElementById("backToDashboardLabel").textContent = t.backDashboard;
    document.getElementById("listenFullLessonLabel").textContent = t.listenFullLesson;
    document.getElementById("stepsSectionTitle").textContent = t.stepsTitle;
    document.getElementById("practiceBadgeLabel").textContent = t.practiceBadge;
    document.getElementById("speakPracticeLabel").textContent = t.hearInstructions;
    document.getElementById("quizOptionalBadge").textContent = t.quizOptionalBadge;
    document.getElementById("quizSectionTitle").textContent = t.quizTitle;
    document.getElementById("quizSectionIntro").textContent = t.quizIntro;
    document.getElementById("prevTopicLabel").textContent = t.prevTopic;
    document.getElementById("footerText").textContent = t.footer;

    // Profile modal labels
    document.getElementById("profileModalTitle").textContent = t.profileModalTitle;
    document.getElementById("profileNameInputLabel").textContent = t.profileNameLabel;
    document.getElementById("profLangStatLabel").textContent = t.profLangLabel;
    document.getElementById("profModeStatLabel").textContent = t.profModeLabel;
    document.getElementById("profDoneStatLabel").textContent = t.profDoneLabel;
    document.getElementById("profileThemeLabel").textContent = t.profileThemeSwitch;
    document.getElementById("saveProfileBtn").textContent = t.saveBtn;

    // Active states
    document.getElementById("headerVisualBtn").classList.toggle("active", state.mode === "visual");
    document.getElementById("headerAudioBtn").classList.toggle("active", state.mode === "audio");
    document.querySelectorAll(".dash-lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });

    updateTopPageTitle();
    renderSidebarModules();
    updateVoiceNotice();
    updateAudioBarUI();
  }

  function updateTopPageTitle() {
    const t = UI_STRINGS[state.lang];
    if (state.currentView === "lesson") {
      el.topPageTitle.textContent = MODULES[state.currentTopicIndex].content[state.lang].title;
    } else {
      el.topPageTitle.textContent = t.navDashboard;
    }
  }

  function renderSidebarModules() {
    el.navDashboardBtn.classList.toggle("active", state.currentView === "dashboard");
    el.sidebarModulesList.innerHTML = "";

    MODULES.forEach((mod, idx) => {
      const data = mod.content[state.lang];
      const tickState = getModuleTickState(mod.id);
      const tickHTML =
        tickState === "double"
          ? `<span class="sidebar-tick double" title="Module + Quiz">✓✓</span>`
          : tickState === "single"
            ? `<span class="sidebar-tick single" title="Module Finished">✓</span>`
            : "";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sidebar-item${state.currentView === "lesson" && state.currentTopicIndex === idx ? " active" : ""}`;
      btn.dataset.sidebarTopic = String(idx);
      btn.innerHTML = `
        <span class="sidebar-item-icon" aria-hidden="true">${idx + 1}.</span>
        <span class="sidebar-item-text">${data.title}</span>
        ${tickHTML}
      `;
      el.sidebarModulesList.appendChild(btn);
    });
  }

  function closeMobileSidebar() {
    el.appSidebar.classList.remove("open");
    el.sidebarBackdrop.hidden = true;
  }

  function openMobileSidebar() {
    el.appSidebar.classList.add("open");
    el.sidebarBackdrop.hidden = false;
  }

  function showView(viewName) {
    state.currentView = viewName;
    el.onboardingView.hidden = viewName !== "onboarding";
    el.appShell.hidden = viewName === "onboarding";
    el.dashboardView.hidden = viewName !== "dashboard";
    el.lessonView.hidden = viewName !== "lesson";

    updateTopPageTitle();
    renderSidebarModules();
    updateAudioBarUI();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderDashboard() {
    const t = UI_STRINGS[state.lang];
    const done = state.finishedModules.length;
    const total = MODULES.length;
    const pct = Math.round((done / total) * 100);

    document.getElementById("progressSubtitle").textContent = formatStr(t.progressText, { done, total });
    document.getElementById("progressPercent").textContent = `${pct}%`;
    document.getElementById("progressFill").style.width = `${pct}%`;
    document.getElementById("progressBarTrack").setAttribute("aria-valuenow", String(done));

    const tips = t.dailyTips;
    document.getElementById("dailyTipText").textContent = tips[state.dailyTipIndex % tips.length];

    el.topicsGrid.innerHTML = "";
    MODULES.forEach((mod, idx) => {
      const data = mod.content[state.lang];
      const tickState = getModuleTickState(mod.id);
      const nextIdx = (idx + 1) % MODULES.length;

      let statusLabel = t.statusNew;
      let cardClass = "topic-card";
      if (tickState === "single") {
        statusLabel = t.statusSingle;
        cardClass += " completed-single";
      } else if (tickState === "double") {
        statusLabel = t.statusDouble;
        cardClass += " completed-double";
      }

      const card = document.createElement("article");
      card.className = cardClass;
      card.innerHTML = `
        <div class="topic-card-top">
          <div class="topic-icon-box" aria-hidden="true">${SVG_ICONS[mod.id]}</div>
          <span class="topic-status-tag">${statusLabel}</span>
        </div>
        <h3>${idx + 1}. ${data.title}</h3>
        <p>${data.summary}</p>
        <div class="topic-card-actions">
          <button type="button" class="topic-open-btn" data-open-topic="${idx}">
            ${tickState === "none" ? t.startModule : t.reviewModule}
          </button>
          <button type="button" class="topic-next-btn" data-open-topic="${nextIdx}" title="${t.skipToNextBtn}">
            ${t.skipNextShort} →
          </button>
          <button type="button" class="topic-listen-btn" data-listen-topic="${idx}" aria-label="${t.listenLabel}: ${data.title}">
            🔊
          </button>
        </div>
      `;
      el.topicsGrid.appendChild(card);
    });
  }

  function updateLessonCompletionUI() {
    const mod = MODULES[state.currentTopicIndex];
    const t = UI_STRINGS[state.lang];
    const tickState = getModuleTickState(mod.id);

    const pill = document.getElementById("lessonCompletedPill");
    const pillTick = document.getElementById("lessonStatusTick");
    const pillText = document.getElementById("lessonCompletedText");
    const decTitle = document.getElementById("decisionTitle");
    const decSub = document.getElementById("decisionSubtitle");
    const finishBtn = document.getElementById("finishModuleBtn");
    const finishLabel = document.getElementById("finishModuleLabel");
    const skipBtn = document.getElementById("skipToNextBtn");

    document.getElementById("skipToNextLabel").textContent =
      state.currentTopicIndex < MODULES.length - 1 ? t.skipToNextBtn : t.backHome;

    if (tickState === "double") {
      pill.hidden = false;
      pill.className = "lesson-status-pill double";
      pillTick.textContent = "✓✓";
      pillText.textContent = t.statusDouble.replace("✓✓ ", "");
      decTitle.textContent = t.decisionFinishedBoth;
      decSub.textContent = "";
      finishBtn.disabled = true;
      finishBtn.style.opacity = "0.65";
      finishLabel.textContent = t.moduleFinishedDoneBtn;
    } else if (tickState === "single") {
      pill.hidden = false;
      pill.className = "lesson-status-pill";
      pillTick.textContent = "✓";
      pillText.textContent = t.statusSingle.replace("✓ ", "");
      decTitle.textContent = t.decisionFinishedOnly;
      decSub.textContent = t.quizIntro;
      finishBtn.disabled = true;
      finishBtn.style.opacity = "0.65";
      finishLabel.textContent = t.moduleFinishedDoneBtn;
    } else {
      pill.hidden = true;
      decTitle.textContent = t.decisionTitle;
      decSub.textContent = t.decisionSubtitle;
      finishBtn.disabled = false;
      finishBtn.style.opacity = "1";
      finishLabel.textContent = t.finishModuleBtn;
    }

    skipBtn.hidden = false;
    renderSidebarModules();
  }

  function renderLesson(topicIndex) {
    state.currentTopicIndex = topicIndex;
    const mod = MODULES[topicIndex];
    const data = mod.content[state.lang];
    const t = UI_STRINGS[state.lang];

    document.getElementById("lessonHeroIcon").innerHTML = SVG_ICONS[mod.id];
    document.getElementById("lessonNumberTag").textContent = formatStr(t.topicTag, { n: topicIndex + 1, total: MODULES.length });
    document.getElementById("lessonTitle").textContent = data.title;
    document.getElementById("lessonSummary").textContent = data.summary;
    document.getElementById("practiceTitle").textContent = data.practiceTitle;

    // Steps
    el.lessonSteps.innerHTML = "";
    data.steps.forEach((step, sIdx) => {
      const card = document.createElement("article");
      card.className = "step-card";
      card.dataset.stepIndex = String(sIdx);
      card.innerHTML = `
        <div class="step-card-header">
          <span class="step-number-pill">${formatStr(t.stepWord, { n: sIdx + 1 })}</span>
          <button type="button" class="mini-speak-btn" data-speak-step="${sIdx}" aria-label="${t.listenLabel}">🔊 ${t.listenLabel}</button>
        </div>
        <h3>${step.title}</h3>
        <p>${step.text}</p>
        <div class="step-tip"><strong>${t.rememberLabel}</strong> ${step.tip}</div>
      `;
      el.lessonSteps.appendChild(card);
    });

    renderPracticeCorner(mod);
    renderQuiz(mod);
    updateLessonCompletionUI();

    const prevBtn = document.getElementById("prevTopicBtn");
    prevBtn.disabled = topicIndex === 0;
    prevBtn.style.opacity = topicIndex === 0 ? "0.5" : "1";
    document.getElementById("nextTopicLabel").textContent =
      topicIndex < MODULES.length - 1 ? t.nextTopic : t.backHome;

    if (state.mode === "audio") {
      speakFullLesson(topicIndex);
    }
  }

  function renderPracticeCorner(mod) {
    const p = PRACTICE_COPY[state.lang];
    const t = UI_STRINGS[state.lang];
    el.lessonPractice.innerHTML = "";

    if (mod.practiceType === "savings_calc") {
      el.lessonPractice.innerHTML = `
        <div class="sim-box">
          <div class="sim-grid">
            <div>
              <div class="sim-control-group">
                <label for="saveAmtRange"><span>${p.monthlySave}</span><strong id="saveAmtVal">₹500</strong></label>
                <input type="range" id="saveAmtRange" min="100" max="5000" step="100" value="500">
              </div>
              <div class="sim-control-group">
                <label for="saveMonthsRange"><span>${p.monthsCount}</span><strong id="saveMonthsVal">12</strong></label>
                <input type="range" id="saveMonthsRange" min="3" max="36" step="3" value="12">
              </div>
              <button type="button" class="card-speak-btn" id="hearSavingsCalcBtn">🔊 ${p.hearResult}</button>
            </div>
            <div class="sim-result-card">
              <div class="sim-stat-row"><span>${p.totalSaved}</span><span id="calcSavedOut">₹6,000</span></div>
              <div class="sim-stat-row"><span>${p.interestEarned}</span><span id="calcIntOut">₹120</span></div>
              <div class="sim-stat-row"><span>${p.finalAmount}</span><span id="calcTotalOut">₹6,120</span></div>
            </div>
          </div>
        </div>
      `;
      const amtInput = document.getElementById("saveAmtRange");
      const monInput = document.getElementById("saveMonthsRange");
      function updateCalc() {
        const m = Number(amtInput.value);
        const n = Number(monInput.value);
        const saved = m * n;
        const interest = Math.round(saved * 0.04 * (n / 24));
        const total = saved + interest;
        document.getElementById("saveAmtVal").textContent = `₹${m.toLocaleString("en-IN")}`;
        document.getElementById("saveMonthsVal").textContent = String(n);
        document.getElementById("calcSavedOut").textContent = `₹${saved.toLocaleString("en-IN")}`;
        document.getElementById("calcIntOut").textContent = `₹${interest.toLocaleString("en-IN")}`;
        document.getElementById("calcTotalOut").textContent = `₹${total.toLocaleString("en-IN")}`;
        return { m, n, saved, interest, total };
      }
      amtInput.addEventListener("input", updateCalc);
      monInput.addEventListener("input", updateCalc);
      document.getElementById("hearSavingsCalcBtn").addEventListener("click", () => {
        const res = updateCalc();
        speakText(formatStr(p.resultSpeech, { m: res.m, n: res.n, s: res.saved, i: res.interest, t: res.total }));
      });
      updateCalc();
    } else if (mod.practiceType === "atm_sim") {
      state.atmState = { step: "idle", action: null, pin: "", msg: "" };
      renderATM();
    } else if (mod.practiceType === "upi_sim") {
      el.lessonPractice.innerHTML = `
        <div class="sim-box">
          <div class="upi-card">
            <div class="upi-merchant">
              <div aria-hidden="true">${SVG_ICONS["digital-payment"]}</div>
              <div>
                <strong>${p.upiShopName}</strong>
                <div style="font-size:0.86rem;color:var(--text-muted);">${p.upiId}</div>
              </div>
            </div>
            <div class="upi-input-row">
              <input type="number" id="upiAmtInput" class="upi-input" min="1" placeholder="${p.upiAmountPlaceholder}">
              <button type="button" class="primary-btn" id="upiPayBtn">${p.upiPayBtn}</button>
            </div>
            <button type="button" class="secondary-outline-btn" id="upiTrapBtn" style="width:100%;">${p.upiReceiveTrapBtn}</button>
            <div id="upiFeedback" class="sim-feedback" hidden></div>
          </div>
        </div>
      `;
      const fb = document.getElementById("upiFeedback");
      document.getElementById("upiPayBtn").addEventListener("click", () => {
        const val = Number(document.getElementById("upiAmtInput").value);
        fb.hidden = false;
        if (!val || val <= 0) {
          fb.className = "sim-feedback warn";
          fb.textContent = p.upiInvalidAmt;
          playTone("warn");
          if (state.mode === "audio") speakText(p.upiInvalidAmt);
        } else {
          fb.className = "sim-feedback ok";
          const msg = formatStr(p.upiPaidMsg, { amt: val });
          fb.textContent = msg;
          playTone("good");
          if (state.mode === "audio") speakText(msg);
        }
      });
      document.getElementById("upiTrapBtn").addEventListener("click", () => {
        fb.hidden = false;
        fb.className = "sim-feedback warn";
        fb.textContent = p.upiTrapMsg;
        playTone("warn");
        speakText(p.upiTrapMsg);
      });
    } else if (mod.practiceType === "dbt_check") {
      el.lessonPractice.innerHTML = `
        <div class="sim-box">
          <div class="checklist-list" id="dbtChecklist"></div>
          <div class="sim-feedback ok" id="dbtStatusBox"></div>
        </div>
      `;
      const list = document.getElementById("dbtChecklist");
      const statusBox = document.getElementById("dbtStatusBox");
      function renderDbt() {
        list.innerHTML = "";
        p.dbtItems.forEach((label, idx) => {
          const item = document.createElement("label");
          item.className = "checklist-item";
          item.innerHTML = `<input type="checkbox" ${state.dbtChecks[idx] ? "checked" : ""} data-dbt-idx="${idx}"><span>${label}</span>`;
          list.appendChild(item);
        });
        const count = state.dbtChecks.filter(Boolean).length;
        statusBox.textContent = formatStr(p.dbtStatus, { count });
      }
      list.addEventListener("change", (ev) => {
        if (ev.target.matches("input[data-dbt-idx]")) {
          const idx = Number(ev.target.dataset.dbtIdx);
          state.dbtChecks[idx] = ev.target.checked;
          playTone("tap");
          renderDbt();
        }
      });
      renderDbt();
    } else if (mod.practiceType === "scam_check") {
      el.lessonPractice.innerHTML = `<div class="sim-box" id="scamList"></div>`;
      const list = document.getElementById("scamList");
      p.scamCases.forEach((scam, idx) => {
        const box = document.createElement("div");
        box.className = "scam-item";
        box.innerHTML = `
          <p>${scam.text}</p>
          <div class="scam-btn-row">
            <button type="button" class="secondary-outline-btn" data-scam-idx="${idx}" data-guess="safe">${p.safeBtn}</button>
            <button type="button" class="secondary-outline-btn" data-scam-idx="${idx}" data-guess="scam">${p.scamBtn}</button>
            <button type="button" class="mini-speak-btn" data-scam-speak="${idx}">🔊</button>
          </div>
          <div class="sim-feedback" id="scamFb${idx}" hidden></div>
        `;
        list.appendChild(box);
      });
      list.addEventListener("click", (ev) => {
        const speakBtn = ev.target.closest("[data-scam-speak]");
        if (speakBtn) {
          speakText(p.scamCases[Number(speakBtn.dataset.scamSpeak)].text);
          return;
        }
        const guessBtn = ev.target.closest("[data-guess]");
        if (guessBtn) {
          const idx = Number(guessBtn.dataset.scamIdx);
          const guessScam = guessBtn.dataset.guess === "scam";
          const item = p.scamCases[idx];
          const isCorrect = guessScam === item.isScam;
          const fb = document.getElementById(`scamFb${idx}`);
          fb.hidden = false;
          fb.className = `sim-feedback ${isCorrect ? "ok" : "warn"}`;
          fb.textContent = item.explain;
          playTone(isCorrect ? "good" : "warn");
          if (state.mode === "audio") speakText(item.explain);
        }
      });
    } else if (mod.practiceType === "phrasebook") {
      el.lessonPractice.innerHTML = `<div class="sim-box"><div class="phrase-grid" id="phraseGrid"></div></div>`;
      const grid = document.getElementById("phraseGrid");
      p.phrases.forEach((ph, idx) => {
        const card = document.createElement("div");
        card.className = "phrase-card";
        card.innerHTML = `
          <div>
            <strong>${ph.text}</strong>
            <small>${ph.note}</small>
          </div>
          <button type="button" class="mini-speak-btn" data-phrase-idx="${idx}">🔊 ${t.listenLabel}</button>
        `;
        grid.appendChild(card);
      });
      grid.addEventListener("click", (ev) => {
        const btn = ev.target.closest("[data-phrase-idx]");
        if (btn) speakText(p.phrases[Number(btn.dataset.phraseIdx)].text);
      });
    } else if (mod.practiceType === "quiz_hub") {
      el.lessonPractice.innerHTML = `<div class="sim-box" id="quizHubBox"></div>`;
      const box = document.getElementById("quizHubBox");
      p.hubQuestions.forEach((hq, idx) => {
        const card = document.createElement("div");
        card.className = "quiz-card";
        card.innerHTML = `
          <div class="quiz-q-head">
            <h3>${idx + 1}. ${hq.q}</h3>
            <button type="button" class="mini-speak-btn" data-hub-speak="${idx}">🔊</button>
          </div>
          <div class="quiz-options">
            ${hq.options.map((opt, oIdx) => `<button type="button" class="quiz-opt-btn" data-hub-q="${idx}" data-hub-o="${oIdx}">${opt}</button>`).join("")}
          </div>
          <div class="quiz-feedback" id="hubFb${idx}" hidden></div>
        `;
        box.appendChild(card);
      });
      box.addEventListener("click", (ev) => {
        const sp = ev.target.closest("[data-hub-speak]");
        if (sp) {
          const item = p.hubQuestions[Number(sp.dataset.hubSpeak)];
          speakText(`${item.q} ${item.options.join(". ")}`);
          return;
        }
        const optBtn = ev.target.closest("[data-hub-q]");
        if (!optBtn) return;
        const qIdx = Number(optBtn.dataset.hubQ);
        const oIdx = Number(optBtn.dataset.hubO);
        const item = p.hubQuestions[qIdx];
        const card = optBtn.closest(".quiz-card");
        card.querySelectorAll(".quiz-opt-btn").forEach((b) => b.classList.remove("correct", "wrong"));
        const fb = document.getElementById(`hubFb${qIdx}`);
        fb.hidden = false;
        if (oIdx === item.answer) {
          optBtn.classList.add("correct");
          fb.style.color = "var(--success)";
          fb.textContent = `✓ ${item.explain}`;
          playTone("good");
        } else {
          optBtn.classList.add("wrong");
          fb.style.color = "var(--accent-red)";
          fb.textContent = `✕ ${item.explain}`;
          playTone("warn");
        }
        if (state.mode === "audio") speakText(item.explain);
      });
    }
  }

  function renderATM() {
    const p = PRACTICE_COPY[state.lang];
    const s = state.atmState;
    let bodyHTML = "";

    if (s.step === "idle") {
      bodyHTML = `
        <h3>${p.atmWelcome}</h3>
        <p>${p.atmPromptInsert}</p>
        <div class="atm-actions">
          <button type="button" class="atm-btn" id="atmInsertBtn">${p.atmInsertBtn}</button>
        </div>
      `;
    } else if (s.step === "menu") {
      bodyHTML = `
        <h3>${p.atmWelcome}</h3>
        <p>${p.atmChooseAction}</p>
        <div class="atm-actions">
          <button type="button" class="atm-btn" id="atmWithdrawBtn">${p.atmWithdraw500}</button>
          <button type="button" class="atm-btn" id="atmBalanceBtn">${p.atmCheckBal}</button>
          <button type="button" class="atm-btn secondary" id="atmCancelBtn">${p.atmCancel}</button>
        </div>
      `;
    } else if (s.step === "pin") {
      const masked = "*".repeat(s.pin.length) || "----";
      bodyHTML = `
        <h3>${p.atmEnterPin}</h3>
        <p style="font-size:1.2rem;letter-spacing:0.25em;font-weight:800;">${masked}</p>
        ${s.msg ? `<p style="color:#FCA5A5;">${s.msg}</p>` : ""}
        <div class="atm-keypad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" class="atm-key" data-atm-digit="${n}">${n}</button>`).join("")}
          <button type="button" class="atm-key" id="atmClearBtn">${p.atmPinClear}</button>
          <button type="button" class="atm-key" data-atm-digit="0">0</button>
          <button type="button" class="atm-key" id="atmOkBtn" style="background:#15803D;">${p.atmPinOk}</button>
        </div>
      `;
    } else if (s.step === "done") {
      const doneMsg = s.action === "withdraw" ? p.atmSuccessWithdraw : p.atmSuccessBal;
      bodyHTML = `
        <h3>✓ ${p.atmWelcome}</h3>
        <p>${doneMsg}</p>
        <div class="atm-actions">
          <button type="button" class="atm-btn" id="atmResetBtn">${p.atmDoneBtn}</button>
        </div>
      `;
    }

    el.lessonPractice.innerHTML = `<div class="atm-shell"><div class="atm-screen">${bodyHTML}</div></div>`;
    const screen = el.lessonPractice.querySelector(".atm-screen");
    screen.onclick = (ev) => {
      if (ev.target.id === "atmInsertBtn") {
        playTone("tap");
        s.step = "menu";
        renderATM();
        if (state.mode === "audio") speakText(p.atmChooseAction);
      } else if (ev.target.id === "atmWithdrawBtn" || ev.target.id === "atmBalanceBtn") {
        playTone("tap");
        s.action = ev.target.id === "atmWithdrawBtn" ? "withdraw" : "balance";
        s.pin = "";
        s.msg = "";
        s.step = "pin";
        renderATM();
        if (state.mode === "audio") speakText(p.atmEnterPin);
      } else if (ev.target.id === "atmCancelBtn" || ev.target.id === "atmResetBtn") {
        playTone("tap");
        s.step = "idle";
        s.pin = "";
        s.msg = "";
        renderATM();
      } else if (ev.target.dataset.atmDigit) {
        if (s.pin.length < 4) {
          playTone("tap");
          s.pin += ev.target.dataset.atmDigit;
          renderATM();
        }
      } else if (ev.target.id === "atmClearBtn") {
        s.pin = "";
        s.msg = "";
        renderATM();
      } else if (ev.target.id === "atmOkBtn") {
        if (s.pin === "1234") {
          playTone("good");
          s.step = "done";
          renderATM();
          const msg = s.action === "withdraw" ? p.atmSuccessWithdraw : p.atmSuccessBal;
          if (state.mode === "audio") speakText(msg);
        } else {
          playTone("warn");
          s.msg = p.atmWrongPin;
          s.pin = "";
          renderATM();
          if (state.mode === "audio") speakText(p.atmWrongPin);
        }
      }
    };
  }

  function renderQuiz(mod) {
    const data = mod.content[state.lang];
    const t = UI_STRINGS[state.lang];
    el.lessonQuiz.innerHTML = "";
    const attemptedQuestions = new Set();

    data.quiz.forEach((qObj, qIdx) => {
      const card = document.createElement("div");
      card.className = "quiz-card";
      card.innerHTML = `
        <div class="quiz-q-head">
          <h3>${qIdx + 1}. ${qObj.q}</h3>
          <button type="button" class="mini-speak-btn" data-speak-quiz="${qIdx}" aria-label="${t.listenLabel}">🔊</button>
        </div>
        <div class="quiz-options">
          ${qObj.options
            .map(
              (opt, oIdx) =>
                `<button type="button" class="quiz-opt-btn" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>`
            )
            .join("")}
        </div>
        <div class="quiz-feedback" id="quizFb${qIdx}" hidden></div>
      `;
      el.lessonQuiz.appendChild(card);
    });

    el.lessonQuiz.onclick = (ev) => {
      const speakBtn = ev.target.closest("[data-speak-quiz]");
      if (speakBtn) {
        const qIdx = Number(speakBtn.dataset.speakQuiz);
        const qObj = data.quiz[qIdx];
        speakText(`${qObj.q} ${qObj.options.join(". ")}`);
        return;
      }

      const optBtn = ev.target.closest(".quiz-opt-btn");
      if (!optBtn) return;

      const qIdx = Number(optBtn.dataset.q);
      const oIdx = Number(optBtn.dataset.o);
      const qObj = data.quiz[qIdx];
      const card = optBtn.closest(".quiz-card");
      const fb = document.getElementById(`quizFb${qIdx}`);

      card.querySelectorAll(".quiz-opt-btn").forEach((b) => {
        b.classList.remove("correct", "wrong");
      });

      fb.hidden = false;
      attemptedQuestions.add(qIdx);

      if (oIdx === qObj.answer) {
        optBtn.classList.add("correct");
        fb.style.color = "var(--success)";
        fb.textContent = `✓ ${qObj.explain}`;
        playTone("good");
      } else {
        optBtn.classList.add("wrong");
        fb.style.color = "var(--accent-red)";
        fb.textContent = `✕ ${qObj.explain}`;
        playTone("warn");
      }
      if (state.mode === "audio") speakText(qObj.explain);

      // Mark quiz as attempted once all questions in the quiz have been answered
      if (attemptedQuestions.size === data.quiz.length) {
        if (!state.quizzedModules.includes(mod.id)) {
          state.quizzedModules.push(mod.id);
          saveState();
        }
        updateLessonCompletionUI();
      }
    };
  }

  function markCurrentModuleFinished() {
    const mod = MODULES[state.currentTopicIndex];
    if (!state.finishedModules.includes(mod.id)) {
      state.finishedModules.push(mod.id);
      saveState();
    }
    playTone("good");
    updateLessonCompletionUI();
  }

  function switchLanguage(newLang) {
    if (!UI_STRINGS[newLang]) return;
    playTone("tap");
    stopSpeech();
    state.lang = newLang;
    saveState();
    applyLocalizedStaticUI();
    if (state.currentView === "lesson") {
      renderLesson(state.currentTopicIndex);
    } else if (state.currentView === "dashboard") {
      renderDashboard();
      if (state.mode === "audio") speakText(UI_STRINGS[state.lang].dashboardSpeech);
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyLocalizedStaticUI();
    playTone("tap");
  }

  function openProfileModal() {
    const t = UI_STRINGS[state.lang];
    document.getElementById("profileNameInput").value = getUserDisplayName();
    document.getElementById("profLangStatVal").textContent = t.langDisplayName;
    document.getElementById("profModeStatVal").textContent = state.mode === "audio" ? t.headerAudio : t.headerVisual;
    document.getElementById("profDoneStatVal").textContent = `${state.finishedModules.length} / ${MODULES.length}`;
    el.profileModal.hidden = false;
  }

  // Event Binding
  function bindEvents() {
    // Onboarding Step 1
    document.querySelectorAll("[data-select-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTone("tap");
        state.lang = btn.dataset.selectLang;
        applyLocalizedStaticUI();
        el.setupStep1.hidden = true;
        el.setupStep2.hidden = false;
        const t = UI_STRINGS[state.lang];
        speakText(`${t.step2Heading} ${t.visualCardTitle}. ${t.audioCardTitle}.`);
      });
    });

    document.querySelectorAll("[data-preview-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.previewLang;
        speakText(UI_STRINGS[lang].previewLanguageSpeech, lang);
      });
    });

    document.getElementById("onboardingHearPromptBtn").addEventListener("click", () => {
      speakText(
        "Welcome to Money Saathi. Please choose your language: English, Kannada, or Hindi.",
        "en",
        () => {
          speakText("ಮನಿ ಸಾಥಿಗೆ ಸ್ವಾಗತ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.", "kn", () => {
            speakText("मनी साथी में आपका स्वागत है। कृपया अपनी भाषा चुनें।", "hi");
          });
        }
      );
    });

    document.getElementById("backToStep1Btn").addEventListener("click", () => {
      stopSpeech();
      el.setupStep2.hidden = true;
      el.setupStep1.hidden = false;
    });

    document.getElementById("previewVisualBtn").addEventListener("click", () => {
      speakText(UI_STRINGS[state.lang].previewVisualSpeech);
    });

    document.getElementById("previewAudioBtn").addEventListener("click", () => {
      speakText(UI_STRINGS[state.lang].previewAudioSpeech);
    });

    // Onboarding Step 2
    document.querySelectorAll("[data-select-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTone("good");
        state.mode = btn.dataset.selectMode;
        state.setupComplete = true;
        saveState();
        applyLocalizedStaticUI();
        renderDashboard();
        showView("dashboard");
        if (state.mode === "audio") {
          speakText(UI_STRINGS[state.lang].dashboardSpeech);
        } else {
          stopSpeech();
        }
      });
    });

    // Sidebar Navigation
    document.getElementById("brandHomeBtn").addEventListener("click", () => {
      stopSpeech();
      renderDashboard();
      showView("dashboard");
    });

    el.navDashboardBtn.addEventListener("click", () => {
      stopSpeech();
      renderDashboard();
      showView("dashboard");
    });

    el.sidebarModulesList.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-sidebar-topic]");
      if (!btn) return;
      playTone("tap");
      const idx = Number(btn.dataset.sidebarTopic);
      showView("lesson");
      renderLesson(idx);
    });

    document.getElementById("reopenSetupBtn").addEventListener("click", () => {
      stopSpeech();
      closeMobileSidebar();
      el.setupStep1.hidden = false;
      el.setupStep2.hidden = true;
      showView("onboarding");
    });

    document.getElementById("menuToggleBtn").addEventListener("click", openMobileSidebar);
    document.getElementById("sidebarCloseBtn").addEventListener("click", closeMobileSidebar);
    el.sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    // Top Navigation Controls
    document.querySelectorAll(".mode-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTone("tap");
        state.mode = btn.dataset.mode;
        saveState();
        applyLocalizedStaticUI();
        if (state.mode === "audio") {
          if (state.currentView === "lesson") {
            speakFullLesson(state.currentTopicIndex);
          } else {
            speakText(UI_STRINGS[state.lang].dashboardSpeech);
          }
        } else {
          stopSpeech();
        }
      });
    });

    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
    document.getElementById("profileBtn").addEventListener("click", openProfileModal);
    document.getElementById("closeProfileBtn").addEventListener("click", () => {
      el.profileModal.hidden = true;
    });
    document.getElementById("profileThemeBtn").addEventListener("click", toggleTheme);
    document.getElementById("saveProfileBtn").addEventListener("click", () => {
      state.userName = document.getElementById("profileNameInput").value.trim();
      saveState();
      applyLocalizedStaticUI();
      el.profileModal.hidden = true;
      playTone("good");
    });

    // Audio Bar Controls
    el.audioPlayPauseBtn.addEventListener("click", () => {
      if (!("speechSynthesis" in window)) return;
      if (state.isSpeaking && !state.isPaused) {
        window.speechSynthesis.pause();
        state.isPaused = true;
        updateAudioBarUI();
      } else if (state.isPaused) {
        window.speechSynthesis.resume();
        state.isPaused = false;
        updateAudioBarUI();
      } else if (state.lastSpokenText) {
        speakText(state.lastSpokenText);
      }
    });

    el.audioRepeatBtn.addEventListener("click", () => {
      if (state.currentView === "lesson" && !state.lastSpokenText) {
        speakFullLesson(state.currentTopicIndex);
      } else if (state.lastSpokenText) {
        speakText(state.lastSpokenText);
      } else {
        speakText(UI_STRINGS[state.lang].dashboardSpeech);
      }
    });

    el.audioSpeedBtn.addEventListener("click", () => {
      state.speechRate = state.speechRate < 1 ? 1.0 : 0.8;
      updateAudioBarUI();
      if (state.isSpeaking && state.lastSpokenText) {
        speakText(state.lastSpokenText);
      }
    });

    el.audioStopBtn.addEventListener("click", stopSpeech);

    // Dashboard Actions
    document.getElementById("speakDashboardBtn").addEventListener("click", () => {
      speakText(UI_STRINGS[state.lang].dashboardSpeech);
    });

    document.getElementById("quickStartFirstBtn").addEventListener("click", () => {
      playTone("tap");
      showView("lesson");
      renderLesson(0);
    });

    document.getElementById("speakTipBtn").addEventListener("click", () => {
      const tips = UI_STRINGS[state.lang].dailyTips;
      speakText(tips[state.dailyTipIndex % tips.length]);
    });

    document.querySelectorAll(".dash-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchLanguage(btn.dataset.lang));
    });

    el.topicsGrid.addEventListener("click", (ev) => {
      const openBtn = ev.target.closest("[data-open-topic]");
      if (openBtn) {
        playTone("tap");
        const idx = Number(openBtn.dataset.openTopic);
        showView("lesson");
        renderLesson(idx);
        return;
      }
      const listenBtn = ev.target.closest("[data-listen-topic]");
      if (listenBtn) {
        const idx = Number(listenBtn.dataset.listenTopic);
        const data = MODULES[idx].content[state.lang];
        speakText(`${data.title}. ${data.summary}`);
      }
    });

    // Lesson View Actions
    document.getElementById("backToDashboardBtn").addEventListener("click", () => {
      stopSpeech();
      renderDashboard();
      showView("dashboard");
    });

    document.getElementById("listenFullLessonBtn").addEventListener("click", () => {
      speakFullLesson(state.currentTopicIndex);
    });

    el.lessonSteps.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-speak-step]");
      if (!btn) return;
      const sIdx = Number(btn.dataset.speakStep);
      const t = UI_STRINGS[state.lang];
      const step = MODULES[state.currentTopicIndex].content[state.lang].steps[sIdx];
      clearActiveStepHighlight();
      const card = btn.closest(".step-card");
      if (card) card.classList.add("speaking-active");
      speakText(
        `${formatStr(t.stepWord, { n: sIdx + 1 })}: ${step.title}. ${step.text} ${t.rememberLabel} ${step.tip}`,
        state.lang,
        clearActiveStepHighlight
      );
    });

    document.getElementById("speakPracticeBtn").addEventListener("click", () => {
      const data = MODULES[state.currentTopicIndex].content[state.lang];
      speakText(`${data.practiceTitle}. ${data.practiceInstruction}`);
    });

    document.getElementById("finishModuleBtn").addEventListener("click", markCurrentModuleFinished);

    function goToNextOrHome() {
      stopSpeech();
      if (state.currentTopicIndex < MODULES.length - 1) {
        renderLesson(state.currentTopicIndex + 1);
        updateTopPageTitle();
        renderSidebarModules();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        renderDashboard();
        showView("dashboard");
      }
    }

    document.getElementById("skipToNextBtn").addEventListener("click", goToNextOrHome);
    document.getElementById("nextTopicBtn").addEventListener("click", goToNextOrHome);

    document.getElementById("prevTopicBtn").addEventListener("click", () => {
      if (state.currentTopicIndex > 0) {
        stopSpeech();
        renderLesson(state.currentTopicIndex - 1);
        updateTopPageTitle();
        renderSidebarModules();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function init() {
    loadState();
    state.dailyTipIndex = Math.floor(Math.random() * 4);
    loadVoices();
    if ("speechSynthesis" in window && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    bindEvents();
    applyLocalizedStaticUI();

    if (state.setupComplete) {
      renderDashboard();
      showView("dashboard");
    } else {
      showView("onboarding");
    }
  }

  init();
})();
