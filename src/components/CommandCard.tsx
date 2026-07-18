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
  Stack,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from '@mui/material';
import {
  ContentCopy as CopyIcon,
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckCircleIcon,
  Flag as FlagIcon,
  Lightbulb as LightbulbIcon,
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

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} className="highlight">
          {part}
        </span>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  };

  const hasAdditionalInfo = command.example || command.syntax || command.flags?.length || command.tips?.length;

  return (
    <Card className="command-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
          <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                fontWeight: 700,
                fontSize: { xs: '0.95rem', sm: '1.05rem' },
                wordBreak: 'break-word',
                letterSpacing: '-0.01em',
                color: '#0f172a',
              }}
            >
              {highlightText(command.name, searchQuery)}
            </Typography>
            <Chip
              label={command.category}
              size="small"
              sx={{
                alignSelf: 'flex-start',
                height: 20,
                fontSize: '0.6rem',
                fontWeight: 600,
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
                color: '#6366f1',
                border: '1px solid rgba(99, 102, 241, 0.1)',
              }}
            />
          </Stack>
          
          <Tooltip title={copied ? 'Скопировано!' : 'Скопировать команду'} placement="top">
            <IconButton
              size="small"
              onClick={handleCopy}
              sx={{
                flexShrink: 0,
                ml: 1,
                transition: 'all 0.3s ease',
                color: copied ? '#22c55e' : '#94a3b8',
                '&:hover': {
                  color: copied ? '#16a34a' : '#6366f1',
                  transform: 'scale(1.1)',
                },
              }}
            >
              {copied ? <CheckCircleIcon fontSize="small" /> : <CopyIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>

        <Typography
          variant="body2"
          sx={{
            flex: 1,
            mb: 1.5,
            lineHeight: 1.7,
            color: '#334155',
            fontSize: '0.875rem',
          }}
        >
          {highlightText(command.description, searchQuery)}
        </Typography>

        {command.syntax && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              mb: 1,
              color: '#475569',
              fontFamily: 'monospace',
              background: 'rgba(99, 102, 241, 0.04)',
              padding: '4px 10px',
              borderRadius: 1,
              fontSize: '0.7rem',
            }}
          >
            <strong style={{ color: '#0f172a' }}>Синтаксис:</strong> {command.syntax}
          </Typography>
        )}

        {hasAdditionalInfo && (
          <Box sx={{ mt: 'auto', pt: 0.5, display: 'flex', justifyContent: 'flex-end' }}>
            <Tooltip title={expanded ? 'Скрыть подробности' : 'Показать подробности'}>
              <IconButton
                size="small"
                onClick={handleExpand}
                sx={{
                  transition: 'all 0.3s ease',
                  transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  color: '#94a3b8',
                  '&:hover': {
                    color: '#6366f1',
                  },
                }}
              >
                <ExpandMoreIcon />
              </IconButton>
            </Tooltip>
          </Box>
        )}

        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Box sx={{ 
            mt: 1.5, 
            pt: 1.5, 
            borderTop: '1px solid',
            borderColor: 'rgba(99, 102, 241, 0.08)',
          }}>
            {/* Флаги */}
            {command.flags && command.flags.length > 0 && (
              <Box sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                  <FlagIcon sx={{ fontSize: 14, color: '#6366f1' }} />
                  <Typography variant="caption" sx={{ fontWeight: 600, color: '#0f172a' }}>
                    Флаги:
                  </Typography>
                </Box>
                <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid rgba(99, 102, 241, 0.06)' }}>
                  <Table size="small">
                    <TableBody>
                      {command.flags.map((flag, index) => (
                        <TableRow key={index} sx={{ '&:last-child td': { border: 0 } }}>
                          <TableCell sx={{ 
                            fontFamily: 'monospace', 
                            fontWeight: 600,
                            color: '#6366f1',
                            width: 'auto',
                            whiteSpace: 'nowrap',
                            py: 0.5,
                            px: 1,
                          }}>
                            {flag.flag}
                          </TableCell>
                          <TableCell sx={{ 
                            color: '#475569', 
                            fontSize: '0.7rem',
                            py: 0.5,
                            px: 1,
                          }}>
                            {flag.description}
                            {flag.example && (
                              <span style={{ 
                                display: 'block', 
                                color: '#94a3b8',
                                fontFamily: 'monospace',
                                fontSize: '0.6rem',
                                marginTop: 2,
                              }}>
                                {flag.example}
                              </span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}

            {/* Пример использования */}
            {command.example && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#0f172a' }}>
                  Пример:
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    fontFamily: 'monospace',
                    background: 'rgba(34, 197, 94, 0.08)',
                    padding: '4px 10px',
                    borderRadius: 1,
                    color: '#065f46',
                    fontSize: '0.7rem',
                    mt: 0.5,
                  }}
                >
                  {command.example}
                </Typography>
              </Box>
            )}

            {/* Советы */}
            {command.tips && command.tips.length > 0 && (
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                  <LightbulbIcon sx={{ fontSize: 14, color: '#f59e0b' }} />
                  <Typography variant="caption" sx={{ fontWeight: 600, color: '#0f172a' }}>
                    Советы:
                  </Typography>
                </Box>
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                  {command.tips.map((tip, index) => (
                    <li key={index}>
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#475569',
                          fontSize: '0.65rem',
                          fontFamily: 'monospace',
                        }}
                      >
                        {tip}
                      </Typography>
                    </li>
                  ))}
                </ul>
              </Box>
            )}
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default CommandCard;