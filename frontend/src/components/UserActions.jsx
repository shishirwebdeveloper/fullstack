import React from 'react';
import { Button, Space } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';

const UserActions = ({ onAdd, onRefresh }) => {
  return (
    <Space style={{ marginBottom: 20 }}>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
        Add User
      </Button>
      <Button icon={<ReloadOutlined />} onClick={onRefresh}>
        Refresh
      </Button>
    </Space>
  );
};

export default UserActions;
