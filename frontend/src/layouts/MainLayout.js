import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { BottomNav } from '../components/common/BottomNav';
import { DemoSwitcher } from '../components/common/DemoSwitcher';
import { ScrollToTop } from '../components/common/ScrollToTop';
export const MainLayout = () => {
    return (_jsxs("div", { className: "d-flex flex-column min-vh-100 position-relative", children: [_jsx(ScrollToTop, {}), _jsx(Navbar, {}), _jsx("main", { className: "flex-grow-1", children: _jsx(Outlet, {}) }), _jsx(Footer, {}), _jsx(BottomNav, {}), _jsx(DemoSwitcher, {})] }));
};
