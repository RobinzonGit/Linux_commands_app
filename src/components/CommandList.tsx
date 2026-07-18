import React from 'react';
import { Box, Grid, Typography, Fade, Grow } from '@mui/material';
import { Command } from '../types';
import CommandCard from './CommandCard';

interface CommandListProps {
  commands: Command[];
  searchQuery: string;
}

const CommandList: React.FC<CommandListProps> = ({ commands, searchQuery }) => {
  if (commands.length === 0) {
    return (
      <Fade in timeout={500}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 12,
            px: 2,
            textAlign: 'center',
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <Typography variant="h2">🔍</Typography>
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 600, color: '#0f172a', mb: 1 }}>
            Команды не найдены
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400 }}>
            Попробуйте изменить поисковый запрос или выбрать другую категорию
          </Typography>
        </Box>
      </Fade>
    );
  }

  return (
    <Box>
      <Typography 
        variant="body2" 
        color="text.secondary" 
        sx={{ 
          mb: 2.5, 
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <span>Показано <strong style={{ color: '#0f172a' }}>{commands.length}</strong> команд</span>
        <Box component="span" sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#6366f1' }} />
        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
          {searchQuery ? 'по вашему запросу' : 'все команды'}
        </span>
      </Typography>
      
      <Grid container spacing={2.5}>
        {commands.map((command, index) => (
          <Grid item xs={12} sm={6} md={4} key={command.id}>
            <Grow in timeout={400 + index * 50}>
              <div>
                <CommandCard command={command} searchQuery={searchQuery} />
              </div>
            </Grow>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CommandList;