import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { LETTERS, summarizeResult } from '../quiz-data';
import { FONT_DISPLAY } from '../theme';

export default function ResultView({
  session,
  resultHeadingRef,
  onRetryAll,
  onRetryWrong,
  onBackToSetup,
}) {
  const theme = useTheme();
  const summary = summarizeResult(session);
  const ringColor = theme.palette[summary.tone].main;
  const ringTrack = alpha(theme.palette.text.primary, 0.1);
  const stats = [
    { label: 'Đúng', value: summary.correct, color: 'success.main' },
    { label: 'Sai', value: summary.wrong, color: 'error.main' },
    { label: 'Tổng câu', value: summary.total, color: 'text.primary' },
  ];

  return (
    <Box component="section" aria-labelledby="resultTitle" sx={{ maxWidth: 940, mx: 'auto' }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3.5, md: 4 },
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '28px',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'auto minmax(0, 1fr)' },
            gap: { xs: 2.75, sm: 4 },
            alignItems: 'center',
          }}
        >
          <Box
            role="img"
            aria-label={`Tỷ lệ đúng ${summary.percent}%`}
            sx={{
              width: { xs: 136, sm: 154 },
              height: { xs: 136, sm: 154 },
              borderRadius: '50%',
              mx: { xs: 'auto', sm: 0 },
              flexShrink: 0,
              background: `conic-gradient(${ringColor} ${summary.percent * 3.6}deg, ${ringTrack} 0deg)`,
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Box
              sx={{
                width: 'calc(100% - 16px)',
                height: 'calc(100% - 16px)',
                borderRadius: '50%',
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography
                component="strong"
                sx={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 700,
                  fontSize: { xs: 32, sm: 36 },
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                }}
              >
                {summary.percent}%
              </Typography>
              <Typography
                variant="caption"
                sx={{ mt: 0.5, color: 'text.secondary', fontSize: 11.5 }}
              >
                {summary.correct}/{summary.total} câu
              </Typography>
            </Box>
          </Box>

          <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography variant="overline" component="p" sx={{ color: 'primary.main' }}>
              Kết quả ôn tập
            </Typography>
            <Typography
              ref={resultHeadingRef}
              id="resultTitle"
              component="h1"
              variant="h1"
              tabIndex={-1}
              sx={{
                mt: 0.75,
                fontSize: { xs: '2.1rem', sm: '2.5rem' },
                lineHeight: 1.15,
                outline: 'none',
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: '4px',
                  borderRadius: '4px',
                },
              }}
            >
              {summary.title}
            </Typography>
            <Typography
              sx={{
                mt: 1.25,
                color: 'text.secondary',
                fontSize: { xs: 14, sm: 14.5 },
                lineHeight: 1.65,
                maxWidth: '560px',
                mx: { xs: 'auto', sm: 0 },
              }}
            >
              {summary.message}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1.25,
                mt: 2.75,
                justifyContent: { xs: 'center', sm: 'flex-start' },
              }}
            >
              <Button
                type="button"
                variant="contained"
                onClick={onRetryAll}
                startIcon={<ReplayRoundedIcon />}
                sx={{ px: 2.25, py: 1.1 }}
              >
                Làm lại đề này
              </Button>
              {summary.wrong > 0 && (
                <Button
                  type="button"
                  variant="outlined"
                  color="inherit"
                  onClick={onRetryWrong}
                  startIcon={<TrackChangesRoundedIcon />}
                  sx={{
                    px: 2.25,
                    py: 1.1,
                    borderColor: 'divider',
                    color: 'text.primary',
                    bgcolor: 'background.paper',
                    '&:hover': { borderColor: 'text.secondary', bgcolor: 'action.hover' },
                  }}
                >
                  Làm lại câu sai ({summary.wrong})
                </Button>
              )}
              <Button
                type="button"
                variant="text"
                color="inherit"
                onClick={onBackToSetup}
                sx={{
                  px: 1.75,
                  py: 1.1,
                  color: 'text.secondary',
                  '&:hover': { color: 'text.primary', bgcolor: 'action.hover' },
                }}
              >
                Chọn chương khác
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>

      <Box
        aria-label="Thống kê kết quả"
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: { xs: 1, sm: 1.5 },
          mt: 2.5,
        }}
      >
        {stats.map((stat) => (
          <Paper
            key={stat.label}
            elevation={0}
            sx={{
              p: { xs: 1.5, sm: 2 },
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: '16px',
            }}
          >
            <Typography
              component="div"
              variant="overline"
              sx={{
                color: 'text.secondary',
                fontSize: { xs: 9.5, sm: 10.5 },
                letterSpacing: '0.08em',
              }}
            >
              {stat.label}
            </Typography>
            <Typography
              component="div"
              sx={{
                mt: 0.5,
                fontFamily: FONT_DISPLAY,
                fontWeight: 700,
                fontSize: { xs: 24, sm: 28 },
                lineHeight: 1,
                color: stat.color,
              }}
            >
              {stat.value}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Paper
        component="section"
        elevation={0}
        aria-labelledby="reviewTitle"
        sx={{
          mt: 2.5,
          p: { xs: 2, sm: 2.75 },
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '24px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 1.5,
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="overline" component="p" sx={{ color: 'primary.main' }}>
              Ôn lại
            </Typography>
            <Typography
              id="reviewTitle"
              variant="h2"
              sx={{ mt: 0.75, fontSize: { xs: '1.5rem', sm: '1.75rem' } }}
            >
              Các câu trả lời sai
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: 12.5 }}>
            {summary.wrong === 0
              ? 'Tuyệt vời, không có câu nào cần xem lại.'
              : 'Mở từng câu để xem đáp án đúng.'}
          </Typography>
        </Box>

        {summary.wrong === 0 ? (
          <Alert
            severity="success"
            icon={<CheckCircleRoundedIcon />}
            sx={(t) => ({
              borderRadius: '14px',
              border: '1px solid',
              borderColor: alpha(t.palette.success.main, 0.4),
              bgcolor: alpha(t.palette.success.main, t.palette.mode === 'dark' ? 0.13 : 0.08),
              color: 'text.primary',
              '& .MuiAlert-icon': { color: 'success.main', alignItems: 'center' },
              '& .MuiAlert-message': { fontSize: 14, lineHeight: 1.55 },
            })}
          >
            Không có câu sai — bạn đã trả lời đúng tất cả!
          </Alert>
        ) : (
          <Stack spacing={1.25}>
            {session.items.map((item, itemIndex) => {
              if (item.isCorrect) return null;

              const question = item.question;
              const position = itemIndex + 1;
              const headerId = `review-header-${question.id}`;
              const bodyId = `review-body-${question.id}`;

              return (
                <Accordion key={question.id} disableGutters elevation={0} sx={{ m: 0 }}>
                  <AccordionSummary
                    expandIcon={<ExpandMoreRoundedIcon />}
                    aria-controls={bodyId}
                    id={headerId}
                    sx={{
                      px: { xs: 1.5, sm: 2 },
                      '& .MuiAccordionSummary-expandIconWrapper': { color: 'text.secondary' },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: { xs: 1.25, sm: 1.5 },
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <Avatar
                        sx={(t) => ({
                          width: 28,
                          height: 28,
                          bgcolor: alpha(t.palette.error.main, 0.12),
                          color: 'error.main',
                          border: '1px solid',
                          borderColor: alpha(t.palette.error.main, 0.3),
                        })}
                      >
                        <CloseRoundedIcon sx={{ fontSize: 16 }} />
                      </Avatar>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          component="div"
                          variant="caption"
                          sx={{
                            display: 'block',
                            color: 'text.secondary',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            fontSize: 10.5,
                            lineHeight: 1.4,
                          }}
                        >
                          Câu {position} · Mục {question.subchapter}
                        </Typography>
                        <Typography
                          component="div"
                          sx={{
                            mt: 0.25,
                            fontSize: { xs: 13.5, sm: 14 },
                            fontWeight: 600,
                            lineHeight: 1.45,
                            color: 'text.primary',
                          }}
                        >
                          {question.question}
                        </Typography>
                      </Box>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{ px: { xs: 1.5, sm: 2 }, pt: 0, pb: { xs: 1.5, sm: 2 } }}
                  >
                    <Divider sx={{ mb: 1.5 }} />
                    <Stack spacing={1}>
                      {item.options.map((option, optionIndex) => {
                        const isCorrectOption = optionIndex === item.correctDisplayIndex;
                        const isWrongSelected =
                          optionIndex === item.selectedIndex && !isCorrectOption;
                        if (!isCorrectOption && !isWrongSelected) return null;

                        return (
                          <Box
                            key={option.originalIndex}
                            sx={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: 1.25,
                              p: { xs: 1, sm: 1.25 },
                              borderRadius: '12px',
                              border: '1px solid',
                              borderColor: isCorrectOption
                                ? (t) => alpha(t.palette.success.main, 0.42)
                                : (t) => alpha(t.palette.error.main, 0.42),
                              bgcolor: isCorrectOption
                                ? (t) =>
                                    alpha(
                                      t.palette.success.main,
                                      t.palette.mode === 'dark' ? 0.12 : 0.07,
                                    )
                                : (t) =>
                                    alpha(
                                      t.palette.error.main,
                                      t.palette.mode === 'dark' ? 0.12 : 0.07,
                                    ),
                            }}
                          >
                            <Box
                              component="span"
                              aria-hidden="true"
                              sx={{
                                width: 28,
                                height: 28,
                                borderRadius: '8px',
                                display: 'grid',
                                placeItems: 'center',
                                flexShrink: 0,
                                fontWeight: 800,
                                fontSize: 12,
                                bgcolor: isCorrectOption ? 'success.main' : 'error.main',
                                color: isCorrectOption
                                  ? 'success.contrastText'
                                  : 'error.contrastText',
                              }}
                            >
                              {LETTERS[optionIndex]}
                            </Box>
                            <Typography
                              component="span"
                              sx={{
                                flex: 1,
                                minWidth: '40%',
                                fontSize: 13.5,
                                fontWeight: isCorrectOption ? 600 : 500,
                                lineHeight: 1.45,
                                color: 'text.primary',
                              }}
                            >
                              {option.text}
                            </Typography>
                            <Chip
                              label={isCorrectOption ? 'Đáp án đúng' : 'Bạn chọn'}
                              size="small"
                              sx={{
                                ml: 'auto',
                                flexShrink: 0,
                                height: 22,
                                fontSize: 10.5,
                                bgcolor: isCorrectOption ? 'success.main' : 'error.main',
                                color: isCorrectOption
                                  ? 'success.contrastText'
                                  : 'error.contrastText',
                                '& .MuiChip-label': { px: 1 },
                              }}
                            />
                          </Box>
                        );
                      })}
                    </Stack>
                  </AccordionDetails>
                </Accordion>
              );
            })}
          </Stack>
        )}
      </Paper>
    </Box>
  );
}
