'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layout, Menu, Typography, Input, Button, Space, Table, Avatar, Modal, Form, Select, ConfigProvider, theme, Badge } from 'antd';
import {
  AppstoreOutlined,
  TeamOutlined,
  ShoppingOutlined,
  CheckSquareOutlined,
  PlusOutlined,
  SearchOutlined,
  LeftOutlined,
  RightOutlined,
} from '@ant-design/icons';

const { Sider, Header, Content } = Layout;
const { Title, Text } = Typography;

const data = Array.from({ length: 10 }).map((_, index) => ({
  key: index + 1,
  name: 'text',
  phone: 'text',
  email: 'text',
  company: 'John Brown',
}));

export default function ContactsPage() {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [createForm] = Form.useForm();
  const [stubOpen, setStubOpen] = useState(false);

  const columns = [
    {
      title: 'Имя',
      dataIndex: 'name',
    },
    {
      title: 'Телефон',
      dataIndex: 'phone',
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'Компания',
      dataIndex: 'company',
      render: (value) => (
        <Button type="link" size="small" style={{ padding: 0 }}>
          {value}
        </Button>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_, record) => (
        <Space size={8}>
          <Button
            type="link"
            size="small"
            style={{ padding: 0 }}
            onClick={() => setStubOpen(true)}
          >
            Добавить сделку
          </Button>
          <Button
            type="link"
            size="small"
            danger
            style={{ padding: 0 }}
            onClick={() => {
              setDeleteTarget(record);
              setIsDeleteOpen(true);
            }}
          >
            Удалить
          </Button>
        </Space>
      ),
    },
  ];

  const companyOptions = [
    { value: 'john-brown', label: 'John Brown' },
    { value: 'example', label: 'Example LLC' },
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: { colorBgLayout: '#f5f5f5' },
      }}
    >
      <Layout style={{ minHeight: '100vh' }}>
        <Sider
          collapsible
          collapsed={collapsed}
          trigger={null}
          width={220}
          className="crm-sider"
          style={{
            background: '#ffffff',
            borderRight: '1px solid rgba(5, 5, 5, 0.06)',
          }}
        >
          <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Badge color="#1677ff" />
            {!collapsed && <Text strong>Ant Design Pro</Text>}
          </div>

          <Menu
            mode="inline"
            selectedKeys={['contacts']}
            onClick={({ key }) => {
              if (key === 'dashboard') router.push('/dashboard');
              if (key === 'contacts') router.push('/contacts');
              if (key === 'deals') router.push('/deals');
              if (key === 'tasks') router.push('/tasks');
            }}
            items={[
              { key: 'dashboard', icon: <AppstoreOutlined />, label: 'Дашборд' },
              { key: 'contacts', icon: <TeamOutlined />, label: 'Контакты' },
              { key: 'deals', icon: <ShoppingOutlined />, label: 'Сделки' },
              { key: 'tasks', icon: <CheckSquareOutlined />, label: 'Задачи' },
            ]}
          />

          <Button
            aria-label={collapsed ? 'Развернуть меню' : 'Свернуть меню'}
            onClick={() => setCollapsed((v) => !v)}
            shape="circle"
            type="default"
            style={{
              position: 'absolute',
              right: -14,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.14)',
            }}
            icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
          />

          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 10, padding: 12 }}>
            <Space size={10} style={{ width: '100%', justifyContent: collapsed ? 'center' : 'flex-start' }}>
              <Avatar size={28}>Д</Avatar>
              {!collapsed && (
                <div style={{ lineHeight: 1.1 }}>
                  <Text style={{ display: 'block', fontSize: 12 }}>Дударев Никита</Text>
                </div>
              )}
            </Space>
          </div>
        </Sider>

        <Layout>
          <Header
            style={{
              background: '#ffffff',
              padding: '0 16px',
              borderBottom: '1px solid rgba(5, 5, 5, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              height: 56,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Title level={4} style={{ margin: 0 }}>
                Контакты
              </Title>
            </div>

            <Space size={10}>
              <Button onClick={() => setStubOpen(true)}>Импорт из CSV</Button>
              <Input
                placeholder="Поиск..."
                prefix={<SearchOutlined />}
                allowClear
                style={{ width: 220 }}
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  createForm.resetFields();
                  setIsCreateOpen(true);
                }}
              >
                Добавить
              </Button>
            </Space>
          </Header>

          <Content style={{ padding: 16 }}>
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 12,
                  padding: 16,
                  boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
                }}
              >
                <Title level={5} style={{ marginBottom: 16 }}>
                  Список контактов
                </Title>

                <Table
                  size="small"
                  columns={columns}
                  dataSource={data}
                  pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    pageSizeOptions: [10, 20, 50],
                  }}
                />
              </div>
            </div>
          </Content>
        </Layout>
      </Layout>

      <Modal
        title="Новый контакт"
        open={isCreateOpen}
        onCancel={() => setIsCreateOpen(false)}
        okText="OK"
        onOk={() => {
          createForm.submit();
        }}
        destroyOnClose
      >
        <Form
          form={createForm}
          layout="vertical"
          preserve={false}
          onFinish={() => {
            setIsCreateOpen(false);
          }}
        >
          <Form.Item label="Имя:" name="name" rules={[{ required: true, message: 'Введите имя' }]}>
            <Input placeholder="example" />
          </Form.Item>
          <Form.Item label="Телефон:" name="phone">
            <Input placeholder="example" />
          </Form.Item>
          <Form.Item
            label="Email:"
            name="email"
            rules={[{ type: 'email', message: 'Некорректный email' }]}
          >
            <Input placeholder="example" />
          </Form.Item>
          <Form.Item label="Компания:" name="company">
            <Select placeholder="Please Select" options={companyOptions} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        open={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        footer={[
          <Button key="no" onClick={() => setIsDeleteOpen(false)}>
            Нет
          </Button>,
          <Button
            key="yes"
            type="primary"
            onClick={() => {
              setIsDeleteOpen(false);
              setDeleteTarget(null);
            }}
          >
            Да
          </Button>,
        ]}
        centered
        width={520}
      >
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 999,
              border: '1px solid rgba(250, 173, 20, 0.45)',
              color: '#faad14',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              flex: '0 0 auto',
              marginTop: 2,
            }}
          >
            !
          </div>
          <div style={{ minWidth: 0 }}>
            <Text strong style={{ display: 'block', marginBottom: 6 }}>
              Уверены что хотите удалить данный контакт?
            </Text>
            <Text type="secondary">
              Это может повлиять на зависимые сущности
              {deleteTarget?.name ? `: ${deleteTarget.name}` : ''}
            </Text>
          </div>
        </div>
      </Modal>

      <Modal
        open={stubOpen}
        onCancel={() => setStubOpen(false)}
        footer={[
          <Button key="ok" type="primary" onClick={() => setStubOpen(false)}>
            OK
          </Button>,
        ]}
        centered
        title="Функция в разработке"
      >
        <Text>Эта кнопка пока не подключена к логике. Здесь будет реальный функционал позже.</Text>
      </Modal>
    </ConfigProvider>
  );
}

