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
} from '@mui/material';
import {
  Terminal as TerminalIcon,
  GitHub as GitHubIcon,
  Refresh as RefreshIcon,
  Keyboard as KeyboardIcon,
  Search as SearchIcon,
} from '@mui/icons-material';
import { theme } from './theme';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import CommandList from './components/CommandList';
import { commands } from './data/commands';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const [searchMode, setSearchMode] = useState<'auto' | 'description' | 'name'>('auto');
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));

  // Сохраняем состояние в localStorage
  useEffect(() => {
    const savedCategory = localStorage.getItem('selectedCategory');
    if (savedCategory) setSelectedCategory(savedCategory);
  }, []);

  useEffect(() => {
    localStorage.setItem('selectedCategory', selectedCategory);
  }, [selectedCategory]);

  // Автоматическое определение режима поиска по языку ввода
  const detectSearchMode = (query: string): 'description' | 'name' => {
    if (!query.trim()) return 'description';
    
    // Проверяем наличие кириллицы
    const hasCyrillic = /[а-яА-ЯЁё]/.test(query);
    
    // Если есть кириллица - ищем по описанию, иначе по имени
    return hasCyrillic ? 'description' : 'name';
  };

  const filteredCommands = useMemo(() => {
    let result = commands;

    // Фильтрация по категории
    if (selectedCategory !== 'Все') {
      result = result.filter(cmd => cmd.category === selectedCategory);
    }

    // Поиск
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      
      // Определяем режим поиска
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

  // Определяем текущий режим для отображения
  const currentMode = searchMode === 'auto' ? detectSearchMode(searchQuery) : searchMode;
  const modeLabel = currentMode === 'name' ? 'поиск по имени' : 'поиск по описанию';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.paper' }}>
          <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TerminalIcon sx={{ color: 'primary.main', fontSize: 32 }} />
              <Typography variant="h6" component="div" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Linux Commands
              </Typography>
              <Chip
                label="v1.0"
                size="small"
                sx={{ ml: 1, bgcolor: 'primary.main', color: 'white', fontWeight: 500 }}
              />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Tooltip title="Сбросить фильтры">
                <IconButton onClick={handleReset} size="small">
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Исходный код">
                <IconButton
                  component="a"
                  href="#"
                  target="_blank"
                  size="small"
                >
                  <GitHubIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ py: 3, flex: 1 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 3,
              bgcolor: 'background.paper',
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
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

            <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Typography variant="body2" color="text.secondary">
                Найдено команд: <strong>{filteredCommands.length}</strong> из {commands.length}
              </Typography>
              {searchQuery && (
                <>
                  <Chip
                    label={`Поиск: "${searchQuery}"`}
                    onDelete={() => setSearchQuery('')}
                    size="small"
                    variant="outlined"
                  />
                  <Chip
                    label={modeLabel}
                    size="small"
                    color="info"
                    variant="outlined"
                    icon={<SearchIcon />}
                  />
                </>
              )}
              {selectedCategory !== 'Все' && (
                <Chip
                  label={`Категория: ${selectedCategory}`}
                  onDelete={() => setSelectedCategory('Все')}
                  size="small"
                  variant="outlined"
                  color="primary"
                />
              )}
            </Box>
          </Paper>

          <CommandList
            commands={filteredCommands}
            searchQuery={searchQuery}
          />
        </Container>

        <Box
          component="footer"
          sx={{
            py: 2,
            px: 3,
            mt: 'auto',
            bgcolor: 'background.paper',
            borderTop: '1px solid',
            borderColor: 'divider',
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
            <KeyboardIcon fontSize="small" />
            Быстрый поиск команд Linux • Автоопределение языка ввода
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;