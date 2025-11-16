'use client';

import { memo } from 'react';
import { TextField, InputAdornment, IconButton, Box } from '@mui/material';
import { Search as SearchIcon, Clear as ClearIcon } from '@mui/icons-material';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

const SearchBar = memo(function SearchBar({ searchTerm, onSearchChange }: SearchBarProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <TextField
        fullWidth
        placeholder="Search for massage services..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ 
                color: 'rgba(255, 255, 255, 0.95)'
              }} />
            </InputAdornment>
          ),
          endAdornment: searchTerm && (
            <InputAdornment position="end">
              <IconButton
                onClick={() => onSearchChange('')}
                size="small"
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.95)',
                  '&:hover': {
                    color: 'rgba(255, 255, 255, 1)',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)'
                  }
                }}
              >
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '16px',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(12px) saturate(150%)',
            WebkitBackdropFilter: 'blur(12px) saturate(150%)',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
            fontSize: '1.1rem',
            transition: 'border-color 0.2s ease, background-color 0.2s ease',
            '& fieldset': {
              border: 'none',
            },
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              borderColor: 'rgba(255, 255, 255, 0.5)',
            },
            '&.Mui-focused': {
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              borderColor: 'rgba(139, 92, 246, 0.8)',
              borderWidth: '2px',
              boxShadow: '0 0 0 2px rgba(139, 92, 246, 0.15)',
            },
          },
          '& .MuiInputBase-input': {
            color: 'rgba(255, 255, 255, 0.98)',
            fontWeight: 500,
            '&::placeholder': {
              color: 'rgba(255, 255, 255, 0.85)',
              opacity: 1,
              fontWeight: 500,
              fontSize: '1rem',
            },
          },
        }}
      />
    </Box>
  );
});

export default SearchBar;

