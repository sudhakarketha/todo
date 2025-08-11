import React from 'react';
import { Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import FullForm from './UserCreateForm'; // this is the full form logic you already wrote

const UserForm = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/users');
  };

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Create New User
      </Typography>
      <FullForm onSuccess={handleSuccess} />
    </>
  );
};

export default UserForm;
