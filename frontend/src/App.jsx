import React, { useEffect, useState } from 'react';
import { Layout, Typography, Spin } from 'antd';
import { fetchUsers } from './api/api';
import SearchBar from  './components/SearchBox'
import UserActions from './components/UserActions';
import UserList from './components/UserList';

const { Header, Content } = Layout;
const { Title } = Typography;

const STATIC_USER = {
  id: 'local-1',
  firstName: 'Local',
  lastName: 'User',
  companyName: 'Local Corp',
  role: 'Developer',
  country: 'India'
};

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    const data = await fetchUsers();
    setUsers(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSearch = (term) => setSearchTerm(term.toLowerCase());

  const handleAddUser = () => setUsers([STATIC_USER, ...users]);

  const handleDeleteUser = (id) => setUsers(users.filter(u => u.id !== id));

  const filteredUsers = (users || []).filter(u =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(searchTerm) ||
    u.companyName?.toLowerCase().includes(searchTerm) ||
    u.role?.toLowerCase().includes(searchTerm) ||
    u.country?.toLowerCase().includes(searchTerm)
  );

  return (
    <Layout style={{ minHeight: '100vh', padding: 20 }}>
      <Header style={{ background: '#fff', padding: 0, marginBottom: 20 }}>
        <Title level={2} style={{ margin: 0 }}>User Management</Title>
      </Header>
      <Content>
        <UserActions onAdd={handleAddUser} onRefresh={loadUsers} />
        <SearchBar onSearch={handleSearch} />
        {loading ? <Spin size="large" /> : <UserList users={filteredUsers} onDelete={handleDeleteUser} />}
      </Content>
    </Layout>
  );
};

export default App;
