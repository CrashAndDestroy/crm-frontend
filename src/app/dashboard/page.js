'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layout, Menu, Typography, Button, Space, Card, Avatar, ConfigProvider, theme, Badge, Modal } from 'antd';
import { AppstoreOutlined, TeamOutlined, ShoppingOutlined, CheckSquareOutlined } from '@ant-design/icons';

const { Sider, Header, Content } = Layout;
const { Title, Text } = Typography;

export default function DashboardPage() {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [stubOpen, setStubOpen] = useState(false);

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
            selectedKeys={['dashboard']}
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
          >
            {collapsed ? '>' : '<'}
          </Button>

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
                Дашборд
              </Title>
            </div>

            <Space size={10}>
              <Button onClick={() => setStubOpen(true)}>Импорт из CSV</Button>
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
                  minHeight: 260,
                }}
              >
                <Space size={16} style={{ width: '100%' }}>
                  {[1, 2, 3].map((key) => (
                    <Card
                      key={key}
                      style={{
                        flex: 1,
                        borderRadius: 10,
                      }}
                      bodyStyle={{ padding: '20px 24px' }}
                    >
                      <Text strong style={{ display: 'block', marginBottom: 12, textAlign: 'center' }}>
                        Контакты
                      </Text>
                      <Text style={{ display: 'block', textAlign: 'center', fontSize: 18 }}>150</Text>
                    </Card>
                  ))}
                </Space>
              </div>
            </div>
          </Content>
        </Layout>
      </Layout>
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

