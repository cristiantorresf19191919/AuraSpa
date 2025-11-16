'use client';

import { useState, useMemo, useCallback } from 'react';
import { Box, Container } from '@mui/material';
import OnboardingVideoBackground from '@/components/OnboardingVideoBackground';
import HeaderSection from './HeaderSection';
import SearchCard from './SearchCard';
import ServicesGrid from './ServicesGrid';
import { Service } from './ServiceCard';

// Enhanced mock service data with more details
const mockServices: Service[] = [
  {
    id: 1,
    name: 'Swedish Massage',
    description: 'Classic relaxation massage with long, flowing strokes to reduce muscle tension and promote deep relaxation.',
    duration: '60 min',
    price: '$80',
    category: 'Relaxation',
    rating: 4.8,
    reviews: 124,
    image: '/images/swedish-massage.jpg',
    trending: true,
    featured: true,
  },
  {
    id: 2,
    name: 'Deep Tissue Massage',
    description: 'Intense massage targeting deeper muscle layers to relieve chronic pain and muscle tension.',
    duration: '90 min',
    price: '$120',
    category: 'Therapeutic',
    rating: 4.9,
    reviews: 89,
    image: '/images/deep-tissue.jpg',
    trending: false,
    featured: true,
  },
  {
    id: 3,
    name: 'Hot Stone Massage',
    description: 'Heated stones combined with massage techniques for ultimate relaxation and muscle relief.',
    duration: '75 min',
    price: '$100',
    category: 'Relaxation',
    rating: 4.7,
    reviews: 156,
    image: '/images/hot-stone.jpg',
    trending: true,
    featured: false,
  },
  {
    id: 4,
    name: 'Aromatherapy Massage',
    description: 'Essential oils enhance the massage experience with therapeutic scents and healing properties.',
    duration: '60 min',
    price: '$90',
    category: 'Wellness',
    rating: 4.6,
    reviews: 98,
    image: '/images/aromatherapy.jpg',
    trending: false,
    featured: false,
  },
  {
    id: 5,
    name: 'Sports Massage',
    description: 'Specialized massage for athletes to improve performance, prevent injuries, and aid recovery.',
    duration: '45 min',
    price: '$70',
    category: 'Sports',
    rating: 4.9,
    reviews: 67,
    image: '/images/sports-massage.jpg',
    trending: true,
    featured: false,
  },
  {
    id: 6,
    name: 'Reflexology',
    description: 'Pressure point therapy focusing on feet and hands to promote overall wellness and balance.',
    duration: '50 min',
    price: '$65',
    category: 'Wellness',
    rating: 4.5,
    reviews: 43,
    image: '/images/reflexology.jpg',
    trending: false,
    featured: false,
  },
];

const categories = ['All', 'Relaxation', 'Therapeutic', 'Wellness', 'Sports'];

export default function ServiceSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Memoize filtered services to prevent unnecessary recalculations
  const filteredServices = useMemo(() => {
    let filtered = mockServices;

    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(service =>
        service.name.toLowerCase().includes(searchLower) ||
        service.description.toLowerCase().includes(searchLower) ||
        service.category.toLowerCase().includes(searchLower)
      );
    }

    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(service => service.category === selectedCategory);
    }

    return filtered;
  }, [searchTerm, selectedCategory]);

  // Memoize featured services
  const featuredServices = useMemo(() => {
    return filteredServices.filter(service => service.featured);
  }, [filteredServices]);

  // Memoize non-featured services (to avoid showing duplicates)
  const nonFeaturedServices = useMemo(() => {
    return filteredServices.filter(service => !service.featured);
  }, [filteredServices]);

  // Memoized event handlers to prevent recreation on each render
  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const handleCategoryChange = useCallback((category: string) => {
    setSelectedCategory(category);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedCategory('All');
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', position: 'relative' }}>
      {/* Enhanced Video Background */}
      <OnboardingVideoBackground />

      {/* Main Content */}
      <Container maxWidth="lg" sx={{
        position: 'relative',
        zIndex: 30,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        pt: { xs: '80px', sm: '88px', md: '96px' },
        pb: { xs: 2, sm: 3, md: 4 }
      }}>
        
        {/* Enhanced Header Section */}
        <HeaderSection />

        {/* Enhanced Search Section */}
        <SearchCard
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          categories={categories}
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryChange}
          onClearFilters={handleClearFilters}
          resultCount={filteredServices.length}
        />

        {/* Featured Services Section */}
        <ServicesGrid
          services={featuredServices}
          title="Featured Services"
          variant="featured"
          delay={0.6}
        />

        {/* All Services Grid */}
        <ServicesGrid
          services={nonFeaturedServices}
          title="All Services"
          variant="default"
          delay={0.8}
        />
      </Container>
    </Box>
  );
}
