import React from 'react';
import { Table, Button } from 'antd';

const UserList = ({ users = [], onDelete }) => {
  const columns = [
    {
      title: 'Name',
      key: 'name',
      render: (_, record) => `${record.firstName} ${record.lastName}`
    },
    {
      title: 'Company',
      dataIndex: 'companyName',
      key: 'company'
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role'
    },
    {
      title: 'Country',
      dataIndex: 'country',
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
