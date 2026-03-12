// src/app/layout.js
import { AntdRegistry } from '@ant-design/nextjs-registry';
import './globals.css'; // этот файл пока оставим, он пригодится

export const metadata = {
  title: 'CRM для малого бизнеса', // название твоего проекта
  description: 'Наша CRM система',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        {/* AntdRegistry нужен, чтобы стили Ant Design работали корректно */}
        <AntdRegistry>{children}</AntdRegistry>
      </body>
    </html>
  );
}