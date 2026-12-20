import {
  AppBar,
  Avatar,
  Box,
  Chip,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';

export default function AppHeader({ mode, onToggleTheme, totalQuestions, chapters }) {
  const isDark = mode === 'dark';
  const nextLabel = isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={(theme) => ({
        bgcolor: alpha(theme.palette.background.default, isDark ? 0.86 : 0.84),
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
      })}
    >
      <Toolbar
        disableGutters
        sx={{
          width: '100%',
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 1.75, sm: 3, md: 4 },
          minHeight: { xs: '64px !important', sm: '72px !important' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
          <Avatar
            variant="rounded"
            aria-hidden="true"
            sx={{
              width: 38,
              height: 38,
              borderRadius: '11px',
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              flexShrink: 0,
            }}
          >
            <MenuBookRoundedIcon sx={{ fontSize: 21 }} />
          </Avatar>
          <Box sx={{ minWidth: 0 }} aria-label="TTHCM Quiz">
            <Typography
              component="div"
              sx={{
                fontWeight: 800,
                fontSize: { xs: 16, sm: 16.5 },
                lineHeight: 1.2,
                letterSpacing: '-0.01em',
                color: 'text.primary',
              }}
            >
              TTHCM Quiz
            </Typography>
            <Typography
              component="div"
              variant="caption"
              sx={{
                display: 'block',
                color: 'text.secondary',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                fontSize: { xs: 9, sm: 9.5 },
                mt: 0.15,
                whiteSpace: 'nowrap',
              }}
            >
              Ôn tập theo chương
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1.25} alignItems="center">
          <Chip
            label={`${totalQuestions} câu · ${chapters} chương`}
            size="small"
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              height: 30,
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              color: 'text.secondary',
              fontSize: 12,
              '& .MuiChip-label': { px: 1.5 },
            }}
          />
          <Tooltip title={nextLabel} arrow>
            <IconButton
              type="button"
              onClick={onToggleTheme}
              aria-label={nextLabel}
              sx={{
                width: 40,
                height: 40,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                color: 'text.primary',
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              {isDark ? (
                <LightModeRoundedIcon sx={{ fontSize: 20 }} />
              ) : (
                <DarkModeRoundedIcon sx={{ fontSize: 20 }} />
              )}
            </IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
