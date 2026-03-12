'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ConfigProvider, theme, Form, Input, Button, Typography, Checkbox } from 'antd';

const { Title, Text } = Typography;

export default function LoginPage() {
  const router = useRouter();

  const onFinish = () => {
    router.push('/deals');
  };

  return (
    <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f5f5f5',
        }}
      >
        <div
          style={{
            width: 380,
            padding: '32px 32px 24px',
            borderRadius: 12,
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.12)',
            background: '#ffffff',
          }}
        >
          <div style={{ marginBottom: 24, textAlign: 'center' }}>
            <Title level={3} style={{ marginBottom: 8 }}>
              Вход в CRM
            </Title>
            <Text type="secondary">Введите свои данные, чтобы продолжить</Text>
          </div>

          <Form name="login" layout="vertical" initialValues={{ remember: true }} onFinish={onFinish} autoComplete="off">
            <Form.Item
              label="E-mail"
              name="email"
              rules={[
                { required: true, message: 'Введите e-mail' },
                { type: 'email', message: 'Некорректный e-mail' },
              ]}
            >
              <Input placeholder="you@example.com" />
            </Form.Item>

            <Form.Item label="Пароль" name="password" rules={[{ required: true, message: 'Введите пароль' }]}>
              <Input.Password placeholder="Введите пароль" />
            </Form.Item>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 16,
              }}
            >
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Запомнить меня</Checkbox>
              </Form.Item>
              <Button type="link" size="small">
                Забыли пароль?
              </Button>
            </div>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Войти
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </ConfigProvider>
  );
}

