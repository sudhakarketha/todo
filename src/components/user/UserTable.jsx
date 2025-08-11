import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  CircularProgress,
  Box,
} from '@mui/material';
// import UserForm from './UserForm';

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8080/api/users/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUsers(res.data.users);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);


//   const handleEdit = (user) => {
//   console.log('Edit user:', user);
//   // You can open a modal or navigate to an edit form
// };

 const handleEdit = (user) => {
    navigate(`/users/edit/${user.id}`);
  };

const handleDelete = async (userId) => {
  if (!window.confirm('Are you sure you want to delete this user?')) return;

  try {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:8080/api/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setUsers(users.filter((user) => user.id !== userId));
  } catch (error) {
    console.error('Failed to delete user:', error);
  }
};

  const handleCreateUser = () => {
    navigate('/users/create'); // Adjust this path based on your routing setup
  };

  if (loading) return <CircularProgress />;

  return (
    <Paper style={{ padding: 16 }}>
      {/* <Typography variant="h6" gutterBottom>
        Users
      </Typography> */}
       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">Users</Typography>
        <Button variant="contained" color="primary" onClick={handleCreateUser}>
          Create User
        </Button>
      </Box>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
                 <TableCell>
        <IconButton
          color="primary"
          onClick={() => handleEdit(user)}
        >
          <EditIcon />
        </IconButton>
        <IconButton
          color="error"
          onClick={() => handleDelete(user.id)}
        >
          <DeleteIcon />
        </IconButton>
      </TableCell>
              </TableRow>
            ))}
            {users.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No users found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default UserTable;
