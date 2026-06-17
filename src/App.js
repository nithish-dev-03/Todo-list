import React from 'react';
import {
  Box,
  Button,
  TextField,
  List,
  ListItem,
  Checkbox,
  IconButton,
  Typography,
  Paper,
  InputAdornment,
  Avatar,
  Autocomplete,
  Chip,
  Fade,
  Tooltip,
  LinearProgress,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import EmailIcon from '@mui/icons-material/Email';
import AssignmentIcon from '@mui/icons-material/Assignment';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import NotesSharpIcon from '@mui/icons-material/NotesSharp';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_STORAGE_KEY = 'userEmails';

function App({ toggleTheme, currentMode }) {
  const [email, setEmail] = React.useState('');
  const [emailInput, setEmailInput] = React.useState('');
  const [emailError, setEmailError] = React.useState(false);
  const [emailOptions, setEmailOptions] = React.useState([]);
  const [task, setTask] = React.useState('');
  const [todos, setTodos] = React.useState([]);
  const [editIndex, setEditIndex] = React.useState(null);
  const [editText, setEditText] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const API_URL = 'http://localhost:5000/api/todos';

  React.useEffect(() => {
    const stored = localStorage.getItem(EMAIL_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setEmailOptions(parsed);
        }
      } catch (e) {
      }
    }
  }, []);

  // When the active email input diverges from the confirmed email,
  // reset the session so stale todos are never shown for a different user.
  const handleEmailInputChange = (event, newValue) => {
    setEmailInput(newValue);

    // Validate format
    if (newValue && !emailRegex.test(newValue)) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }

    // If the input was cleared or changed away from the active email, reset session
    if (!newValue || newValue !== email) {
      setTodos([]);
      setEmail('');
    }
  };

  const handleUseEmail = () => {
    if (!emailInput || emailError) {
      setEmailError(true);
      return;
    }
    if (!emailOptions.includes(emailInput)) {
      const updated = [...emailOptions, emailInput];
      setEmailOptions(updated);
      localStorage.setItem(EMAIL_STORAGE_KEY, JSON.stringify(updated));
    }
    setEmail(emailInput);
    setLoading(true);
    fetch(
      API_URL+'?email='+emailInput,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }
    )
    .then((res) => res.json())
    .then((data) => setTodos(data))
    .catch((err) => console.error('Failed to load todos', err))
    .finally(() => setLoading(false));
    setEmailError(false);
  };

  const handleAddTodo = () => {
    if (!email || emailError || !task.trim()) return;
    const payload = {
      text: task.trim(),
      completed: false,
      ownerEmail: email,
    };
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((newTodo) => {
        setTodos((prev) => [...prev, newTodo]);
        setTask('');
      })
      .catch((err) => console.error('Add todo failed', err));
  };

const toggleCompleted = (index, checked) => {
    const todo = todos[index];
    const payload = { completed: checked };
    if (!todo.id) {
      setTodos((prev) => {
        const updated = [...prev];
        updated[index].completed = checked;
        return updated;
      });
      return;
    }
    fetch(`${API_URL}/${todo.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((updatedTodo) => {
        setTodos((prev) => {
          const copy = [...prev];
          copy[index] = updatedTodo;
          return copy;
        });
      })
      .catch((err) => console.error('Toggle completed failed', err));
  };


  const deleteTodo = (index) => {
    const todo = todos[index];
    if (!todo.id) {
      setTodos((prev) => prev.filter((_, i) => i !== index));
      return;
    }
    fetch(`${API_URL}/${todo.id}`, { method: 'DELETE' })
      .then(() => {
        setTodos((prev) => prev.filter((_, i) => i !== index));
      })
      .catch((err) => console.error('Delete todo failed', err));
  };

  const handleEditClick = (index) => {
    setEditIndex(index);
    setEditText(todos[index].text);
  };

  const handleEditChange = (e) => {
    setEditText(e.target.value);
  };

  const handleEditSave = (index) => {
    if (!editText.trim()) {
      setEditIndex(null);
      setEditText('');
      return;
    }
    const todo = todos[index];
    const payload = { text: editText.trim() };
    if (!todo.id) {
      setTodos((prev) => {
        const updated = [...prev];
        updated[index].text = editText.trim();
        return updated;
      });
      setEditIndex(null);
      setEditText('');
      return;
    }
    fetch(`${API_URL}/${todo.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((updatedTodo) => {
        setTodos((prev) => {
          const copy = [...prev];
          copy[index] = updatedTodo;
          return copy;
        });
        setEditIndex(null);
        setEditText('');
      })
      .catch((err) => console.error('Edit save failed', err));
  };

  const handleEditCancel = () => {
    setEditIndex(null);
    setEditText('');
  };

  // Derived stats
  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const isDark = currentMode === 'dark';

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: isDark
          ? 'linear-gradient(135deg, #0a0e1a 0%, #111936 40%, #1a1145 100%)'
          : 'linear-gradient(135deg, #e0e7ff 0%, #f0f4ff 40%, #fce7f3 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
        py: 3,
        px: 2,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: isDark
            ? 'radial-gradient(circle at 30% 20%, rgba(99,102,241,0.08) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(236,72,153,0.06) 0%, transparent 50%)'
            : 'radial-gradient(circle at 30% 20%, rgba(99,102,241,0.06) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(236,72,153,0.04) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 720,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #438c74ff, #3041d8ff)',
              boxShadow: '0 4px 20px rgba(99,102,241,0.35)',
            }}
          >
            <NotesSharpIcon sx={{ color: '#fff', fontSize: 24 }} />
          </Box>
          <Box>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 800,
                background: isDark
                  ? 'linear-gradient(135deg, #e0e7ff, #c7d2fe)'
                  : 'linear-gradient(135deg, #06234dff, #064077ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.2,
              }}
            >
              Todo App
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              Manage your daily tasks
            </Typography>
          </Box>
        </Box>
        <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
          <IconButton
            onClick={toggleTheme}
            aria-label="toggle theme"
            sx={{
              width: 44,
              height: 44,
              bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(99,102,241,0.08)',
              backdropFilter: 'blur(10px)',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(99,102,241,0.12)',
              '&:hover': {
                bgcolor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(99,102,241,0.14)',
                animation: 'pulseGlow 1.5s ease infinite',
              },
            }}
          >
            {isDark ? (
              <Brightness7Icon sx={{ color: '#fbbf24' }} />
            ) : (
              <Brightness4Icon sx={{ color: '#6366f1' }} />
            )}
          </IconButton>
        </Tooltip>
      </Box>

      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 720,
          p: { xs: 2.5, sm: 4 },
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '24px',
          backdropFilter: 'blur(24px)',
          bgcolor: isDark ? 'rgba(17,24,48,0.65)' : 'rgba(255,255,255,0.72)',
          border: '1px solid',
          borderColor: isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.10)',
          boxShadow: isDark
            ? '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)'
            : '0 8px 40px rgba(99,102,241,0.08), inset 0 1px 0 rgba(255,255,255,0.8)',
          animation: 'fadeSlideUp 0.5s ease-out',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 800,
              background: isDark
                ? 'linear-gradient(135deg, #e0e7ff, #c7d2fe)'
                : 'linear-gradient(135deg, #312e81, #6366f1)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            My Tasks
          </Typography>
          {email && (
            <Fade in>
              <Chip
                icon={<EmailIcon sx={{ fontSize: 16 }} />}
                label={email}
                size="small"
                variant="outlined"
                sx={{
                  borderColor: 'primary.main',
                  color: 'text.secondary',
                  fontWeight: 500,
                  '& .MuiChip-icon': { color: 'primary.main' },
                }}
              />
            </Fade>
          )}
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            mb: 3,
            alignItems: 'flex-start',
            flexDirection: { xs: 'column', sm: 'row' },
          }}
        >
          <Autocomplete
            freeSolo
            options={emailOptions}
            inputValue={emailInput}
            onInputChange={handleEmailInputChange}
            sx={{ flex: 1, minWidth: 0, width: '100%' }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Email"
                placeholder="Select or type email"
                error={emailError}
                helperText={emailError ? 'Please enter a valid email' : ''}
                size="medium"
                InputProps={{
                  ...(params.InputProps || {}),
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: emailError ? 'error.main' : 'primary.main', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
          <Button
            variant="contained"
            onClick={handleUseEmail}
            disabled={!emailInput || emailError || email === emailInput}
            sx={{
              minWidth: 120,
              height: 56,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              '&:hover': {
                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              },
              '&.Mui-disabled': {
                background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
              },
            }}
          >
            Set user
          </Button>
        </Box>

        {/* ─── New todo input ─── */}
        <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
          <TextField
            label="New Todo"
            placeholder="What needs to be done?"
            fullWidth
            value={task}
            disabled={!email || emailError || email !== emailInput}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
            sx={{
              '&.Mui-disabled': {
                cursor: 'not-allowed',
              },
              '& .Mui-disabled': {
                cursor: 'not-allowed',
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AssignmentIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />
          <Tooltip title="Add task">
            <span>
              <Button
                variant="contained"
                onClick={handleAddTodo}
                disabled={!email || emailError || !task.trim()}
                sx={{
                  minWidth: 56,
                  width: 56,
                  height: 56,
                  borderRadius: '16px',
                  p: 0,
                  background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #4f46e5, #db2777)',
                  },
                  '&.Mui-disabled': {
                    background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                  },
                }}
              >
                <AddIcon />
              </Button>
            </span>
          </Tooltip>
        </Box>

        {/* ─── Progress bar ─── */}
        {totalCount > 0 && (
          <Fade in>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                  Progress
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {completedCount}/{totalCount} done
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 6,
                  borderRadius: 3,
                  bgcolor: isDark ? 'rgba(99,102,241,0.12)' : 'rgba(99,102,241,0.08)',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 3,
                    background: 'linear-gradient(90deg, #093f12ff, #03991cff)',
                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  },
                }}
              />
            </Box>
          </Fade>
        )}

        {/* ─── Loading indicator ─── */}
        {loading && (
          <LinearProgress
            sx={{
              mb: 2,
              borderRadius: 3,
              bgcolor: 'transparent',
              '& .MuiLinearProgress-bar': {
                background: 'linear-gradient(90deg, #6366f1, #ec4899)',
              },
            }}
          />
        )}

        {/* ─── Todo list ─── */}
        <List sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {todos.length === 0 && !loading && (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                py: 6,
                opacity: 0.5,
              }}
            >
              <TaskAltIcon sx={{ fontSize: 48, mb: 1, color: 'primary.main' }} />
              <Typography variant="body1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                {email ? 'No tasks yet — add one above!' : 'Set your email to get started'}
              </Typography>
            </Box>
          )}
          {todos.map((todo, index) => (
            <Fade in key={todo.id ? todo.id : `${todo.ownerEmail}-${index}`}>
              <ListItem
                sx={{
                  bgcolor: isDark
                    ? todo.completed
                      ? 'rgba(16, 185, 129, 0.06)'
                      : 'rgba(255,255,255,0.03)'
                    : todo.completed
                      ? 'rgba(16, 185, 129, 0.06)'
                      : 'rgba(99,102,241,0.03)',
                  border: '1px solid',
                  borderColor: isDark
                    ? todo.completed
                      ? 'rgba(16,185,129,0.15)'
                      : 'rgba(99,102,241,0.08)'
                    : todo.completed
                      ? 'rgba(16,185,129,0.12)'
                      : 'rgba(99,102,241,0.06)',
                  borderRadius: '14px',
                  px: 2,
                  py: 1,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    bgcolor: isDark ? 'rgba(99,102,241,0.08)' : 'rgba(99,102,241,0.06)',
                    transform: 'translateX(4px)',
                    borderColor: 'primary.main',
                  },
                }}
                secondaryAction={
                  editIndex !== index ? (
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="Edit">
                        <IconButton
                          edge="end"
                          aria-label="edit"
                          onClick={() => handleEditClick(index)}
                          sx={{ color: 'primary.main' }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          edge="end"
                          aria-label="delete"
                          onClick={() => deleteTodo(index)}
                          sx={{
                            color: 'error.main',
                            '&:hover': { bgcolor: 'rgba(239,68,68,0.08)' },
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  ) : null
                }
              >
                <Checkbox
                  edge="start"
                  checked={todo.completed}
                  onChange={(e) => toggleCompleted(index, e.target.checked)}
                  sx={{
                    color: isDark ? 'rgba(129,140,248,0.5)' : 'rgba(99,102,241,0.4)',
                    '&.Mui-checked': {
                      color: 'success.main',
                    },
                  }}
                />
                <Avatar
                  sx={{
                    bgcolor: todo.completed
                      ? 'success.main'
                      : 'primary.main',
                    mr: 1.5,
                    width: 28,
                    height: 28,
                    fontSize: 13,
                    fontWeight: 700,
                    transition: 'all 0.3s ease',
                    boxShadow: todo.completed
                      ? '0 2px 8px rgba(16,185,129,0.3)'
                      : '0 2px 8px rgba(99,102,241,0.3)',
                  }}
                >
                  {todo.ownerEmail.charAt(0).toUpperCase()}
                </Avatar>
                {editIndex === index ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                    <TextField
                      value={editText}
                      onChange={handleEditChange}
                      size="small"
                      variant="standard"
                      fullWidth
                      autoFocus
                      sx={{ mr: 1 }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleEditSave(index);
                        if (e.key === 'Escape') handleEditCancel();
                      }}
                    />
                    <Tooltip title="Save">
                      <IconButton
                        aria-label="save"
                        onClick={() => handleEditSave(index)}
                        sx={{ color: 'success.main' }}
                      >
                        <CheckIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Cancel">
                      <IconButton
                        aria-label="cancel"
                        onClick={handleEditCancel}
                        sx={{ color: 'text.secondary' }}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                ) : (
                  <Typography
                    sx={{
                      textDecoration: todo.completed ? 'line-through' : 'none',
                      flexGrow: 1,
                      fontWeight: 500,
                      color: todo.completed ? 'text.secondary' : 'text.primary',
                      opacity: todo.completed ? 0.6 : 1,
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {todo.text}
                  </Typography>
                )}
              </ListItem>
            </Fade>
          ))}
        </List>
      </Paper>
    </Box>
  );
}

export default App;
