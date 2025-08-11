import React, { useState } from 'react';
import UserForm from './UserForm';
import UserTable from './UserTable';
import { Button, Box } from '@mui/material';

const UserManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [reload, setReload] = useState(false);

  const handleToggleForm = () => {
    setShowForm((prev) => !prev);
  };

  const handleSuccess = () => {
    setReload((prev) => !prev); // reload user table
    setShowForm(false);         // close form after creation
  };

  return (
    <Box p={2}>
      <Button variant="contained" color="primary" onClick={handleToggleForm}>
        {showForm ? 'Close Form' : 'Create User'}
      </Button>

      {showForm && <UserForm onSuccess={handleSuccess} />}

      <UserTable key={reload} />
    </Box>
  );
};

export default UserManagement;
