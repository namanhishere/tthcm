import {
  Avatar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import { FONT_DISPLAY } from '../theme';

export default function ExitDialog({ open, onClose, onConfirm }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby="exitTitle"
      aria-describedby="exitDescription"
      slotProps={{
        paper: {
          sx: {
            borderRadius: '22px',
            m: { xs: 2, sm: 3 },
            p: { xs: 0.5, sm: 1 },
          },
        },
      }}
    >
      <DialogContent sx={{ textAlign: 'center', pt: { xs: 3, sm: 3.5 }, px: { xs: 2.5, sm: 3.5 } }}>
        <Avatar
          aria-hidden="true"
          sx={(theme) => ({
            width: 56,
            height: 56,
            mx: 'auto',
            mb: 2,
            bgcolor: alpha(theme.palette.primary.main, 0.12),
            color: 'primary.main',
            border: '1px solid',
            borderColor: alpha(theme.palette.primary.main, 0.28),
          })}
        >
          <ErrorOutlineRoundedIcon sx={{ fontSize: 28 }} />
        </Avatar>
        <DialogTitle
          id="exitTitle"
          sx={{
            p: 0,
            fontFamily: FONT_DISPLAY,
            fontWeight: 700,
            fontSize: { xs: 25, sm: 28 },
            letterSpacing: '-0.015em',
            color: 'text.primary',
          }}
        >
          Thoát bài ôn tập?
        </DialogTitle>
        <DialogContentText
          id="exitDescription"
          sx={{ mt: 1.5, color: 'text.secondary', fontSize: 14.5, lineHeight: 1.6 }}
        >
          Tiến độ bài đang làm sẽ không được lưu. Bạn có thể bắt đầu lại bất cứ lúc nào.
        </DialogContentText>
      </DialogContent>

      <DialogActions
        sx={{
          px: { xs: 2.5, sm: 3.5 },
          pb: { xs: 2.5, sm: 3.25 },
          pt: 0.5,
          gap: 1,
          flexDirection: { xs: 'column', sm: 'row' },
          '& > :not(style)': { m: 0 },
        }}
      >
        <Button
          type="button"
          onClick={onClose}
          variant="outlined"
          color="inherit"
          fullWidth
          autoFocus
          sx={{
            py: 1.1,
            borderColor: 'divider',
            color: 'text.primary',
            bgcolor: 'background.paper',
            '&:hover': { bgcolor: 'action.hover', borderColor: 'text.secondary' },
          }}
        >
          Ở lại làm tiếp
        </Button>
        <Button
          type="button"
          onClick={onConfirm}
          variant="contained"
          color="error"
          fullWidth
          sx={{ py: 1.1 }}
        >
          Thoát
        </Button>
      </DialogActions>
    </Dialog>
  );
}
