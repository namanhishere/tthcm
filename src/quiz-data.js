import data from '../data/questions.json';
import csvUrl from '../data/questions.deduped.csv?url';
import reportUrl from '../dedupe-report.md?url';

export const DATA = data;
export const CSV_URL = csvUrl;
export const REPORT_URL = reportUrl;
export const LETTERS = ['A', 'B', 'C', 'D'];
export const STORAGE_KEY = 'tthcm-quiz-settings-v1';

export const chapterById = new Map(DATA.chapters.map((chapter) => [chapter.id, chapter]));

export const subchapterById = new Map();
DATA.chapters.forEach((chapter) => {
  chapter.subchapters.forEach((sub) => {
    subchapterById.set(sub.id, {
      ...sub,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
    });
  });
});

export const allSubIds = Array.from(subchapterById.keys());
export const totalQuestions = DATA.questions.length;

function getDefaultTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function loadSettings() {
  const fallback = {
    selectedSubs: new Set(allSubIds),
    shuffleQuestions: true,
    shuffleAnswers: true,
    theme: getDefaultTheme(),
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;

    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object') return fallback;

    let selectedSubs = fallback.selectedSubs;
    if (Array.isArray(saved.selectedSubs)) {
      const valid = saved.selectedSubs.filter(
        (id) => typeof id === 'string' && subchapterById.has(id),
      );
      if (saved.selectedSubs.length === 0 || valid.length > 0) {
        selectedSubs = new Set(valid);
      }
    }

    return {
      selectedSubs,
      shuffleQuestions:
        typeof saved.shuffleQuestions === 'boolean' ? saved.shuffleQuestions : true,
      shuffleAnswers:
        typeof saved.shuffleAnswers === 'boolean' ? saved.shuffleAnswers : true,
      theme: saved.theme === 'dark' || saved.theme === 'light' ? saved.theme : fallback.theme,
    };
  } catch {
    // localStorage có thể bị chặn (chế độ riêng tư) — dùng mặc định.
    return fallback;
  }
}

export function saveSettings({ selectedSubs, shuffleQuestions, shuffleAnswers, theme }) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        selectedSubs: Array.from(selectedSubs),
        shuffleQuestions,
        shuffleAnswers,
        theme,
      }),
    );
  } catch {
    // Không có localStorage thì vẫn dùng bình thường trong phiên hiện tại.
  }
}

export function shuffleCopy(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function countSelectedQuestions(selectedSubs) {
  let count = 0;
  subchapterById.forEach((sub, id) => {
    if (selectedSubs.has(id)) count += sub.count;
  });
  return count;
}

export function getSelectedQuestions(selectedSubs) {
  return DATA.questions.filter((question) => selectedSubs.has(question.subchapter));
}

export function describeSelection(selectedSubs) {
  if (selectedSubs.size === 0) return 'Chưa chọn sub-chương nào.';
  if (selectedSubs.size === allSubIds.length) return 'Tất cả chương & sub-chương';

  const parts = [];
  DATA.chapters.forEach((chapter) => {
    const picked = chapter.subchapters.filter((sub) => selectedSubs.has(sub.id));
    if (picked.length === 0) return;
    if (picked.length === chapter.subchapters.length) {
      parts.push(`Chương ${chapter.id}`);
    } else {
      picked.forEach((sub) => parts.push(sub.id));
    }
  });

  if (parts.length <= 4) return parts.join(', ');
  return `${parts.slice(0, 4).join(', ')} và ${parts.length - 4} mục khác`;
}

export function createQuizSession(questions, { shuffleQuestions, shuffleAnswers }) {
  if (!Array.isArray(questions) || questions.length === 0) return null;

  const ordered = shuffleQuestions ? shuffleCopy(questions) : questions.slice();
  const items = ordered.map((question) => {
    const baseOptions = question.options.map((text, originalIndex) => ({
      text,
      originalIndex,
      isCorrect: originalIndex === question.answer,
    }));
    const options = shuffleAnswers ? shuffleCopy(baseOptions) : baseOptions;
    return {
      question,
      options,
      correctDisplayIndex: options.findIndex((option) => option.isCorrect),
      selectedIndex: null,
      answered: false,
      isCorrect: false,
    };
  });

  return {
    items,
    index: 0,
    score: 0,
    answeredCount: 0,
  };
}

export function summarizeResult(session) {
  const total = session.items.length;
  const correct = session.items.filter((item) => item.isCorrect).length;
  const wrong = total - correct;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  let title = 'Cần ôn thêm!';
  let message = `Bạn đúng ${correct}/${total} câu. Mở từng câu sai bên dưới, ghi nhớ đáp án đúng rồi làm lại nhé.`;

  if (percent === 100) {
    title = 'Xuất sắc!';
    message = `Bạn trả lời đúng toàn bộ ${total} câu. Thử làm lại với thứ tự đảo để kiểm tra độ chắc nhé.`;
  } else if (percent >= 80) {
    title = 'Rất tốt!';
    message = `Bạn đúng ${correct}/${total} câu. Xem lại ${wrong} câu sai bên dưới để trọn vẹn hơn.`;
  } else if (percent >= 50) {
    title = 'Khá tốt!';
    message = `Bạn đúng ${correct}/${total} câu. Ôn lại ${wrong} câu sai rồi thử lại để chắc hơn nhé.`;
  }

  return {
    total,
    correct,
    wrong,
    percent,
    title,
    message,
    tone: percent >= 80 ? 'success' : percent >= 50 ? 'secondary' : 'error',
  };
}
