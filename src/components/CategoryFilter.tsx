import React, { useRef, useEffect } from 'react';
import {
  ToggleButtonGroup,
  ToggleButton,
  Box,
  Chip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { commands } from '../data/commands';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  isMobile: boolean;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  isMobile,
}) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current && !isSmall) {
      const selectedElement = scrollContainerRef.current.querySelector(
        `[data-value="${selectedCategory}"]`
      );
      if (selectedElement) {
        selectedElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [selectedCategory, isSmall]);

  const handleCategoryChange = (
    _event: React.MouseEvent<HTMLElement>,
    newCategory: string | null,
  ) => {
    if (newCategory !== null) {
      setSelectedCategory(newCategory);
    }
  };

  const getCategoryCount = (category: string) => {
    if (category === 'Все') return commands.length;
    return commands.filter(cmd => cmd.category === category).length;
  };

  if (isMobile) {
    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
        {categories.map((category) => (
          <Chip
            key={category}
            label={`${category} (${getCategoryCount(category)})`}
            onClick={() => setSelectedCategory(category)}
            color={selectedCategory === category ? 'primary' : 'default'}
            variant={selectedCategory === category ? 'filled' : 'outlined'}
            size="small"
            sx={{ cursor: 'pointer' }}
          />
        ))}
      </Box>
    );
  }

  return (
    <Box
      ref={scrollContainerRef}
      sx={{
        display: 'flex',
        overflowX: 'auto',
        gap: 0.5,
        py: 0.5,
        '&::-webkit-scrollbar': {
          height: 4,
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: 'primary.main',
          borderRadius: 2,
        },
        '&::-webkit-scrollbar-track': {
          backgroundColor: 'transparent',
        },
      }}
    >
      <ToggleButtonGroup
        value={selectedCategory}
        exclusive
        onChange={handleCategoryChange}
        size="small"
        sx={{
          flexWrap: 'nowrap',
          '& .MuiToggleButton-root': {
            px: 2,
            py: 0.5,
            whiteSpace: 'nowrap',
            borderRadius: '20px !important',
            border: '1px solid',
            borderColor: 'divider',
            '&.Mui-selected': {
              bgcolor: 'primary.main',
              color: 'white',
              borderColor: 'primary.main',
              '&:hover': {
                bgcolor: 'primary.dark',
              },
            },
          },
        }}
      >
        {categories.map((category) => (
          <ToggleButton
            key={category}
            value={category}
            data-value={category}
            sx={{
              mx: 0.25,
              fontSize: '0.75rem',
            }}
          >
            {category} ({getCategoryCount(category)})
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
};

export default CategoryFilter;