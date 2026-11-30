import { Title } from '@mantine/core';
import { BrowserRouter, Route, Routes } from 'react-router';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Title>DeskPulse</Title>} />
      </Routes>
    </BrowserRouter>
  );
}
