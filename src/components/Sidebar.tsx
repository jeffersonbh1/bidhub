import React from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  Truck, 
  Package, 
  UserCircle, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  Users
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { user, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const generalItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'buyer', 'supplier'] },
    { id: 'products', label: 'Catálogo', icon: Package, roles: ['admin', 'buyer', 'supplier'] },
    { id: 'profile', label: 'Meu Perfil', icon: UserCircle, roles: ['admin', 'buyer', 'supplier'] },
  ];

  const adminItems = [
    { id: 'buyers', label: 'Compradores', icon: Building2, roles: ['admin'] },
    { id: 'suppliers', label: 'Fornecedores', icon: Truck, roles: ['admin'] },
    { id: 'employees', label: 'Funcionários', icon: Users, roles: ['admin'] },
  ];

  const filteredGeneral = generalItems.filter(item => item.roles.includes(user?.role || ''));
  const filteredAdmin = adminItems.filter(item => item.roles.includes(user?.role || ''));

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? '80px' : '260px' }}
      className="h-screen bg-white border-r border-neutral-200 flex flex-col sticky top-0"
    >
      <div className="p-6 flex items-center justify-between">
        {!isCollapsed && (
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-bold text-emerald-600 tracking-tight"
          >
            BidHub
          </motion.h1>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-neutral-100 rounded-lg transition-colors text-neutral-500"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-6 mt-4 overflow-y-auto">
        <div className="space-y-2">
          {!isCollapsed && <p className="px-3 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Geral</p>}
          {filteredGeneral.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-emerald-50 text-emerald-700 font-medium'
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
              }`}
            >
              <item.icon size={22} />
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {item.label}
                </motion.span>
              )}
            </button>
          ))}
        </div>

        {filteredAdmin.length > 0 && (
          <div className="space-y-2">
            {!isCollapsed && <p className="px-3 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Administração</p>}
            {filteredAdmin.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-emerald-50 text-emerald-700 font-medium'
                    : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
                }`}
              >
                <item.icon size={22} />
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-neutral-100">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 p-3 rounded-xl text-neutral-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
        >
          <LogOut size={22} />
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Sair
            </motion.span>
          )}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
