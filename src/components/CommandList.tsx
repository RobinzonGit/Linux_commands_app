import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { Command } from '../types';
import CommandCard from './CommandCard';

interface CommandListProps {
  commands: Command[];
  searchQuery: string;
}

const CommandList: React.FC<CommandListProps> = ({ commands, searchQuery }) => {
  if (commands.length === 0) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: 8,
          px: 2,
          textAlign: 'center',
        }}
      >
        <Typography variant="h5" color="text.secondary" gutterBottom>
          🔍 Команды не найдены
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Попробуйте изменить поисковый запрос или выбрать другую категорию
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Показано {commands.length} команд
      </Typography>
      <Grid container spacing={2}>
        {commands.map((command) => (
          <Grid item xs={12} sm={6} md={4} key={command.id}>
            <CommandCard command={command} searchQuery={searchQuery} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CommandList;