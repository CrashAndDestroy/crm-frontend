'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layout, Menu, Typography, Tabs, Input, Select, Button, Space, Avatar, ConfigProvider, theme, Badge, Calendar, Modal } from 'antd';
import {
  AppstoreOutlined,
  TeamOutlined,
  ShoppingOutlined,
  CheckSquareOutlined,
  PlusOutlined,
  SearchOutlined,
  FilterOutlined,
  LeftOutlined,
  RightOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { Sider, Header, Content } = Layout;
const { Title, Text } = Typography;

const tasks = [
  {
    id: 1,
    date: '2026-02-17',
    title: 'Название',
  },
  {
    id: 2,
    date: '2026-02-22',
    title: 'Название',
    description: 'Короткое описание',
    color: '#1677ff',
  },
  {
    id: 3,
    date: '2026-02-28',
    title: 'Название',
    color: '#fa8c16',
  },
];

const boardColumns = [
  {
    key: 'pending',
    title: 'В ожидании',
    color: '#1677ff',
  },
  {
    key: 'in-progress',
    title: 'В работе',
    color: '#fa8c16',
  },
  {
    key: 'done',
    title: 'Выполнены',
    color: '#52c41a',
  },
];

export default function TasksPage() {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mode, setMode] = useState('month');
  const [value, setValue] = useState(dayjs('2026-02-17'));
  const [stubOpen, setStubOpen] = useState(false);

  const tasksByDate = useMemo(() => {
    const map = new Map();
    tasks.forEach((t) => {
      const key = dayjs(t.date).format('YYYY-MM-DD');
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(t);
    });
    return map;
  }, []);

  const dateCellRender = (date) => {
    const key = date.format('YYYY-MM-DD');
    const list = tasksByDate.get(key) ?? [];
    if (!list.length) return null;

    return (
      <div style={{ marginTop: 4 }}>
        {list.map((item, index) => (
          <div
            key={item.id}
            style={{
              height: 3,
              borderRadius: 999,
              background: item.color || '#1677ff',
              marginBottom: index === list.length - 1 ? 0 : 3,
            }}
          />
        ))}
      </div>
    );
  };

  const kanbanColumns = useMemo(
    () =>
      boardColumns.map((col) => ({
        ...col,
        tasks: [
          {
            id: `${col.key}-1`,
            title: 'Название',
            description: 'Короткое описание',
            date: '15.01.2026',
            color: col.color,
          },
          {
            id: `${col.key}-2`,
            title: 'Название',
            date: '15.01.2026',
            color: col.color,
          },
          {
            id: `${col.key}-3`,
            title: 'Название',
            date: '15.01.2026',
            color: col.color,
          },
        ],
      })),
    []
  );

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
            selectedKeys={['tasks']}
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
                Задачи
              </Title>
            </div>

            <Space size={10}>
              <Input
                placeholder="operation"
                prefix={<SearchOutlined />}
                allowClear
                style={{ width: 240 }}
              />
              <Select
                defaultValue="filter"
                style={{ width: 110 }}
                options={[{ value: 'filter', label: 'Фильтр' }]}
                suffixIcon={<FilterOutlined />}
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setStubOpen(true)}
              >
                Добавить
              </Button>
            </Space>
          </Header>

          <Content style={{ padding: 16, display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
              <Tabs
                defaultActiveKey="calendar"
                className="crm-flex-tabs"
                style={{ flex: 1, minHeight: 0 }}
                items={[
                  {
                    key: 'calendar',
                    label: 'Календарь',
                    children: (
                      <div
                        style={{
                          background: '#ffffff',
                          borderRadius: 12,
                          padding: 16,
                          boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
                          height: '100%',
                        }}
                      >
                        <Calendar
                          value={value}
                          onChange={setValue}
                          mode={mode}
                          onPanelChange={(v, m) => {
                            setValue(v);
                            setMode(m);
                          }}
                          fullscreen
                          dateCellRender={dateCellRender}
                          headerRender={({ value: current, onChange }) => {
                            const year = current.year();
                            const monthIndex = current.month();
                            const months = [
                              'Jan',
                              'Feb',
                              'Mar',
                              'Apr',
                              'May',
                              'Jun',
                              'Jul',
                              'Aug',
                              'Sep',
                              'Oct',
                              'Nov',
                              'Dec',
                            ];
                            return (
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'flex-end',
                                  alignItems: 'center',
                                  gap: 8,
                                  marginBottom: 8,
                                }}
                              >
                                <Select
                                  size="small"
                                  value={year}
                                  style={{ width: 90 }}
                                  options={Array.from({ length: 5 }).map((_, i) => {
                                    const y = 2024 + i;
                                    return { value: y, label: y };
                                  })}
                                  onChange={(y) => {
                                    const newVal = current.year(y);
                                    onChange(newVal);
                                  }}
                                />
                                <Select
                                  size="small"
                                  value={monthIndex}
                                  style={{ width: 80 }}
                                  options={months.map((m, idx) => ({ value: idx, label: m }))}
                                  onChange={(m) => {
                                    const newVal = current.month(m);
                                    onChange(newVal);
                                  }}
                                />
                                <Select
                                  size="small"
                                  value="month"
                                  style={{ width: 80 }}
                                  options={[
                                    { value: 'month', label: 'Month' },
                                    { value: 'year', label: 'Year' },
                                  ]}
                                  onChange={(m) => {
                                    setMode(m);
                                  }}
                                />
                              </div>
                            );
                          }}
                        />
                      </div>
                    ),
                  },
                  {
                    key: 'kanban',
                    label: 'Канбан',
                    children: (
                      <div
                        style={{
                          display: 'flex',
                          gap: 24,
                          alignItems: 'flex-start',
                          overflowX: 'auto',
                          paddingBottom: 10,
                          height: '100%',
                        }}
                      >
                        {kanbanColumns.map((col) => (
                          <div key={col.key} style={{ width: 300, minWidth: 300 }}>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginBottom: 12,
                              }}
                            >
                              <div>
                                <Text strong style={{ display: 'block' }}>
                                  {col.title}
                                </Text>
                              </div>
                              <Button type="text" size="small">
                                {/* заглушка, пока без логики */}
                                <span style={{ marginRight: 4 }}>Добавить</span>
                              </Button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                              {col.tasks.map((task) => (
                                <div
                                  key={task.id}
                                  style={{
                                    borderRadius: 10,
                                    border: '1px solid #f0f0f0',
                                    boxShadow: '0 2px 10px rgba(15, 23, 42, 0.06)',
                                    padding: 12,
                                    position: 'relative',
                                  }}
                                >
                                  <div
                                    style={{
                                      position: 'absolute',
                                      top: 0,
                                      left: 0,
                                      right: 0,
                                      height: 3,
                                      borderRadius: '10px 10px 0 0',
                                      background: task.color,
                                    }}
                                  />
                                  <div style={{ minHeight: 40, marginTop: 6 }}>
                                    <Text strong style={{ display: 'block' }}>
                                      {task.title}
                                    </Text>
                                    {task.description && (
                                      <Text type="secondary" style={{ fontSize: 12 }}>
                                        {task.description}
                                      </Text>
                                    )}
                                  </div>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      marginTop: 10,
                                    }}
                                  >
                                    <Space size={6}>
                                      <span
                                        style={{
                                          width: 16,
                                          height: 16,
                                          borderRadius: 3,
                                          borderLeft: `3px solid ${task.color}`,
                                          borderTop: '1px solid #e5e5e5',
                                          borderRight: '1px solid #e5e5e5',
                                          borderBottom: '1px solid #e5e5e5',
                                        }}
                                      />
                                      <Text style={{ fontSize: 12 }}>{task.date}</Text>
                                    </Space>
                                    <Avatar size={22}>Д</Avatar>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ),
                  },
                ]}
              />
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

