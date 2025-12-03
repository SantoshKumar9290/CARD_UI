'use client';

import { useEffect, useState } from 'react';
import { Fab, Zoom } from '@mui/material';
import KeyboardDoubleArrowUpIcon from '@mui/icons-material/KeyboardDoubleArrowUp';

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  const toggleVisibility = () => {
    setVisible(window.scrollY > 300);
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Zoom in={visible}>
      <Fab
        onClick={scrollToTop}
        color="primary"
        size="medium"
        aria-label="scroll to top"
        sx={{
          position: 'fixed',
          bottom: 40,
          right: 30,
          zIndex: 1000,
          bgcolor: 'background.paper',
          color: 'text.primary',
          boxShadow: 3,
          '&:hover': {
            bgcolor: 'linear-gradient(145deg, #274c77, #3b6ba5)',
            color: 'common.white',
          },
        }}
      >
        <KeyboardDoubleArrowUpIcon />
      </Fab>
    </Zoom>
  );
}
