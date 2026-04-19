import { Chip } from '@mui/material';

const STATUS_COLORS = {
  active: 'success',
  published: 'success',
  scheduled: 'info',
  draft: 'warning',
  completed: 'default',
  paused: 'default',
};

export const StatusChip = ({ status, ...rest }) => (
  <Chip
    label={status}
    color={STATUS_COLORS[status] ?? 'default'}
    size="small"
    {...rest}
  />
);
