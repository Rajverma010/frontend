import { useState } from 'react';
import api from '../api';

interface AddUserProps {
  onUserAdded?: () => void;
}

export default function AddUser({ onUserAdded }: AddUserProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/users', { name, email });
      alert('User added!');
      setName('');
      setEmail('');
      if (onUserAdded) onUserAdded();
    } catch (err: any) {
      if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert('Error adding user');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
      <button type="submit">Add User</button>
    </form>
  );
}
