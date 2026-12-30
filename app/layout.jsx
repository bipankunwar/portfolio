import './globals.css'

export const metadata = {
  title: 'Portfolio | IT Student & Aspiring Software Developer',
  description: 'The portfolio of an IT student and aspiring software developer in Kathmandu, Nepal. Explore skills, academic work, and get in touch.',
  keywords: ['portfolio', 'BCSIT', 'software developer', 'Kathmandu', 'IT student'],
}

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
