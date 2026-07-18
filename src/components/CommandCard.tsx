import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  Collapse,
  Tooltip,
  useTheme,
} from '@mui/material';
import {
  ContentCopy as CopyIcon,
  ExpandMore as ExpandMoreIcon,
} from '@mui/icons-material';
import { Command } from '../types';

interface CommandCardProps {
  command: Command;
  searchQuery: string;
}

const CommandCard: React.FC<CommandCardProps> = ({ command, searchQuery }) => {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const theme = useTheme();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command.name);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleExpand = () => {
    setExpanded(!expanded);
  };

  // Подсветка совпадений
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} style={{ backgroundColor: theme.palette.warning.light, fontWeight: 'bold' }}>
          {part}
        </span>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  };

  const hasAdditionalInfo = command.example || command.syntax || (command.aliases && command.aliases.length > 0);

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[8],
        },
      }}
    >
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontFamily: 'monospace',
                fontWeight: 600,
                fontSize: '1rem',
                wordBreak: 'break-word',
              }}
            >
              {highlightText(command.name, searchQuery)}
            </Typography>
            <Chip
              label={command.category}
              size="small"
              sx={{
                bgcolor: 'primary.main',
                color: 'white',
                fontWeight: 500,
                fontSize: '0.6rem',
                height: 20,
              }}
            />
          </Box>
          <Tooltip title={copied ? 'Скопировано!' : 'Скопировать команду'}>
            <IconButton
              size="small"
              onClick={handleCopy}
              sx={{
                color: copied ? 'success.main' : 'action.active',
                flexShrink: 0,
              }}
            >
              <CopyIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            flex: 1,
            mb: 1,
            lineHeight: 1.6,
          }}
        >
          {highlightText(command.description, searchQuery)}
        </Typography>

        {hasAdditionalInfo && (
          <Box sx={{ mt: 'auto', pt: 1 }}>
            <Tooltip title={expanded ? 'Скрыть подробности' : 'Показать подробности'}>
              <IconButton
                size="small"
                onClick={handleExpand}
                sx={{
                  transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease',
                }}
              >
                <ExpandMoreIcon />
              </IconButton>
            </Tooltip>
          </Box>
        )}

        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Box sx={{ mt: 1, pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
            {command.syntax && (
              <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                <strong>Синтаксис:</strong> {command.syntax}
              </Typography>
            )}
            {command.example && (
              <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                <strong>Пример:</strong> {command.example}
              </Typography>
            )}
            {command.aliases && command.aliases.length > 0 && (
              <Typography variant="caption" display="block">
                <strong>Алиасы:</strong> {command.aliases.join(', ')}
              </Typography>
            )}
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default CommandCard;