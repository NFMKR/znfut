import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../auth';
import {
  LayoutDashboard,
  Image,
  FileText,
  Briefcase,
  Package,
  Newspaper,
  ShoppingBag,
  History,
  Building2,
  Users,
  MessageSquare,
  LogOut,
  Cpu,
} from 'lucide-react';

const nav = [
  { to: '/', icon: LayoutDashboard, label: '仪表盘' },
  { to: '/banners', icon: Image, label: '横幅管理' },
  { to: '/core-business', icon: Briefcase, label: '核心业务' },
  { to: '/products', icon: Package, label: '产品管理' },
  { to: '/news', icon: Newspaper, label: '新闻动态' },
  { to: '/mall', icon: ShoppingBag, label: '商城管理' },
  { to: '/rd-sections', icon: Cpu, label: '研发技术' },
  { to: '/milestones', icon: History, label: '发展历程' },
  { to: '/about-sections', icon: Building2, label: '关于我们' },
  { to: '/contact', icon: MessageSquare, label: '投诉建议管理' },
  { to: '/users', icon: Users, label: '用户管理' },
];

export default function Layout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-10 lg:gap-14">
            <Link
              to="/"
              className="text-lg font-medium text-gray-900 tracking-tight hover:text-brand transition-colors"
            >
              中能未来后台
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-2 text-[13px] font-medium tracking-wide transition-colors ${
                      isActive ? 'text-brand' : 'text-gray-500 hover:text-gray-900'
                    }`
                  }
                >
                  <item.icon size={15} />
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-[13px] text-gray-500 hover:text-gray-900 transition-colors font-medium"
          >
            <LogOut size={15} />
            退出登录
          </button>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <Outlet />
      </main>
    </div>
  );
}
