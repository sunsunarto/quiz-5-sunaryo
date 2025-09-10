"use client";
import React from 'react';
import { Form, Input, DatePicker, Radio, Select, Button, Table, message } from 'antd';

const { Option } = Select;

function Home () {
  const onFinish = (values) => {
    console.log('Form Data:', values);
    message.success('Registration successful!');
  };

  const columns = [
    {
      title: 'Full Name',
      dataIndex: 'fullName',
      key: 'fullName',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      sorter: (a, b) => a.score - b.score,
    },
  ];

  const sampleData = [
    { key: '1', fullName: 'Alice', email: 'alice@example.com', score: 88 },
    { key: '2', fullName: 'Budi', email: 'budi@example.com', score: 92 },
  ];

  return (
    <div className="dark:invert">
      <Form
        layout="vertical"
        onFinish={onFinish}
        style={{ maxWidth: 600, margin: '0 auto' }}
      >
        <Form.Item
          label="Full Name"
          name="fullName"
          rules={[{ required: true, message: 'Please enter your full name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Please enter a valid email address' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Date of Birth"
          name="dob"
          rules={[{ required: true, message: 'Please select your date of birth' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          label="Gender"
          name="gender"
          rules={[{ required: true, message: 'Please select your gender' }]}
        >
          <Radio.Group>
            <Radio value="Male">Male</Radio>
            <Radio value="Female">Female</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          label="Grade"
          name="grade"
          rules={[{ required: true, message: 'Please select your grade' }]}
        >
          <Select placeholder="Select grade">
            <Option value="X">X</Option>
            <Option value="XI">XI</Option>
            <Option value="XII">XII</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Extracurricular Activity"
          name="activity"
          rules={[{ required: true, message: 'Please select an activity' }]}
        >
          <Select placeholder="Select activity">
            <Option value="Basketball">Basketball</Option>
            <Option value="Futsal">Futsal</Option>
            <Option value="Music">Music</Option>
            <Option value="Flag Raising Team">Flag Raising Team</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Register
          </Button>
        </Form.Item>
      </Form>

      <Table
        columns={columns}
        dataSource={sampleData}
        pagination={false}
        style={{ marginTop: 40 }}
      />
    </div>
  );
};

export default Home;
