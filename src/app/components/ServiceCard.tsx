'use client';

import { memo } from 'react';
import { Card, CardContent, Box, Typography, Chip } from '@mui/material';
import {
  Spa as SpaIcon,
  AccessTime as TimeIcon,
  Star as StarIcon,
  TrendingUp as TrendingIcon,
} from '@mui/icons-material';

export interface Service {
  id: number;
  name: string;
  description: string;
  duration: string;
  price: string;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  trending: boolean;
  featured: boolean;
}

interface ServiceCardProps {
  service: Service;
  variant?: 'default' | 'featured';
}

const ServiceCard = memo(function ServiceCard({ service, variant = 'default' }: ServiceCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '20px',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <SpaIcon sx={{ color: 'rgba(139, 92, 246, 0.8)', mr: 1 }} />
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontWeight: 600,
              flex: 1,
            }}
          >
            {service.name}
          </Typography>
          {variant === 'featured' ? (
            <Chip
              label="Featured"
              size="small"
              sx={{
                backgroundColor: 'rgba(255, 193, 7, 0.2)',
                color: 'rgba(255, 193, 7, 0.9)',
                fontSize: '0.7rem',
              }}
            />
          ) : service.trending ? (
            <TrendingIcon sx={{ color: 'rgba(255, 193, 7, 0.8)', fontSize: '1.2rem' }} />
          ) : null}
        </Box>
        
        <Typography
          variant="body2"
          sx={{
            color: 'rgba(255, 255, 255, 0.8)',
            mb: 2,
            lineHeight: 1.5,
          }}
        >
          {service.description}
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <StarIcon sx={{ color: 'rgba(255, 193, 7, 0.8)', fontSize: '1.2rem', mr: 0.5 }} />
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 600 }}
            >
              {service.rating}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255, 255, 255, 0.6)', ml: 1 }}
            >
              ({service.reviews})
            </Typography>
          </Box>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(139, 92, 246, 0.9)',
              fontWeight: 700,
            }}
          >
            {service.price}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <TimeIcon sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '1rem', mr: 0.5 }} />
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255, 255, 255, 0.7)' }}
            >
              {service.duration}
            </Typography>
          </Box>
          <Chip
            label={service.category}
            size="small"
            sx={{
              backgroundColor: 'rgba(139, 92, 246, 0.2)',
              color: 'rgba(139, 92, 246, 0.9)',
              fontSize: '0.7rem',
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
});

export default ServiceCard;


