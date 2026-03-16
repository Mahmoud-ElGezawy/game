export const GAMES_LIST = [
  {
    id: 'find-different',
    name: 'ابحث عن الصورة المختلفة',
    minAge: 3,
    maxAge: 9,
    component: 'GameFindDifferent'
  },
  {
    id: 'memory-cards',
    name: 'بطاقات الذاكرة',
    minAge: 3,
    maxAge: 9,
    component: 'GameMemoryCards'
  },
  {
    id: 'color-match',
    name: 'تطابق الألوان',
    minAge: 3,
    maxAge: 9,
    component: 'GameColorMatch'
  },
  {
    id: 'shape-match',
    name: 'تطابق الأشكال',
    minAge: 3,
    maxAge: 9,
    component: 'GameShapeMatch'
  },
  {
    id: 'tap-animal',
    name: 'اضغط على الحيوان',
    minAge: 3,
    maxAge: 9,
    component: 'GameTapAnimal'
  },
  {
    id: 'letters-en',
    name: 'تعلم حروف الإنجليزي',
    minAge: 3,
    maxAge: 9,
    component: 'GameLettersEn'
  },
  {
    id: 'numbers-tap',
    name: 'اضغط على الرقم الصحيح',
    minAge: 3,
    maxAge: 9,
    component: 'GameNumbersTap'
  },
  {
    id: 'balloon-pop',
    name: 'فرقع البالونات',
    minAge: 3,
    maxAge: 9,
    component: 'GameBalloonPop'
  },
  // ألعاب 10-15
  { id: 'math-quiz', name: 'مسابقة الرياضيات', minAge: 10, maxAge: 15, component: 'GameMathQuiz' },
  { id: 'word-puzzle', name: 'لغز الكلمات', minAge: 10, maxAge: 15, component: 'GameWordPuzzle' },
  { id: 'pattern-recognition', name: 'التعرّف على النمط', minAge: 10, maxAge: 15, component: 'GamePatternRecognition' },
  { id: 'memory-sequence', name: 'تسلسل الذاكرة', minAge: 10, maxAge: 15, component: 'GameMemorySequence' },
  { id: 'word-scramble', name: 'كلمات مبعثرة', minAge: 10, maxAge: 15, component: 'GameWordScramble' },
  { id: 'quick-calc', name: 'حساب سريع', minAge: 10, maxAge: 15, component: 'GameQuickCalc' },
  { id: 'hidden-object', name: 'ابحث عن الشيء المخفي', minAge: 10, maxAge: 15, component: 'GameHiddenObject' },
  { id: 'logic-puzzle', name: 'لغز منطقي', minAge: 10, maxAge: 15, component: 'GameLogicPuzzle' },
  { id: 'geo-question', name: 'سؤال جغرافيا', minAge: 10, maxAge: 15, component: 'GameGeoQuestion' },
  { id: 'history-question', name: 'سؤال تاريخ', minAge: 10, maxAge: 15, component: 'GameHistoryQuestion' },
  { id: 'speed-typing', name: 'كتابة سريعة', minAge: 10, maxAge: 15, component: 'GameSpeedTyping' },
  { id: 'sudoku-mini', name: 'سودوكو مصغّر', minAge: 10, maxAge: 15, component: 'GameSudokuMini' },
  { id: 'maze-escape', name: 'الهروب من المتاهة', minAge: 10, maxAge: 15, component: 'GameMazeEscape' },
  { id: 'pattern-complete', name: 'إكمال النمط', minAge: 10, maxAge: 15, component: 'GamePatternComplete' },
  { id: 'image-puzzle', name: 'لغز الصورة', minAge: 10, maxAge: 15, component: 'GameImagePuzzle' },
  { id: 'guess-object', name: 'خمن الشيء', minAge: 10, maxAge: 15, component: 'GameGuessObject' },
  { id: 'number-order', name: 'ترتيب الأرقام', minAge: 10, maxAge: 15, component: 'GameNumberOrder' },
  { id: 'memory-grid', name: 'شبكة الذاكرة', minAge: 10, maxAge: 15, component: 'GameMemoryGrid' },
  { id: 'reaction-test', name: 'اختبار سرعة الاستجابة', minAge: 10, maxAge: 15, component: 'GameReactionTest' },
  { id: 'trivia-challenge', name: 'تحدي المعلومات العامة', minAge: 10, maxAge: 15, component: 'GameTriviaChallenge' }
];

export const findGameById = (id) => GAMES_LIST.find((g) => g.id === id);

