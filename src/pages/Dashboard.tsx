import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  FileText, 
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { DashboardStats } from '../types';
import { motion } from 'motion/react';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="p-8 space-y-8 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-neutral-100 rounded-2xl" />
          ))}
        </div>
        <div className="h-96 bg-neutral-100 rounded-2xl" />
      </div>
    );
  }

  const statCards = [
    { label: 'Cotações Ativas', value: stats?.activeQuotes, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Economia Total', value: stats?.totalSavings, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Fornecedores', value: stats?.suppliersCount, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
        <p className="text-neutral-500 mt-1">Bem-vindo de volta ao BidHub</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-medium text-neutral-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-neutral-900">{stat.value}</h3>
            </div>
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center`}>
              <stat.icon size={24} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-neutral-900">Cotações Recentes</h2>
          <button className="text-emerald-600 text-sm font-medium hover:underline flex items-center gap-1">
            Ver todas <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral-50 text-neutral-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Título</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Data</th>
                <th className="px-6 py-4 font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {stats?.recentQuotes.map((quote) => (
                <tr key={quote.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-neutral-900">{quote.title}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                      quote.status === 'Finalizado' ? 'bg-emerald-100 text-emerald-700' :
                      quote.status === 'Em Aberto' ? 'bg-blue-100 text-blue-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {quote.status === 'Finalizado' && <CheckCircle2 size={14} />}
                      {quote.status === 'Em Aberto' && <Clock size={14} />}
                      {quote.status === 'Em Análise' && <AlertCircle size={14} />}
                      {quote.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-500 text-sm">{quote.date}</td>
                  <td className="px-6 py-4">
                    <button className="text-neutral-400 hover:text-emerald-600 transition-colors">
                      Detalhes
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
