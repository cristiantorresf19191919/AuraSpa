'use client';

import { motion } from 'framer-motion';
import { Box, Button } from '@mui/material';
import { ArrowBack as ArrowBackIcon, ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import { useLanguage } from '@/lib/language-context';

interface OnboardingNavigationProps {
    activeStep: number;
    onNext: () => void;
    onBack: () => void;
    onSubmit: () => void;
    onCreateLater: () => void;
    loading: boolean;
    canProceed: boolean;
}

export default function OnboardingNavigation({ 
    activeStep, 
    onNext, 
    onBack, 
    onSubmit, 
    onCreateLater, 
    loading, 
    canProceed 
}: OnboardingNavigationProps) {
    const { t } = useLanguage();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
        >
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: { xs: 3, sm: 4, md: 4 },
                mb: { xs: 2, sm: 2 },
                gap: 2,
                position: 'sticky',
                bottom: 0,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(16px) saturate(150%)',
                WebkitBackdropFilter: 'blur(16px) saturate(150%)',
                padding: { xs: '12px 16px', sm: '16px 20px' },
                borderRadius: '16px 16px 0 0',
                borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.3)',
                zIndex: 100
            }}>
                {/* Back Button */}
                {activeStep > 0 && (
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                            onClick={onBack}
                            disabled={loading}
                            startIcon={<ArrowBackIcon />}
                            sx={{
                                color: 'white',
                                borderColor: 'rgba(255, 255, 255, 0.4)',
                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                backdropFilter: 'blur(10px)',
                                px: 3,
                                py: 1.5,
                                borderRadius: '12px',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'none',
                                borderWidth: '1.5px',
                                '&:hover': {
                                    borderColor: 'white',
                                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                    transform: 'translateY(-1px)',
                                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                                },
                                '&:disabled': {
                                    opacity: 0.5,
                                    cursor: 'not-allowed'
                                },
                                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                            }}
                        >
                            {t('back')}
                        </Button>
                    </motion.div>
                )}

                {/* Spacer for centering when no back button */}
                {activeStep === 0 && <Box sx={{ flex: 1 }} />}

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2 }}>
                    {/* Step 2: Create Account & Add More Info buttons */}
                    {activeStep === 1 && (
                        <>
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                <Button
                                    onClick={onCreateLater}
                                    disabled={loading || !canProceed}
                                    sx={{
                                        color: 'rgba(255, 255, 255, 0.98)',
                                        borderColor: 'rgba(255, 255, 255, 0.6)',
                                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                        backdropFilter: 'blur(12px) saturate(180%)',
                                        WebkitBackdropFilter: 'blur(12px) saturate(180%)',
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: '12px',
                                        fontSize: '0.9rem',
                                        fontWeight: 700,
                                        textTransform: 'none',
                                        borderWidth: '2px',
                                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                                        '&:hover': {
                                            borderColor: 'rgba(255, 255, 255, 0.8)',
                                            backgroundColor: 'rgba(255, 255, 255, 0.25)',
                                            transform: 'translateY(-1px)',
                                            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                                        },
                                        '&:disabled': {
                                            opacity: 0.5,
                                            cursor: 'not-allowed',
                                            backgroundColor: 'rgba(255, 255, 255, 0.1)'
                                        },
                                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                                    }}
                                >
                                    {loading ? t('creating.account') : t('create.account')}
                                </Button>
                            </motion.div>

                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                <Button
                                    onClick={onNext}
                                    disabled={loading || !canProceed}
                                    endIcon={<ArrowForwardIcon />}
                                    sx={{
                                        backgroundColor: '#7C3AED',
                                        color: 'rgba(255, 255, 255, 0.98)',
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: '12px',
                                        fontSize: '0.9rem',
                                        fontWeight: 700,
                                        textTransform: 'none',
                                        boxShadow: '0 4px 16px rgba(124, 58, 237, 0.4), 0 0 20px rgba(124, 58, 237, 0.2)',
                                        '& .MuiButton-endIcon': {
                                            color: 'rgba(255, 255, 255, 0.98)'
                                        },
                                        '&:hover': {
                                            backgroundColor: '#6D28D9',
                                            transform: 'translateY(-1px)',
                                            boxShadow: '0 8px 24px rgba(124, 58, 237, 0.5), 0 0 30px rgba(124, 58, 237, 0.3)'
                                        },
                                        '&:disabled': {
                                            opacity: 0.5,
                                            cursor: 'not-allowed'
                                        },
                                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                                    }}
                                >
                                    {t('add.more.info')}
                                </Button>
                            </motion.div>
                        </>
                    )}

                    {/* Step 3: Complete Onboarding button */}
                    {activeStep === 2 && (
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Button
                                onClick={onSubmit}
                                disabled={loading || !canProceed}
                                endIcon={<ArrowForwardIcon />}
                                sx={{
                                    backgroundColor: '#8B5CF6',
                                    color: 'white',
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: '12px',
                                    fontSize: '0.9rem',
                                    fontWeight: 600,
                                    textTransform: 'none',
                                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
                                    '&:hover': {
                                        backgroundColor: '#7C3AED',
                                        transform: 'translateY(-1px)',
                                        boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)'
                                    },
                                    '&:disabled': {
                                        opacity: 0.5,
                                        cursor: 'not-allowed'
                                    },
                                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                            >
                                {loading ? t('completing.onboarding') : t('complete.onboarding')}
                            </Button>
                        </motion.div>
                    )}
                </Box>
            </Box>
        </motion.div>
    );
}
