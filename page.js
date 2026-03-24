import './globals.css';

export const metadata = {
  title: 'Ana Paula Valen | Psicóloga',
  description: 'Psicóloga com atuação em ansiedade, neurociência e mindfulness.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
