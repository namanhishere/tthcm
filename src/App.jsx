import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Box, CssBaseline, Link, ThemeProvider } from '@mui/material';
import { createAppTheme, THEME_COLORS } from './theme';
import {
  DATA,
  CSV_URL,
  REPORT_URL,
  allSubIds,
  chapterById,
  subchapterById,
  totalQuestions,
  loadSettings,
  saveSettings,
  getSelectedQuestions,
  createQuizSession,
} from './quiz-data';
import AppHeader from './components/AppHeader';
import SetupView from './components/SetupView';
import QuizView from './components/QuizView';
import ResultView from './components/ResultView';
import AppFooter from './components/AppFooter';
import ExitDialog from './components/ExitDialog';

function SkipLink() {
  return (
    <Link
      href="#main"
      underline="hover"
      sx={{
        position: 'fixed',
        top: 10,
        left: 10,
        zIndex: 2000,
        transform: 'translateY(-200%)',
        bgcolor: 'background.paper',
        color: 'primary.main',
        px: 2,
        py: 1,
        borderRadius: '10px',
        border: '1px solid',
        borderColor: 'divider',
        fontWeight: 700,
        fontSize: 13.5,
        boxShadow: 2,
        transition: 'transform 0.15s ease',
        '&:focus': {
          transform: 'translateY(0)',
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
      }}
    >
      Bỏ qua điều hướng
    </Link>
  );
}

export default function App() {
  const [initialSettings] = useState(loadSettings);
  const [themeMode, setThemeMode] = useState(initialSettings.theme);
  const [selectedSubs, setSelectedSubs] = useState(initialSettings.selectedSubs);
  const [shuffleQuestions, setShuffleQuestions] = useState(initialSettings.shuffleQuestions);
  const [shuffleAnswers, setShuffleAnswers] = useState(initialSettings.shuffleAnswers);
  const [screen, setScreen] = useState('setup');
  const [session, setSession] = useState(null);
  const [exitDialogOpen, setExitDialogOpen] = useState(false);

  const theme = useMemo(() => createAppTheme(themeMode), [themeMode]);

  const startButtonRef = useRef(null);
  const questionHeadingRef = useRef(null);
  const resultHeadingRef = useRef(null);
  const focusStartOnSetupRef = useRef(false);
  const lastScreenRef = useRef(screen);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
    document.documentElement.style.colorScheme = themeMode;
    document.documentElement.style.backgroundColor = THEME_COLORS[themeMode];
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[themeMode]);
  }, [themeMode]);

  useEffect(() => {
    saveSettings({ selectedSubs, shuffleQuestions, shuffleAnswers, theme: themeMode });
  }, [selectedSubs, shuffleQuestions, shuffleAnswers, themeMode]);

  // Cuộn lên đầu khi đổi màn hình và quản lý focus cho screen reader / bàn phím.
  useEffect(() => {
    if (lastScreenRef.current !== screen) {
      lastScreenRef.current = screen;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    const frame = window.requestAnimationFrame(() => {
      if (screen === 'quiz') {
        questionHeadingRef.current?.focus({ preventScroll: true });
      } else if (screen === 'result') {
        resultHeadingRef.current?.focus({ preventScroll: true });
      } else if (screen === 'setup' && focusStartOnSetupRef.current) {
        focusStartOnSetupRef.current = false;
        startButtonRef.current?.focus({ preventScroll: true });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [screen, session?.index]);

  const handleToggleAll = useCallback((checked) => {
    setSelectedSubs(checked ? new Set(allSubIds) : new Set());
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedSubs(new Set());
  }, []);

  const handleToggleChapter = useCallback((chapter, checked) => {
    setSelectedSubs((prev) => {
      const next = new Set(prev);
      chapter.subchapters.forEach((sub) => {
        if (checked) next.add(sub.id);
        else next.delete(sub.id);
      });
      return next;
    });
  }, []);

  const handleToggleSub = useCallback((subId, checked) => {
    setSelectedSubs((prev) => {
      const next = new Set(prev);
      if (checked) next.add(subId);
      else next.delete(subId);
      return next;
    });
  }, []);

  const handleChangeShuffle = useCallback((kind, checked) => {
    if (kind === 'questions') setShuffleQuestions(checked);
    else setShuffleAnswers(checked);
  }, []);

  const beginSession = useCallback(
    (questions) => {
      const nextSession = createQuizSession(questions, { shuffleQuestions, shuffleAnswers });
      if (!nextSession) return;
      setSession(nextSession);
      setScreen('quiz');
    },
    [shuffleQuestions, shuffleAnswers],
  );

  const handleStart = useCallback(() => {
    const questions = getSelectedQuestions(selectedSubs);
    if (questions.length === 0) return;
    beginSession(questions);
  }, [selectedSubs, beginSession]);

  const handleAnswer = useCallback((displayIndex) => {
    setSession((prev) => {
      if (!prev) return prev;
      const item = prev.items[prev.index];
      if (!item || item.answered) return prev;
      if (displayIndex < 0 || displayIndex >= item.options.length) return prev;

      const isCorrect = displayIndex === item.correctDisplayIndex;
      const items = prev.items.slice();
      items[prev.index] = {
        ...item,
        selectedIndex: displayIndex,
        answered: true,
        isCorrect,
      };

      return {
        ...prev,
        items,
        score: prev.score + (isCorrect ? 1 : 0),
        answeredCount: prev.answeredCount + 1,
      };
    });
  }, []);

  const handleNext = useCallback(() => {
    if (!session) return;
    const item = session.items[session.index];
    if (!item?.answered) return;

    if (session.index >= session.items.length - 1) {
      setScreen('result');
      return;
    }

    setSession((prev) => (prev ? { ...prev, index: prev.index + 1 } : prev));
  }, [session]);

  const returnToSetup = useCallback(() => {
    focusStartOnSetupRef.current = true;
    setExitDialogOpen(false);
    setSession(null);
    setScreen('setup');
  }, []);

  const handleExitClick = useCallback(() => setExitDialogOpen(true), []);
  const handleDialogClose = useCallback(() => setExitDialogOpen(false), []);

  const handleRetryAll = useCallback(() => {
    if (!session) return;
    beginSession(session.items.map((item) => item.question));
  }, [session, beginSession]);

  const handleRetryWrong = useCallback(() => {
    if (!session) return;
    const wrongQuestions = session.items
      .filter((item) => item.answered && !item.isCorrect)
      .map((item) => item.question);
    if (wrongQuestions.length > 0) beginSession(wrongQuestions);
  }, [session, beginSession]);

  useEffect(() => {
    if (screen !== 'quiz' || !session || exitDialogOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      const item = session.items[session.index];
      if (!item) return;
      const key = event.key.toLowerCase();

      if (!item.answered) {
        let optionIndex = -1;
        if (key === '1' || key === '2' || key === '3' || key === '4') {
          optionIndex = Number(key) - 1;
        } else if (key === 'a' || key === 'b' || key === 'c' || key === 'd') {
          optionIndex = ['a', 'b', 'c', 'd'].indexOf(key);
        }

        if (optionIndex >= 0 && optionIndex < item.options.length) {
          event.preventDefault();
          handleAnswer(optionIndex);
        }
        return;
      }

      if (key === 'enter') {
        const active = document.activeElement;
        // Để Enter kích hoạt bình thường nếu đang focus nút/liên kết (Thoát, đổi theme…).
        if (
          active &&
          typeof active.matches === 'function' &&
          active.matches(
            'button:not(:disabled), a[href], input:not(:disabled), select, textarea, summary',
          )
        ) {
          return;
        }
        event.preventDefault();
        handleNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [screen, session, exitDialogOpen, handleAnswer, handleNext]);

  const quizItem = screen === 'quiz' && session ? session.items[session.index] : null;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <SkipLink />
        <AppHeader
          mode={themeMode}
          onToggleTheme={() => setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          totalQuestions={totalQuestions}
          chapters={DATA.chapters.length}
        />

        <Box
          component="main"
          id="main"
          tabIndex={-1}
          sx={{
            flex: 1,
            width: '100%',
            maxWidth: 1200,
            mx: 'auto',
            px: { xs: 1.75, sm: 3, md: 4 },
            pt: { xs: 3, md: 4.5 },
            pb: { xs: 4, md: 5 },
            outline: 'none',
          }}
        >
          {screen === 'setup' && (
            <SetupView
              selectedSubs={selectedSubs}
              shuffleQuestions={shuffleQuestions}
              shuffleAnswers={shuffleAnswers}
              onToggleAll={handleToggleAll}
              onClearAll={handleClearAll}
              onToggleChapter={handleToggleChapter}
              onToggleSub={handleToggleSub}
              onChangeShuffle={handleChangeShuffle}
              onStart={handleStart}
              startButtonRef={startButtonRef}
            />
          )}

          {screen === 'quiz' && quizItem && (
            <QuizView
              item={quizItem}
              index={session.index}
              total={session.items.length}
              score={session.score}
              chapter={chapterById.get(quizItem.question.chapter)}
              subchapter={subchapterById.get(quizItem.question.subchapter)}
              questionHeadingRef={questionHeadingRef}
              onExit={handleExitClick}
              onAnswer={handleAnswer}
              onNext={handleNext}
            />
          )}

          {screen === 'result' && session && (
            <ResultView
              session={session}
              resultHeadingRef={resultHeadingRef}
              onRetryAll={handleRetryAll}
              onRetryWrong={handleRetryWrong}
              onBackToSetup={returnToSetup}
            />
          )}
        </Box>

        <AppFooter totalQuestions={totalQuestions} csvUrl={CSV_URL} reportUrl={REPORT_URL} />
        <ExitDialog open={exitDialogOpen} onClose={handleDialogClose} onConfirm={returnToSetup} />
      </Box>
    </ThemeProvider>
  );
}
