import React, { useState } from 'react';
import { Button, TextField, Box, Typography, Container } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../auth/AuthContext'; // import useAuth

const Register = () => {
  const [username, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  //  const { login } = useAuth(); // get login method from auth context

  const handleRegister = async () => {
    try {
     await axios.post('http://localhost:8080/api/auth/register', {
        username,
        email,
        password,
      });

        // const token = response.data.token;

      setError('');
      navigate('/login');
    } catch (err) {
      const message = err?.response?.data || 'An unexpected error occurred. Please try again.' ;
      console.log(err);
      setError(message);
    }

  };

  const isFormValid = username && email && password;

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8 }}>
        <Typography variant="h4" gutterBottom>
          Register
        </Typography>
        <TextField
          label="Name"
          fullWidth
          margin="normal"
          value={username}
          onChange={(e) => setUserName(e.target.value)}
        />
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <Typography color="error">{error}</Typography>}
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleRegister}
          disabled={!isFormValid}
        >
          Register
        </Button>
        <Button fullWidth sx={{ mt: 2 }} onClick={() => navigate('/login')}>
          Already have an account? Login
        </Button>
      </Box>
    </Container>
  );
};

export default Register;
