import React, { useState, useMemo, useEffect } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  Container,
  Box,
  Typography,
  AppBar,
  Toolbar,
  Chip,
  Paper,
  IconButton,
  Tooltip,
  useMediaQuery,
  useTheme as useMuiTheme,
  Avatar,
} from '@mui/material';
import {
  Terminal as TerminalIcon,
  GitHub as GitHubIcon,
  Refresh as RefreshIcon,
  Keyboard as KeyboardIcon,
  Search as SearchIcon,
  AutoAwesome as AutoAwesomeIcon,
} from '@mui/icons-material';
import { theme } from './theme';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import CommandList from './components/CommandList';
import { commands } from './data/commands';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const [searchMode, setSearchMode] = useState<'auto' | 'description' | 'name'>('auto');
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));

  useEffect(() => {
    const savedCategory = localStorage.getItem('selectedCategory');
    if (savedCategory) setSelectedCategory(savedCategory);
  }, []);

  useEffect(() => {
    localStorage.setItem('selectedCategory', selectedCategory);
  }, [selectedCategory]);

  const detectSearchMode = (query: string): 'description' | 'name' => {
    if (!query.trim()) return 'description';
    const hasCyrillic = /[а-яА-ЯЁё]/.test(query);
    return hasCyrillic ? 'description' : 'name';
  };

  const filteredCommands = useMemo(() => {
    let result = commands;
    if (selectedCategory !== 'Все') {
      result = result.filter(cmd => cmd.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      let mode = searchMode;
      if (mode === 'auto') {
        mode = detectSearchMode(query);
      }
      result = result.filter(cmd => {
        if (mode === 'name') {
          return cmd.name.toLowerCase().includes(query);
        } else {
          return cmd.description.toLowerCase().includes(query) ||
            cmd.name.toLowerCase().includes(query);
        }
      });
    }
    return result;
  }, [searchQuery, selectedCategory, searchMode]);

  const categories = useMemo(() => {
    const cats = new Set(commands.map(cmd => cmd.category));
    return ['Все', ...Array.from(cats)];
  }, []);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('Все');
  };

  const currentMode = searchMode === 'auto' ? detectSearchMode(searchQuery) : searchMode;
  const modeLabel = currentMode === 'name' ? 'поиск по имени' : 'поиск по описанию';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="gradient-bg" />
      
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
        <AppBar position="sticky" elevation={0}>
          <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, py: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar
                sx={{
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  width: 40,
                  height: 40,
                  boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)',
                }}
              >
                <TerminalIcon />
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>
                  <span className="gradient-text">Linux</span> Commands
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', marginTop: '-2px' }}>
                  Быстрый поиск • {commands.length} команд
                </Typography>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Tooltip title="Сбросить фильтры">
                <IconButton 
                  onClick={handleReset} 
                  size="small"
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'rotate(90deg)',
                      color: '#6366f1',
                    },
                  }}
                >
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Исходный код">
                <IconButton
                  component="a"
                  href="#"
                  target="_blank"
                  size="small"
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      color: '#6366f1',
                    },
                  }}
                >
                  <GitHubIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3, md: 4 },
              mb: 3,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.98))',
              backdropFilter: 'blur(20px)',
              borderRadius: 4,
              border: '1px solid rgba(99, 102, 241, 0.08)',
              boxShadow: '0 20px 60px rgba(99, 102, 241, 0.06)',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <AutoAwesomeIcon sx={{ color: '#6366f1', fontSize: 20 }} />
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                  {searchQuery ? `Найдено ${filteredCommands.length} команд` : 'Введите запрос для поиска'}
                </Typography>
              </Box>
              
              <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                searchMode={searchMode}
                setSearchMode={setSearchMode}
                isMobile={isMobile}
              />
              
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                isMobile={isMobile}
              />
            </Box>

            {(searchQuery || selectedCategory !== 'Все') && (
              <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                  Результаты: <strong>{filteredCommands.length}</strong>
                </Typography>
                {searchQuery && (
                  <Chip
                    label={`"${searchQuery}"`}
                    onDelete={() => setSearchQuery('')}
                    size="small"
                    variant="outlined"
                    sx={{ 
                      borderColor: 'rgba(99, 102, 241, 0.2)',
                      '&:hover': { borderColor: '#6366f1' },
                    }}
                  />
                )}
                {searchQuery && (
                  <Chip
                    label={modeLabel}
                    size="small"
                    icon={<SearchIcon sx={{ fontSize: 14 }} />}
                    sx={{
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                      color: 'white',
                      fontWeight: 500,
                    }}
                  />
                )}
                {selectedCategory !== 'Все' && (
                  <Chip
                    label={`Категория: ${selectedCategory}`}
                    onDelete={() => setSelectedCategory('Все')}
                    size="small"
                    variant="outlined"
                    sx={{ 
                      borderColor: 'rgba(99, 102, 241, 0.2)',
                      '&:hover': { borderColor: '#6366f1' },
                    }}
                  />
                )}
              </Box>
            )}
          </Paper>

          <CommandList
            commands={filteredCommands}
            searchQuery={searchQuery}
          />
        </Container>

        <Box
          component="footer"
          className="footer-gradient"
          sx={{
            py: 3,
            px: 3,
            mt: 'auto',
            borderTop: '1px solid rgba(99, 102, 241, 0.06)',
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
            <KeyboardIcon fontSize="small" sx={{ color: '#6366f1' }} />
            Быстрый поиск команд Linux
            <Box component="span" sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#6366f1', display: 'inline-block' }} />
            Автоопределение языка ввода
            <Box component="span" sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#6366f1', display: 'inline-block' }} />
            <span className="gradient-text">v1.0</span>
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;