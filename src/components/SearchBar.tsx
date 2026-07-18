import React from 'react';
import {
  TextField,
  InputAdornment,
  IconButton,
  Box,
  Chip,
  Tooltip,
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear as ClearIcon,
  AutoAwesome as AutoAwesomeIcon,
  Description as DescriptionIcon,
  TextFields as TextFieldsIcon,
} from '@mui/icons-material';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchMode: 'auto' | 'description' | 'name';
  setSearchMode: (mode: 'auto' | 'description' | 'name') => void;
  isMobile: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  searchMode,
  setSearchMode,
  isMobile,
}) => {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleClear = () => {
    setSearchQuery('');
  };

  const toggleSearchMode = () => {
    if (searchMode === 'auto') setSearchMode('description');
    else if (searchMode === 'description') setSearchMode('name');
    else setSearchMode('auto');
  };

  const getModeIcon = () => {
    switch (searchMode) {
      case 'auto':
        return <AutoAwesomeIcon fontSize="small" />;
      case 'description':
        return <DescriptionIcon fontSize="small" />;
      case 'name':
        return <TextFieldsIcon fontSize="small" />;
    }
  };

  const getModeLabel = () => {
    switch (searchMode) {
      case 'auto':
        return 'Авто';
      case 'description':
        return 'Описание';
      case 'name':
        return 'Имя';
    }
  };

  const getModeTooltip = () => {
    switch (searchMode) {
      case 'auto':
        return 'Автоматическое определение: кириллица → описание, латиница → имя';
      case 'description':
        return 'Поиск по описанию (кириллица)';
      case 'name':
        return 'Поиск по имени команды (латиница)';
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 1, width: '100%' }}>
      <TextField
        fullWidth
        size={isMobile ? 'small' : 'medium'}
        placeholder="Введите запрос... (кириллица → описание, латиница → имя)"
        value={searchQuery}
        onChange={handleSearchChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {searchQuery && (
                <IconButton size="small" onClick={handleClear} sx={{ mr: 0.5 }}>
                  <ClearIcon />
                </IconButton>
              )}
              <Tooltip title={getModeTooltip()}>
                <Chip
                  icon={getModeIcon()}
                  label={getModeLabel()}
                  size="small"
                  onClick={toggleSearchMode}
                  color={searchMode === 'auto' ? 'primary' : 'default'}
                  variant={searchMode === 'auto' ? 'filled' : 'outlined'}
                  sx={{
                    cursor: 'pointer',
                    '&:hover': {
                      opacity: 0.8,
                    },
                  }}
                />
              </Tooltip>
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};

export default SearchBar;