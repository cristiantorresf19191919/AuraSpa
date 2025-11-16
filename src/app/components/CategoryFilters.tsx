'use client';

import { memo, useState } from 'react';
import { Box, Typography, Button, Stack, Chip, IconButton } from '@mui/material';
import { FilterList as FilterIcon, Clear as ClearIcon } from '@mui/icons-material';

interface CategoryFiltersProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onClearFilters: () => void;
}

const CategoryFilters = memo(function CategoryFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  onClearFilters,
}: CategoryFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography
          variant="h6"
          sx={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontWeight: 600,
          }}
        >
          Categories
        </Typography>
        <IconButton
          onClick={() => setShowFilters(!showFilters)}
          sx={{ color: 'rgba(255, 255, 255, 0.7)' }}
        >
          <FilterIcon />
        </IconButton>
      </Box>

      {showFilters && (
        <Box sx={{ mb: 3 }}>
          <Button
            onClick={onClearFilters}
            startIcon={<ClearIcon />}
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              textTransform: 'none',
              fontSize: '0.9rem',
            }}
          >
            Clear Filters
          </Button>
        </Box>
      )}

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {categories.map((category) => (
          <Chip
            key={category}
            label={category}
            onClick={() => onCategoryChange(category)}
            sx={{
              backgroundColor: selectedCategory === category 
                ? 'rgba(139, 92, 246, 0.85)' 
                : 'rgba(255, 255, 255, 0.15)',
              color: selectedCategory === category 
                ? 'rgba(255, 255, 255, 0.98)' 
                : 'rgba(255, 255, 255, 0.92)',
              border: selectedCategory === category 
                ? '1.5px solid rgba(139, 92, 246, 0.9)' 
                : '1.5px solid rgba(255, 255, 255, 0.3)',
              fontWeight: 600,
              fontSize: '0.9rem',
              height: '38px',
              paddingX: '12px',
              backdropFilter: 'blur(10px)',
              textShadow: selectedCategory === category 
                ? '0 1px 3px rgba(0, 0, 0, 0.4)' 
                : '0 1px 2px rgba(0, 0, 0, 0.3)',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                backgroundColor: selectedCategory === category 
                  ? 'rgba(139, 92, 246, 0.95)' 
                  : 'rgba(255, 255, 255, 0.25)',
                borderColor: selectedCategory === category 
                  ? 'rgba(139, 92, 246, 1)' 
                  : 'rgba(255, 255, 255, 0.4)',
                transform: 'translateY(-2px) scale(1.02)',
                boxShadow: selectedCategory === category
                  ? '0 4px 12px rgba(139, 92, 246, 0.4)'
                  : '0 4px 8px rgba(0, 0, 0, 0.2)',
              },
            }}
          />
        ))}
      </Stack>
    </Box>
  );
});

export default CategoryFilters;

