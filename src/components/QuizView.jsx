import {
  Alert,
  Box,
  Button,
  ButtonBase,
  Chip,
  LinearProgress,
  Paper,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import { LETTERS } from '../quiz-data';

const SR_ONLY = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

function Keycap({ children }) {
  return (
    <Box
      component="kbd"
      sx={{
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        fontSize: 10.5,
        fontWeight: 700,
        px: 0.6,
        py: 0.1,
        mx: 0.2,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: '5px',
        bgcolor: 'background.paper',
        color: 'text.primary',
        boxShadow: '0 1px 0 rgba(0, 0, 0, 0.06)',
        verticalAlign: 'baseline',
      }}
    >
      {children}
    </Box>
  );
}

export default function QuizView({
  item,
  index,
  total,
  score,
  chapter,
  subchapter,
  questionHeadingRef,
  onExit,
  onAnswer,
  onNext,
}) {
  const isLast = index === total - 1;
  const percent = total > 0 ? Math.round(((index + 1) / total) * 100) : 0;
  const correctOption = item.options[item.correctDisplayIndex];
  const chapterLabel = chapter
    ? `Chương ${chapter.id} · ${chapter.title}`
    : `Chương ${item.question.chapter}`;
  const subchapterLabel = subchapter
    ? `Mục ${subchapter.id} · ${subchapter.title}`
    : `Mục ${item.question.subchapter}`;

  return (
    <Box component="section" aria-labelledby="questionText" sx={{ maxWidth: 920, mx: 'auto' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        <Button
          type="button"
          variant="text"
          color="inherit"
          onClick={onExit}
          startIcon={<ArrowBackRoundedIcon />}
          sx={{
            ml: -1,
            color: 'text.secondary',
            fontSize: { xs: 13, sm: 13.5 },
            '&:hover': { color: 'text.primary', bgcolor: 'action.hover' },
          }}
        >
          Thoát
        </Button>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', fontSize: 13.5, fontWeight: 600 }}
          >
            Câu {index + 1} / {total}
          </Typography>
          <Chip
            label={`Đúng ${score}`}
            size="small"
            sx={{
              height: 26,
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              color: 'text.primary',
              fontSize: 12.5,
              '& .MuiChip-label': { px: 1.25 },
            }}
          />
        </Box>
      </Box>

      <LinearProgress
        variant="determinate"
        value={percent}
        aria-label="Tiến độ bài ôn tập"
        sx={{
          mt: 1,
          '& .MuiLinearProgress-bar': {
            background: (theme) =>
              `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          },
        }}
      />

      <Paper
        component="article"
        elevation={0}
        sx={{
          mt: 2.5,
          p: { xs: 2, sm: 3.25, md: 3.75 },
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '26px',
        }}
      >
        <Box component="header">
          <Typography
            variant="overline"
            component="p"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 10, sm: 10.5 },
              letterSpacing: '0.08em',
              fontWeight: 800,
            }}
          >
            {chapterLabel}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.9, mt: 0.5 }}>
            <Box
              aria-hidden="true"
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                bgcolor: 'secondary.main',
                mt: '5px',
                flexShrink: 0,
              }}
            />
            <Typography
              variant="caption"
              component="p"
              sx={{
                color: 'primary.main',
                fontSize: { xs: 11.5, sm: 12.5 },
                fontWeight: 600,
                lineHeight: 1.45,
              }}
            >
              {subchapterLabel}
            </Typography>
          </Box>
        </Box>

        <Typography
          ref={questionHeadingRef}
          id="questionText"
          component="h1"
          variant="h1"
          tabIndex={-1}
          sx={{
            mt: 1.5,
            fontSize: { xs: '1.5rem', sm: '1.85rem', md: '2.08rem' },
            lineHeight: 1.3,
            letterSpacing: '-0.015em',
            outline: 'none',
            '&:focus-visible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: '4px',
              borderRadius: '4px',
            },
          }}
        >
          {item.question.question}
        </Typography>

        <Box
          role="group"
          aria-labelledby="questionText"
          sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, mt: 3 }}
        >
          {item.options.map((option, optionIndex) => {
            const isCorrectOption = optionIndex === item.correctDisplayIndex;
            const isSelected = optionIndex === item.selectedIndex;
            const showCorrect = item.answered && isCorrectOption;
            const showWrong = item.answered && isSelected && !isCorrectOption;
            const muted = item.answered && !showCorrect && !showWrong;

            let srNote = '';
            if (showCorrect) srNote = isSelected ? 'Bạn chọn — đúng.' : 'Đáp án đúng.';
            else if (showWrong) srNote = 'Bạn chọn — sai.';

            return (
              <ButtonBase
                key={option.originalIndex}
                component="button"
                type="button"
                disabled={item.answered}
                onClick={() => onAnswer(optionIndex)}
                sx={{
                  position: 'relative',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: { xs: 1.25, sm: 1.75 },
                  px: { xs: 1.25, sm: 1.5 },
                  py: { xs: 1.25, sm: 1.35 },
                  textAlign: 'left',
                  borderRadius: '14px',
                  border: '1.5px solid',
                  borderColor: showCorrect ? 'success.main' : showWrong ? 'error.main' : 'divider',
                  bgcolor: showCorrect
                    ? (theme) =>
                        alpha(theme.palette.success.main, theme.palette.mode === 'dark' ? 0.14 : 0.08)
                    : showWrong
                      ? (theme) =>
                          alpha(theme.palette.error.main, theme.palette.mode === 'dark' ? 0.14 : 0.08)
                      : 'background.paper',
                  color: 'text.primary',
                  opacity: muted ? 0.52 : 1,
                  transition: (theme) =>
                    theme.transitions.create([
                      'border-color',
                      'background-color',
                      'opacity',
                      'transform',
                    ]),
                  '@media (hover: hover)': {
                    '&:hover:not(.Mui-disabled)': {
                      borderColor: 'primary.main',
                      bgcolor: (theme) =>
                        alpha(
                          theme.palette.primary.main,
                          theme.palette.mode === 'dark' ? 0.1 : 0.045,
                        ),
                      transform: 'translateY(-1px)',
                    },
                  },
                  '&.Mui-focusVisible': {
                    outline: '2px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: '2px',
                  },
                  '&.Mui-disabled': {
                    opacity: muted ? 0.52 : 1,
                    color: 'text.primary',
                    pointerEvents: 'none',
                    cursor: 'default',
                  },
                }}
              >
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '10px',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                    fontWeight: 800,
                    fontSize: 12.5,
                    border: '1.5px solid',
                    borderColor: showCorrect
                      ? 'success.main'
                      : showWrong
                        ? 'error.main'
                        : 'divider',
                    bgcolor: showCorrect
                      ? 'success.main'
                      : showWrong
                        ? 'error.main'
                        : (theme) =>
                            alpha(theme.palette.text.primary, theme.palette.mode === 'dark' ? 0.08 : 0.045),
                    color: showCorrect
                      ? 'success.contrastText'
                      : showWrong
                        ? 'error.contrastText'
                        : 'text.secondary',
                  }}
                >
                  {LETTERS[optionIndex]}
                </Box>

                <Box
                  component="span"
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    fontSize: { xs: 14, sm: 14.5 },
                    fontWeight: showCorrect || showWrong ? 600 : 500,
                    lineHeight: 1.5,
                    color: 'text.primary',
                    textWrap: 'pretty',
                  }}
                >
                  {option.text}
                </Box>

                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0,
                    color: showCorrect ? 'success.main' : showWrong ? 'error.main' : 'transparent',
                  }}
                >
                  {showCorrect ? (
                    <CheckCircleRoundedIcon sx={{ fontSize: 20 }} />
                  ) : showWrong ? (
                    <CancelRoundedIcon sx={{ fontSize: 20 }} />
                  ) : null}
                </Box>

                {srNote && (
                  <Box component="span" sx={SR_ONLY}>
                    {srNote}
                  </Box>
                )}
              </ButtonBase>
            );
          })}
        </Box>

        {item.answered && (
          <Alert
            severity={item.isCorrect ? 'success' : 'error'}
            icon={item.isCorrect ? <CheckCircleRoundedIcon /> : <ErrorOutlineRoundedIcon />}
            role="status"
            aria-live="polite"
            sx={{
              mt: 2.5,
              alignItems: 'center',
              borderRadius: '14px',
              border: '1px solid',
              borderColor: item.isCorrect
                ? (theme) => alpha(theme.palette.success.main, 0.4)
                : (theme) => alpha(theme.palette.error.main, 0.4),
              bgcolor: item.isCorrect
                ? (theme) =>
                    alpha(theme.palette.success.main, theme.palette.mode === 'dark' ? 0.13 : 0.08)
                : (theme) =>
                    alpha(theme.palette.error.main, theme.palette.mode === 'dark' ? 0.13 : 0.08),
              color: 'text.primary',
              '& .MuiAlert-icon': {
                color: item.isCorrect ? 'success.main' : 'error.main',
                alignItems: 'center',
                mr: 1.25,
              },
              '& .MuiAlert-message': { fontSize: 14, lineHeight: 1.55, py: 0.2 },
            }}
          >
            {item.isCorrect ? (
              <>
                <Box component="strong" sx={{ fontWeight: 800 }}>
                  Chính xác!
                </Box>{' '}
                Bạn chọn đúng đáp án.
              </>
            ) : (
              <>
                <Box component="strong" sx={{ fontWeight: 800 }}>
                  Chưa đúng.
                </Box>{' '}
                Đáp án đúng là {LETTERS[item.correctDisplayIndex]}. {correctOption.text}
              </>
            )}
          </Alert>
        )}

        <Box
          component="footer"
          sx={{
            mt: 3,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
            minHeight: item.answered ? 42 : { xs: 0, sm: 22 },
          }}
        >
          <Typography
            variant="caption"
            sx={{
              display: { xs: 'none', sm: 'block' },
              color: 'text.secondary',
              fontSize: 12,
              lineHeight: 1.7,
            }}
          >
            Phím tắt: <Keycap>A</Keycap>–<Keycap>D</Keycap> hoặc <Keycap>1</Keycap>–<Keycap>4</Keycap>{' '}
            để chọn{' '}
            <Box component="span" aria-hidden="true" sx={{ mx: 0.4, color: 'text.disabled' }}>
              ·
            </Box>{' '}
            <Keycap>Enter</Keycap> để tiếp tục
          </Typography>

          {item.answered && (
            <Button
              type="button"
              variant="contained"
              onClick={onNext}
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{ ml: { xs: 'auto' }, minWidth: 152, py: 1.1, px: 2.25 }}
            >
              {isLast ? 'Xem kết quả' : 'Câu tiếp theo'}
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
}
