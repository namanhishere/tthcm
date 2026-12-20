import { Box, Link, Stack, Typography } from '@mui/material';

export default function AppFooter({ totalQuestions, csvUrl, reportUrl }) {
  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        maxWidth: 1200,
        mx: 'auto',
        px: { xs: 1.75, sm: 3, md: 4 },
        py: 3.25,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1.5,
      }}
    >
      <Typography
        variant="caption"
        sx={{ color: 'text.secondary', fontSize: 12.5, lineHeight: 1.65 }}
      >
        Bộ câu hỏi ôn tập TTHCM{' '}
        <Box component="span" aria-hidden="true" sx={{ mx: 0.5, color: 'text.disabled' }}>
          ·
        </Box>{' '}
        {totalQuestions} câu đã lọc trùng{' '}
        <Box component="span" aria-hidden="true" sx={{ mx: 0.5, color: 'text.disabled' }}>
          ·
        </Box>{' '}
        Web tĩnh, sẵn sàng cho GitHub Pages.
      </Typography>

      <Stack direction="row" spacing={1.25} alignItems="center" flexWrap="wrap" useFlexGap>
        <Link
          href={csvUrl}
          download="questions.deduped.csv"
          underline="hover"
          sx={{ fontWeight: 600, fontSize: 12.5 }}
        >
          Tải CSV đã lọc
        </Link>
        <Box component="span" aria-hidden="true" sx={{ color: 'text.disabled', fontSize: 12.5 }}>
          ·
        </Box>
        <Link
          href={reportUrl}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          sx={{ fontWeight: 600, fontSize: 12.5 }}
        >
          Báo cáo lọc trùng
        </Link>
      </Stack>
    </Box>
  );
}
