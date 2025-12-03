import React from 'react';
import { Box, Typography, Tooltip, tooltipClasses } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import { styled } from '@mui/material/styles';
import type { TooltipProps } from '@mui/material/Tooltip';

const CustomTooltip = styled(
  ({ className, ...props }: TooltipProps) => (
    <Tooltip {...props} classes={{ popper: className }} />
  )
)(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: '#ffffff',
    color: '#d32f2f',
    boxShadow: '0px 2px 8px rgba(0,0,0,0.15)',
    fontSize: 13,
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: '#ffffff',
  },
}));

const EditIndexDeleteLabel: React.FC = () => {
  return (
    <Box display="flex" justifyContent="flex-end" alignItems="center" pr={3.5}>
      <CustomTooltip
        title="This request will be automatically deleted after DR's e-sign. Please proceed to generate the document."
        arrow
      >
        <InfoIcon color="error" sx={{ mr: 0.5, cursor: 'pointer' }} />
      </CustomTooltip>
      <Typography color="error" variant="body1">
        Delete Request
      </Typography>
    </Box>
  );
};

export default EditIndexDeleteLabel;
