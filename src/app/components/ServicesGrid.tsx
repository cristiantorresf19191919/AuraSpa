'use client';

import { memo } from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import ServiceCard, { Service } from './ServiceCard';

interface ServicesGridProps {
  services: Service[];
  title: string;
  variant?: 'default' | 'featured';
  delay?: number;
}

const ServicesGrid = memo(function ServicesGrid({
  services,
  title,
  variant = 'default',
  delay = 0.6,
}: ServicesGridProps) {
  if (services.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
    >
      <Box sx={{ mb: 6 }}>
        <Typography
          variant="h4"
          sx={{
            color: 'rgba(255, 255, 255, 0.95)',
            fontWeight: 700,
            mb: 3,
            textAlign: 'center',
            fontSize: { xs: '1.5rem', sm: '2rem' },
          }}
        >
          {variant === 'featured' && '⭐ '}
          {title}
        </Typography>
        
        <Grid container spacing={3}>
          {services.map((service) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={service.id}>
              <ServiceCard service={service} variant={variant} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </motion.div>
  );
});

export default ServicesGrid;


