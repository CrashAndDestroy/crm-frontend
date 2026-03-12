'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layout, Menu, Typography, Tabs, Input, Select, Button, Space, Card, Avatar, Dropdown, Table, Tag, ConfigProvider, theme, Badge, Modal } from 'antd';
import {
  AppstoreOutlined,
  TeamOutlined,
  ShoppingOutlined,
  CheckSquareOutlined,
  PlusOutlined,
  SearchOutlined,
  FilterOutlined,
  EllipsisOutlined,
  LeftOutlined,
  RightOutlined,
  CalendarOutlined,
  PlusCircleOutlined,
} from '@ant-design/icons';

const { Sider, Header, Content } = Layout;
const { Title, Text } = Typography;

function KanbanCard({ color, title, subtitle, userName, amount, timeText }) {
  return (
    <Card
      size="small"
      styles={{
        body: { padding: 12 },
      }}
      style={{
        borderRadius: 10,
        borderTop: `3px solid ${color}`,
        boxShadow: '0 2px 10px rgba(15, 23, 42, 0.06)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ minWidth: 0 }}>
          <Text strong style={{ display: 'block' }} ellipsis>
            {title}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }} ellipsis>
            {subtitle}
          </Text>
        </div>
        <Dropdown
          menu={{
            items: [
              { key: 'open', label: 'Открыть' },
              { key: 'edit', label: 'Редактировать' },
              { key: 'delete', label: 'Удалить' },
            ],
          }}
          trigger={['click']}
        >
          <Button type="text" size="small" icon={<EllipsisOutlined />} />
        </Dropdown>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
        <Space size={8}>
          <Avatar size={22}>{userName?.[0] ?? 'U'}</Avatar>
          <Text style={{ fontSize: 12 }}>{userName}</Text>
        </Space>
        <Text strong style={{ fontSize: 12 }}>
          {amount}
        </Text>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 10,
        }}
      >
        <Space size={8}>
          <Button type="text" size="small" icon={<CalendarOutlined />} />
          <Button type="text" size="small" icon={<PlusCircleOutlined />} />
        </Space>
        <Text type="secondary" style={{ fontSize: 11 }}>
          {timeText}
        </Text>
      </div>
    </Card>
  );
}

function KanbanColumn({ title, countLabel, color, cards }) {
  return (
    <div style={{ width: 300, minWidth: 300 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <Text strong style={{ display: 'block' }}>
            {title}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {countLabel}
          </Text>
        </div>
        <Button type="text" size="small" icon={<EllipsisOutlined />} />
      </div>

      <Button block style={{ borderRadius: 8, marginBottom: 12 }} icon={<PlusOutlined />}>
        Добавить
      </Button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {cards.map((c) => (
          <KanbanCard key={c.id} color={color} {...c} />
        ))}
      </div>
    </div>
  );
}

export default function DealsPage() {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [stubOpen, setStubOpen] = useState(false);

  const columns = useMemo(
    () => [
      {
        key: 'lead',
        title: 'Лид',
        countLabel: '10,000 3 сделки',
        color: '#1677ff',
        cards: [
          {
            id: 'l1',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
          {
            id: 'l2',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
          {
            id: 'l3',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
        ],
      },
      {
        key: 'work',
        title: 'В работе',
        countLabel: '10,000 3 сделки',
        color: '#fa8c16',
        cards: [
          {
            id: 'w1',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
          {
            id: 'w2',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
          {
            id: 'w3',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
        ],
      },
      {
        key: 'done',
        title: 'Завершено',
        countLabel: '10,000 3 сделки',
        color: '#52c41a',
        cards: [
          {
            id: 'd1',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
          {
            id: 'd2',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
          {
            id: 'd3',
            title: 'Монтаж видео #7',
            subtitle: 'Самостоятельный клиент',
            userName: 'Максим Кац',
            amount: '10,000',
            timeText: 'Вчера, 19:08',
          },
        ],
      },
    ],
    []
  );

  const listData = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, index) => ({
        key: index + 1,
        name: 'text',
        contact: 'John Brown',
        company: 'John Brown',
        stage: ['green', 'geekblue', 'red'],
      })),
    []
  );

  const listColumns = useMemo(
    () => [
      {
        title: 'Название',
        dataIndex: 'name',
        sorter: (a, b) => String(a.name).localeCompare(String(b.name)),
      },
      {
        title: 'Контакт',
        dataIndex: 'contact',
        render: (value) => (
          <Button type="link" size="small" style={{ padding: 0 }}>
            {value}
          </Button>
        ),
        sorter: (a, b) => String(a.contact).localeCompare(String(b.contact)),
      },
      {
        title: 'Компания',
        dataIndex: 'company',
        render: (value) => (
          <Button type="link" size="small" style={{ padding: 0 }}>
            {value}
          </Button>
        ),
        sorter: (a, b) => String(a.company).localeCompare(String(b.company)),
      },
      {
        title: 'Стадия',
        dataIndex: 'stage',
        render: (tags) => (
          <Space size={[6, 6]} wrap>
            {tags.map((t) => (
              <Tag key={t} color={t} closable>
                {t}
              </Tag>
            ))}
          </Space>
        ),
      },
      {
        title: 'Действия',
        key: 'actions',
        render: () => (
          <Space size={10}>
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
              onClick={() => setStubOpen(true)}
            >
              Удалить
            </Button>
          </Space>
        ),
      },
    ],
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
            selectedKeys={['deals']}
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
                Сделки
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

          <Content style={{ padding: 16 }}>
            <div style={{ position: 'relative' }}>
              <Tabs
                defaultActiveKey="kanban"
                items={[
                  {
                    key: 'list',
                    label: 'Список',
                    children: (
                      <div
                        style={{
                          background: '#ffffff',
                          borderRadius: 12,
                          padding: 16,
                          boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
                        }}
                      >
                        <Table
                          size="small"
                          columns={listColumns}
                          dataSource={listData}
                          rowSelection={{
                            selectedRowKeys,
                            onChange: (keys) => setSelectedRowKeys(keys),
                          }}
                          pagination={{
                            pageSize: 10,
                            showSizeChanger: true,
                            pageSizeOptions: [10, 20, 50],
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
                        }}
                      >
                        {columns.map((col) => (
                          <KanbanColumn
                            key={col.key}
                            title={col.title}
                            countLabel={col.countLabel}
                            color={col.color}
                            cards={col.cards}
                          />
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

