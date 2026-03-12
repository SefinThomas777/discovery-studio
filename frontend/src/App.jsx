import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import Discovery from './pages/Discovery';
import Output from './pages/Output';

export default function App() {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/discovery" element={<Discovery />} />
                    <Route path="/output" element={<Output />} />
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
}
