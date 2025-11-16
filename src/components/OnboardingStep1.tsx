'use client';

import { TextField, Typography, Box, Paper } from '@mui/material';
import { useLanguage } from '@/lib/language-context';
import { MassageCategory } from '@/lib/massage-types';
import { memo } from 'react';

interface OnboardingStep1Props {
    formData: {
        fullName: string;
        email: string;
        phone: string;
        password: string;
        confirmPassword: string;
    };
    errors: Record<string, string>;
    handleChange: (field: string, value: any) => void;
}

const OnboardingStep1 = memo(function OnboardingStep1({
    formData,
    errors,
    handleChange
}: OnboardingStep1Props) {
    const { t } = useLanguage();

    return (
        <Box>
            {/* Enhanced Section Header with Better Typography Hierarchy */}
            <Box sx={{ mb: { xs: 2, sm: 3, md: 3 }, textAlign: 'center' }}>
                <Typography
                    variant="h4"
                    sx={{
                        mb: 0.5,
                        color: 'rgba(255, 255, 255, 0.98)',
                        fontWeight: 700,
                        fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' },
                        letterSpacing: '-0.02em'
                    }}
                >
                    {t('personal.details')}
                </Typography>
                <Typography
                    variant="body2"
                    sx={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontSize: { xs: '0.8rem', sm: '0.9rem' },
                        fontWeight: 400
                    }}
                >
                    Complete your basic information to get started
                </Typography>
            </Box>

            {/* Form Fields with Improved Grouping and Spacing */}
            <Box sx={{ maxWidth: '800px', mx: 'auto' }}>
                {/* Personal Information Group */}
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 2, sm: 2.5, md: 3 },
                        mb: { xs: 2, sm: 3 },
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                        border: '1.5px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '16px',
                        backdropFilter: 'blur(16px) saturate(150%)',
                        WebkitBackdropFilter: 'blur(16px) saturate(150%)',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{
                            mb: { xs: 2, sm: 2.5 },
                            color: 'rgba(255, 255, 255, 0.98)',
                            fontWeight: 600,
                            fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem' }
                        }}
                    >
                        Personal Information
                    </Typography>

                    <Box sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
                        gap: { xs: 2, sm: 2.5, md: 3 }
                    }}>
                        <TextField
                            fullWidth
                            placeholder={t('placeholder.full.name')}
                            value={formData.fullName}
                            onChange={(e) => handleChange('fullName', e.target.value)}
                            error={!!errors.fullName}
                            helperText={errors.fullName}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    color: '#FFFFFF',
                                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                    backdropFilter: 'blur(12px) saturate(150%)',
                                    WebkitBackdropFilter: 'blur(12px) saturate(150%)',
                                    borderRadius: '12px',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '& fieldset': {
                                        borderColor: 'rgba(255, 255, 255, 0.35)',
                                        borderWidth: '2px'
                                    },
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.28)',
                                        transform: 'translateY(-1px)',
                                    },
                                    '&:hover fieldset': {
                                        borderColor: 'rgba(255, 255, 255, 0.5)',
                                        borderWidth: '2px'
                                    },
                                    '&.Mui-focused': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.3)',
                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#8B5CF6',
                                        borderWidth: '2.5px',
                                        boxShadow: '0 0 0 4px rgba(139, 92, 246, 0.2), 0 4px 16px rgba(139, 92, 246, 0.3)'
                                    }
                                },
                                '& .MuiInputBase-input': {
                                    color: 'rgba(255, 255, 255, 0.98)',
                                    fontWeight: 500,
                                    '&::placeholder': {
                                        color: 'rgba(255, 255, 255, 0.85)',
                                        opacity: 1,
                                        fontWeight: 500,
                                    },
                                },
                                '& .MuiFormHelperText-root': {
                                    color: errors.fullName ? '#ef4444' : 'rgba(255, 255, 255, 0.85)',
                                    fontWeight: 400,
                                    fontSize: '0.875rem'
                                }
                            }}
                        />

                        <TextField
                            fullWidth
                            placeholder={t('placeholder.email')}
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            error={!!errors.email}
                            helperText={errors.email}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    color: 'rgba(255, 255, 255, 0.98)',
                                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                    backdropFilter: 'blur(12px) saturate(180%)',
                                    borderRadius: '12px',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '& fieldset': {
                                        borderColor: 'rgba(255, 255, 255, 0.3)',
                                        borderWidth: '1.5px'
                                    },
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.18)',
                                    },
                                    '&:hover fieldset': {
                                        borderColor: 'rgba(255, 255, 255, 0.4)',
                                        borderWidth: '1.5px'
                                    },
                                    '&.Mui-focused': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.18)',
                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#8B5CF6',
                                        borderWidth: '2px',
                                        boxShadow: '0 0 0 4px rgba(139, 92, 246, 0.15), 0 4px 12px rgba(139, 92, 246, 0.2)'
                                    }
                                },
                                '& .MuiInputBase-input': {
                                    color: 'rgba(255, 255, 255, 0.98)',
                                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
                                    '&::placeholder': {
                                        color: 'rgba(0, 0, 0, 0.6)',
                                        opacity: 1,
                                        textShadow: '0 1px 2px rgba(255, 255, 255, 0.3)',
                                        fontWeight: 500,
                                    },
                                },
                                '& .MuiFormHelperText-root': {
                                    color: errors.email ? '#ef4444' : 'rgba(255, 255, 255, 0.85)',
                                    fontWeight: 400,
                                    fontSize: '0.875rem',
                                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)'
                                }
                            }}
                        />

                        <TextField
                            fullWidth
                            placeholder={t('placeholder.phone')}
                            value={formData.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            error={!!errors.phone}
                            helperText={errors.phone}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    color: 'rgba(255, 255, 255, 0.98)',
                                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                    backdropFilter: 'blur(12px) saturate(180%)',
                                    borderRadius: '12px',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '& fieldset': {
                                        borderColor: 'rgba(255, 255, 255, 0.3)',
                                        borderWidth: '1.5px'
                                    },
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.18)',
                                    },
                                    '&:hover fieldset': {
                                        borderColor: 'rgba(255, 255, 255, 0.4)',
                                        borderWidth: '1.5px'
                                    },
                                    '&.Mui-focused': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.18)',
                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#8B5CF6',
                                        borderWidth: '2px',
                                        boxShadow: '0 0 0 4px rgba(139, 92, 246, 0.15), 0 4px 12px rgba(139, 92, 246, 0.2)'
                                    }
                                },
                                '& .MuiInputBase-input': {
                                    color: 'rgba(255, 255, 255, 0.98)',
                                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
                                    '&::placeholder': {
                                        color: 'rgba(0, 0, 0, 0.6)',
                                        opacity: 1,
                                        textShadow: '0 1px 2px rgba(255, 255, 255, 0.3)',
                                        fontWeight: 500,
                                    },
                                },
                                '& .MuiFormHelperText-root': {
                                    color: errors.phone ? '#ef4444' : 'rgba(255, 255, 255, 0.85)',
                                    fontWeight: 400,
                                    fontSize: '0.875rem',
                                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)'
                                }
                            }}
                        />
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
});

export default OnboardingStep1;
