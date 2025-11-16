'use client';

import { memo } from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const HeaderSection = memo(function HeaderSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <Box sx={{ textAlign: 'center', mb: { xs: 2, sm: 3, md: 4 } }}>
        <Typography
          variant="h1"
          sx={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F3F4F6 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 800,
            fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
            textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
            letterSpacing: '-0.02em',
            mb: 2,
            lineHeight: 1.1,
          }}
        >
          Welcome to AuraSpa
        </Typography>

        <Typography
          variant="h5"
          sx={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontWeight: 500,
            fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.5rem' },
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
            letterSpacing: '0.3px',
            mb: 4,
            maxWidth: '700px',
            mx: 'auto',
            lineHeight: 1.6,
          }}
        >
          Discover premium wellness and massage therapy services. Find the perfect treatment for your needs.
        </Typography>
      </Box>
    </motion.div>
  );
});

export default HeaderSection;


