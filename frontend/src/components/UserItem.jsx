import React from 'react';
import { Table, Button } from 'antd';

const UserList = ({ users, onDelete }) => {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'firstName',
      key: 'firstName',
      render: (text, record) => `${record.firstName} ${record.lastName}`
    },
    {
      title: 'Company',
      dataIndex: ['company', 'name'],
      key: 'company'
    },
    {
      title: 'Role',
      dataIndex: ['company', 'title'],
      key: 'role'
    },
    {
      title: 'Country',
      dataIndex: ['address', 'country'],
      key: 'country'
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button danger onClick={() => onDelete(record.id)}>
          Delete
        </Button>
      )
    }
  ];

  return <Table columns={columns} dataSource={users} rowKey="id" />;
};

export default UserList;