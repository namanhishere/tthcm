import {
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  Link,
  Paper,
  Stack,
  Switch,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import {
  DATA,
  CSV_URL,
  REPORT_URL,
  allSubIds,
  countSelectedQuestions,
  describeSelection,
} from '../quiz-data';
import { FONT_DISPLAY } from '../theme';

const HERO_FACTS = [
  { label: 'Câu hỏi', value: DATA.questions.length },
  { label: 'Chương', value: DATA.chapters.length },
  { label: 'Sub-chương', value: allSubIds.length },
];

export default function SetupView({
  selectedSubs,
  shuffleQuestions,
  shuffleAnswers,
  onToggleAll,
  onClearAll,
  onToggleChapter,
  onToggleSub,
  onChangeShuffle,
  onStart,
  startButtonRef,
}) {
  const totalSelected = countSelectedQuestions(selectedSubs);
  const selectedSubCount = selectedSubs.size;
  const allSelected = selectedSubCount === allSubIds.length;
  const someSelected = selectedSubCount > 0 && !allSelected;
  const canStart = totalSelected > 0;
  const emptyTopics = Array.isArray(DATA.meta?.emptyTopics) ? DATA.meta.emptyTopics : [];
  const meta = DATA.meta ?? {};

  return (
    <Box component="section" aria-labelledby="setupTitle">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) auto' },
          gap: { xs: 3, lg: 5 },
          alignItems: 'end',
          mb: { xs: 3.25, md: 4.5 },
        }}
      >
        <Box>
          <Typography variant="overline" component="p" sx={{ color: 'primary.main' }}>
            Ôn tập Tư tưởng Hồ Chí Minh
          </Typography>
          <Typography
            id="setupTitle"
            variant="h1"
            sx={{
              mt: 1,
              maxWidth: '780px',
              fontSize: { xs: '2.35rem', sm: '3rem', md: '3.85rem' },
            }}
          >
            Chọn chương, luyện câu,{' '}
            <Box component="em" sx={{ fontStyle: 'italic', color: 'primary.main' }}>
              nhớ lâu.
            </Box>
          </Typography>
          <Typography
            sx={{
              mt: 2,
              maxWidth: '660px',
              color: 'text.secondary',
              fontSize: { xs: 14.5, md: 16.5 },
              lineHeight: 1.65,
            }}
          >
            Bộ trắc nghiệm đã lọc trùng, chia theo đúng outline môn học. Chọn chương hoặc từng
            sub-chương, bật trộn câu hỏi và đáp án để ôn linh hoạt.
          </Typography>
        </Box>

        <Box
          component="dl"
          aria-label="Thống kê bộ câu hỏi"
          sx={(theme) => ({
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            m: 0,
            p: { xs: '14px 4px', sm: '18px 8px' },
            bgcolor: alpha(theme.palette.background.paper, 0.72),
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: '22px',
            backdropFilter: 'blur(8px)',
            width: { lg: 368 },
            justifySelf: { lg: 'end' },
          })}
        >
          {HERO_FACTS.map((fact, index) => (
            <Box
              key={fact.label}
              sx={{
                textAlign: 'center',
                px: { xs: 0.5, sm: 1.5 },
                borderLeft: index > 0 ? '1px solid' : 0,
                borderColor: 'divider',
              }}
            >
              <Typography
                component="dt"
                variant="overline"
                sx={{
                  display: 'block',
                  color: 'text.secondary',
                  fontSize: { xs: 9, sm: 10.5 },
                  letterSpacing: { xs: '0.05em', sm: '0.1em' },
                }}
              >
                {fact.label}
              </Typography>
              <Typography
                component="dd"
                sx={{
                  m: 0,
                  mt: 0.25,
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 700,
                  fontSize: { xs: 23, sm: 28 },
                  lineHeight: 1.05,
                  color: 'text.primary',
                }}
              >
                {fact.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 360px' },
          gap: { xs: 2.5, lg: 3 },
          alignItems: 'start',
        }}
      >
        <Paper
          component="section"
          elevation={0}
          aria-labelledby="filterTitle"
          sx={{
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
            }}
          >
            <Box>
              <Typography variant="overline" component="p" sx={{ color: 'primary.main' }}>
                Phạm vi ôn tập
              </Typography>
              <Typography
                id="filterTitle"
                variant="h2"
                sx={{ mt: 0.75, fontSize: { xs: '1.5rem', sm: '1.75rem' } }}
              >
                Chọn chương &amp;{' '}
                <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
                  sub-chương
                </Box>
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: 12.5,
                lineHeight: 1.55,
                maxWidth: '38ch',
                textAlign: { xs: 'left', sm: 'right' },
              }}
            >
              Tick chương để chọn cả chương, hoặc tick từng sub-chương bên dưới.
            </Typography>
          </Box>

          <Box
            sx={(theme) => ({
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
              mt: 2.25,
              mb: 2,
              px: 1.5,
              py: 1,
              borderRadius: '14px',
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: alpha(theme.palette.text.primary, theme.palette.mode === 'dark' ? 0.04 : 0.025),
            })}
          >
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={(_, checked) => onToggleAll(checked)}
                />
              }
              label="Chọn tất cả"
              sx={{
                m: 0,
                '& .MuiFormControlLabel-label': {
                  fontWeight: 600,
                  fontSize: 14.5,
                  color: 'text.primary',
                },
              }}
            />
            <Typography
              component="div"
              variant="body2"
              sx={{
                display: 'flex',
                alignItems: 'center',
                color: 'text.secondary',
                fontSize: 13,
                whiteSpace: 'nowrap',
              }}
            >
              <Box component="strong" sx={{ color: 'text.primary', fontWeight: 700 }}>
                {totalSelected}
              </Box>
              <Box component="span" sx={{ ml: 0.5 }}>
                câu
              </Box>
              <Box component="span" aria-hidden="true" sx={{ mx: 1, color: 'text.disabled' }}>
                ·
              </Box>
              <Button
                type="button"
                variant="text"
                size="small"
                disabled={selectedSubCount === 0}
                onClick={onClearAll}
                sx={{
                  p: 0,
                  minWidth: 0,
                  fontSize: 'inherit',
                  fontWeight: 700,
                  lineHeight: 1.4,
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
                  '&.Mui-disabled': { color: 'text.disabled' },
                }}
              >
                Bỏ chọn
              </Button>
            </Typography>
          </Box>

          <Stack spacing={1.5}>
            {DATA.chapters.map((chapter) => {
              const picked = chapter.subchapters.filter((sub) => selectedSubs.has(sub.id));
              const selectedInChapter = picked.length;
              const chapterAll = selectedInChapter === chapter.subchapters.length;
              const chapterSome = selectedInChapter > 0 && !chapterAll;
              const selectedCountInChapter = chapter.subchapters.reduce(
                (sum, sub) => sum + (selectedSubs.has(sub.id) ? sub.count : 0),
                0,
              );
              const chapterActive = selectedCountInChapter > 0;

              return (
                <Box
                  component="article"
                  key={chapter.id}
                  sx={{
                    p: { xs: 1.5, sm: 2 },
                    borderRadius: '18px',
                    border: '1px solid',
                    borderColor: chapterActive
                      ? (theme) => alpha(theme.palette.primary.main, 0.55)
                      : 'divider',
                    bgcolor: chapterActive
                      ? (theme) =>
                          alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.08 : 0.035)
                      : 'background.paper',
                    transition: (theme) =>
                      theme.transitions.create(['border-color', 'background-color']),
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1,
                    }}
                  >
                    <FormControlLabel
                      control={
                        <Checkbox
                          size="small"
                          checked={chapterAll}
                          indeterminate={chapterSome}
                          onChange={(_, checked) => onToggleChapter(chapter, checked)}
                        />
                      }
                      label={
                        <Box component="span" sx={{ fontWeight: 700, fontSize: 14.5 }}>
                          Chương {chapter.id}
                        </Box>
                      }
                      sx={{ m: 0, '& .MuiFormControlLabel-label': { color: 'text.primary' } }}
                    />
                    <Chip
                      label={`${selectedCountInChapter}/${chapter.count} câu`}
                      size="small"
                      sx={(theme) => ({
                        height: 24,
                        fontSize: 11.5,
                        bgcolor: chapterActive
                          ? alpha(
                              theme.palette.primary.main,
                              theme.palette.mode === 'dark' ? 0.2 : 0.1,
                            )
                          : alpha(theme.palette.text.primary, 0.06),
                        color: chapterActive ? 'primary.main' : 'text.secondary',
                        '& .MuiChip-label': { px: 1.1 },
                      })}
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      mt: 0.5,
                      ml: { xs: 0.5, sm: 4.25 },
                      color: 'text.secondary',
                      fontSize: { xs: 12.5, sm: 13 },
                      lineHeight: 1.5,
                    }}
                  >
                    {chapter.title}
                  </Typography>

                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                      gap: 1,
                      mt: 1.5,
                    }}
                  >
                    {chapter.subchapters.map((sub) => {
                      const selected = selectedSubs.has(sub.id);
                      return (
                        <Box
                          key={sub.id}
                          sx={{
                            borderRadius: '12px',
                            border: '1px solid',
                            borderColor: selected
                              ? (theme) => alpha(theme.palette.primary.main, 0.62)
                              : 'divider',
                            bgcolor: selected
                              ? (theme) =>
                                  alpha(
                                    theme.palette.primary.main,
                                    theme.palette.mode === 'dark' ? 0.16 : 0.065,
                                  )
                              : 'transparent',
                            transition: (theme) =>
                              theme.transitions.create(['border-color', 'background-color']),
                            '&:hover': {
                              borderColor: (theme) => alpha(theme.palette.primary.main, 0.55),
                              bgcolor: (theme) =>
                                alpha(
                                  theme.palette.primary.main,
                                  selected
                                    ? theme.palette.mode === 'dark'
                                      ? 0.2
                                      : 0.09
                                    : theme.palette.mode === 'dark'
                                      ? 0.08
                                      : 0.035,
                                ),
                            },
                          }}
                        >
                          <FormControlLabel
                            control={
                              <Checkbox
                                size="small"
                                checked={selected}
                                onChange={(_, checked) => onToggleSub(sub.id, checked)}
                                sx={{ p: 0.75, alignSelf: 'flex-start' }}
                              />
                            }
                            label={
                              <Box
                                component="span"
                                sx={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 0.4,
                                  py: 0.5,
                                  width: '100%',
                                }}
                              >
                                <Box
                                  component="span"
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'baseline',
                                    justifyContent: 'space-between',
                                    gap: 1,
                                  }}
                                >
                                  <Box
                                    component="span"
                                    sx={{
                                      fontWeight: 800,
                                      fontSize: 13,
                                      color: selected ? 'primary.main' : 'text.primary',
                                    }}
                                  >
                                    {sub.id}
                                  </Box>
                                  <Box
                                    component="span"
                                    sx={{
                                      fontWeight: 700,
                                      fontSize: 11.5,
                                      color: selected ? 'primary.main' : 'text.secondary',
                                    }}
                                  >
                                    {sub.count} câu
                                  </Box>
                                </Box>
                                <Box
                                  component="span"
                                  sx={{
                                    fontSize: 12.5,
                                    lineHeight: 1.4,
                                    color: 'text.secondary',
                                  }}
                                >
                                  {sub.title}
                                </Box>
                              </Box>
                            }
                            sx={{
                              m: 0,
                              display: 'flex',
                              alignItems: 'flex-start',
                              width: '100%',
                              height: '100%',
                              p: 0.75,
                              borderRadius: '12px',
                              '& .MuiFormControlLabel-label': {
                                flex: 1,
                                minWidth: 0,
                                mt: '2px',
                              },
                            }}
                          />
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              );
            })}
          </Stack>

          {emptyTopics.length > 0 && (
            <Typography
              variant="caption"
              component="p"
              sx={{
                display: 'block',
                mt: 2,
                px: 0.25,
                color: 'text.secondary',
                fontSize: 12,
                lineHeight: 1.6,
              }}
            >
              Chưa có câu hỏi trong dữ liệu gốc: {emptyTopics.join(', ')}.
            </Typography>
          )}
        </Paper>

        <Paper
          component="aside"
          elevation={0}
          aria-labelledby="sessionTitle"
          sx={{
            p: { xs: 2.25, sm: 2.75 },
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: '24px',
            position: { lg: 'sticky' },
            top: { lg: 96 },
          }}
        >
          <Typography
            id="sessionTitle"
            component="h2"
            variant="overline"
            sx={{ display: 'block', m: 0, color: 'primary.main' }}
          >
            Phiên ôn tập
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 0.5 }}>
            <Typography
              component="strong"
              sx={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 700,
                fontSize: { xs: 48, sm: 52 },
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: 'text.primary',
              }}
            >
              {totalSelected}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 14, fontWeight: 500 }}>
              / {DATA.questions.length} câu
            </Typography>
          </Box>
          <Typography
            sx={{
              mt: 1,
              color: 'text.secondary',
              fontSize: 13.5,
              lineHeight: 1.5,
              minHeight: 20,
            }}
          >
            {describeSelection(selectedSubs)}
          </Typography>

          <Divider sx={{ my: 2.25 }} />

          <Stack spacing={1.75}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box>
                <Typography component="div" sx={{ fontWeight: 700, fontSize: 14.5, lineHeight: 1.35 }}>
                  Trộn câu hỏi
                </Typography>
                <Typography
                  component="div"
                  variant="body2"
                  sx={{ color: 'text.secondary', fontSize: 12.5, mt: 0.25 }}
                >
                  Đảo thứ tự câu mỗi lần bắt đầu
                </Typography>
              </Box>
              <Switch
                checked={shuffleQuestions}
                onChange={(_, checked) => onChangeShuffle('questions', checked)}
                slotProps={{ input: { 'aria-label': 'Trộn câu hỏi' } }}
              />
            </Box>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box>
                <Typography component="div" sx={{ fontWeight: 700, fontSize: 14.5, lineHeight: 1.35 }}>
                  Trộn đáp án
                </Typography>
                <Typography
                  component="div"
                  variant="body2"
                  sx={{ color: 'text.secondary', fontSize: 12.5, mt: 0.25 }}
                >
                  Đảo vị trí A–D của các lựa chọn
                </Typography>
              </Box>
              <Switch
                checked={shuffleAnswers}
                onChange={(_, checked) => onChangeShuffle('answers', checked)}
                slotProps={{ input: { 'aria-label': 'Trộn đáp án' } }}
              />
            </Box>
          </Stack>

          <Divider sx={{ my: 2.25 }} />

          <Button
            ref={startButtonRef}
            type="button"
            variant="contained"
            size="large"
            fullWidth
            disabled={!canStart}
            onClick={onStart}
            aria-describedby="startHint"
            startIcon={<PlayArrowRoundedIcon />}
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              py: 1.45,
              px: 2.25,
              fontSize: 15,
              ...(canStart
                ? {
                    color: 'primary.contrastText',
                    background: (theme) =>
                      `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                    boxShadow: (theme) =>
                      `0 12px 24px -12px ${alpha(theme.palette.primary.main, 0.8)}`,
                    '&:hover': {
                      color: 'primary.contrastText',
                      background: (theme) =>
                        `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                      filter: 'brightness(0.94)',
                      boxShadow: (theme) =>
                        `0 12px 24px -12px ${alpha(theme.palette.primary.main, 0.8)}`,
                    },
                  }
                : {}),
            }}
          >
            <Box
              component="span"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.25,
              }}
            >
              <Box component="span">Bắt đầu ôn tập</Box>
              <Box
                component="span"
                sx={{
                  px: 1.1,
                  py: 0.15,
                  borderRadius: '999px',
                  bgcolor: (theme) => alpha(theme.palette.primary.contrastText, 0.18),
                  fontSize: 12.5,
                  fontWeight: 700,
                  lineHeight: 1.5,
                }}
              >
                {totalSelected} câu
              </Box>
            </Box>
          </Button>
          <Typography
            id="startHint"
            role="status"
            aria-live="polite"
            variant="caption"
            component="p"
            sx={{
              mt: 1.25,
              mb: 0,
              color: 'text.secondary',
              textAlign: 'center',
              fontSize: 12.5,
              lineHeight: 1.5,
            }}
          >
            {totalSelected === 0
              ? 'Chọn ít nhất một sub-chương để bắt đầu.'
              : `Sẵn sàng với ${totalSelected} câu hỏi.`}
          </Typography>

          <Divider sx={{ my: 2.25 }} />

          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
            <CheckCircleRoundedIcon sx={{ fontSize: 20, color: 'success.main', mt: 0.15, flexShrink: 0 }} />
            <Typography
              variant="caption"
              component="div"
              sx={{ color: 'text.secondary', fontSize: 12, lineHeight: 1.6 }}
            >
              <Box component="strong" sx={{ color: 'text.primary', fontWeight: 700 }}>
                Đã lọc trùng {meta.totalSource} → {meta.totalUnique} câu.
              </Box>{' '}
              Bỏ {meta.removedDuplicates} dòng trùng trong {meta.duplicateGroups} nhóm; giữ bản đầy đủ,
              sửa lỗi gõ rõ ràng.{' '}
              <Link
                href={REPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                sx={{ fontWeight: 600, fontSize: 'inherit' }}
              >
                Xem báo cáo
              </Link>
              {' · '}
              <Link
                href={CSV_URL}
                download="questions.deduped.csv"
                underline="hover"
                sx={{ fontWeight: 600, fontSize: 'inherit' }}
              >
                Tải CSV
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
