import React from 'react';
import { Input } from 'antd';

const { Search } = Input;

const SearchBar = ({ onSearch }) => {
  return (
    <Search
      placeholder="Search by name, company, role or country"
      onChange={(e) => onSearch(e.target.value)}
      style={{ width: 400, marginBottom: 20 }}
      allowClear
    />
  );
};

export default SearchBar;
