'use client';

import { memo } from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import BeautifulCardEnhanced from '@/components/BeautifulCardEnhanced';
import SearchBar from './SearchBar';
import CategoryFilters from './CategoryFilters';

interface SearchCardProps {
  searchTerm: string;
  selectedCategory: string;
  categories: string[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: string) => void;
  onClearFilters: () => void;
  resultCount: number;
}

const SearchCard = memo(function SearchCard({
  searchTerm,
  selectedCategory,
  categories,
  onSearchChange,
  onCategoryChange,
  onClearFilters,
  resultCount,
}: SearchCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <BeautifulCardEnhanced variant="glass" size="lg" sx={{ mb: 6 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontWeight: 700,
              mb: 1,
              fontSize: { xs: '1.5rem', sm: '2rem' },
            }}
          >
            Find Your Perfect Service
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1.1rem',
            }}
          >
            Search from our curated collection of premium wellness services
          </Typography>
        </Box>

        <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />

        <CategoryFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
          onClearFilters={onClearFilters}
        />

        {/* Search Results Summary */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '0.9rem',
            }}
          >
            {resultCount} service{resultCount !== 1 ? 's' : ''} found
            {searchTerm && ` for "${searchTerm}"`}
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </Typography>
        </Box>
      </BeautifulCardEnhanced>
    </motion.div>
  );
});

export default SearchCard;


