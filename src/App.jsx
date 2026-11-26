import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  Kanban,
  Table as TableIcon,
  Plus,
  RotateCcw,
  TrendingUp,
  DollarSign,
  Users,
  Target,
  Filter,
  Calendar,
  ArrowRight,
  Search,
  Download,
  Edit,
  Trash2,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Clock,
  ChevronDown,
  Award,
  BarChart3,
  PieChart,
  X,
  Briefcase,
  Phone,
  Mail,
  Building2,
  User,
  Tag,
  Sparkles,
  ChevronRight,
  Check,
  Bell,
  Lock,
  LogOut,
  Settings,
  Bot,
  Send,
  Share2,
  FileText,
  Printer,
  Key,
  ShieldCheck,
  UserPlus,
  Compass,
  ArrowUpRight,
  UserCheck
} from 'lucide-react';

// ==========================================
// SEED DATA (18 Realistic Brazilian B2B Deals)
// ==========================================
const INITIAL_DEALS = [
  {
    id: 'DEAL-1001',
    empresa: 'TechNova Soluções',
    contato_nome: 'Ana Souza',
    contato_email: 'ana.souza@technova.com.br',
    contato_telefone: '(11) 98765-4321',
    vendedor_responsavel: 'Camila Rocha',
    origem: 'Inbound',
    etapa_funil: 'Venda Ganha',
    valor_estimado: 45000,
    probabilidade: 100,
    motivo_perda: '',
    data_criacao: '2026-06-12',
    data_atualizacao: '2026-06-28',
    proximo_followup: '2026-11-20',
    observacoes: [
      { id: 1, data: '2026-06-15 14:30', texto: 'Reunião de apresentação realizada. Cliente demonstrou alto interesse na plataforma Enterprise.', autor: 'Camila Rocha' },
      { id: 2, data: '2026-06-28 10:00', texto: 'Contrato assinado via DocuSign! Onboarding agendado.', autor: 'Camila Rocha' }
    ]
  },
  {
    id: 'DEAL-1002',
    empresa: 'LogiTrack Brasil',
    contato_nome: 'Rafael Mendes',
    contato_email: 'rafael@logitrack.com.br',
    contato_telefone: '(41) 99123-8877',
    vendedor_responsavel: 'Rafael Mendes',
    origem: 'Rede Social',
    etapa_funil: 'Proposta Enviada',
    valor_estimado: 68000,
    probabilidade: 75,
    motivo_perda: '',
    data_criacao: '2026-10-05',
    data_atualizacao: '2026-11-12',
    proximo_followup: '2026-11-18', // Overdue
    observacoes: [
      { id: 1, data: '2026-10-10 09:15', texto: 'Inbound qualificado via LinkedIn Ads. Proposta comercial enviada.', autor: 'Rafael Mendes' }
    ]
  },
  {
    id: 'DEAL-1003',
    empresa: 'Grupo Horizonte Alimentos',
    contato_nome: 'Carlos Eduardo',
    contato_email: 'carlos@grupohorizonte.com.br',
    contato_telefone: '(31) 98455-1122',
    vendedor_responsavel: 'Bruno Costa',
    origem: 'Indicação',
    etapa_funil: 'Venda Ganha',
    valor_estimado: 85000,
    probabilidade: 100,
    motivo_perda: '',
    data_criacao: '2026-07-20',
    data_atualizacao: '2026-08-14',
    proximo_followup: '2026-11-25',
    observacoes: [
      { id: 1, data: '2026-08-14 16:45', texto: 'Venda fechada por recomendação da matriz. Licença anual paga à vista.', autor: 'Bruno Costa' }
    ]
  },
  {
    id: 'DEAL-1004',
    empresa: 'FinPay Pagamentos',
    contato_nome: 'Mariana Lima',
    contato_email: 'mariana.lima@finpay.io',
    contato_telefone: '(11) 97788-3344',
    vendedor_responsavel: 'Juliana Alves',
    origem: 'Rede Social',
    etapa_funil: 'Lead Qualificado',
    valor_estimado: 32000,
    probabilidade: 40,
    motivo_perda: '',
    data_criacao: '2026-11-02',
    data_atualizacao: '2026-11-15',
    proximo_followup: '2026-11-24',
    observacoes: [
      { id: 1, data: '2026-11-05 11:20', texto: 'Interação no Instagram B2B. SDR agendou demo técnica com CTO.', autor: 'Juliana Alves' }
    ]
  },
  {
    id: 'DEAL-1005',
    empresa: 'AgroVerde S.A.',
    contato_nome: 'Roberto Dias',
    contato_email: 'roberto@agroverde.com.br',
    contato_telefone: '(62) 99811-4455',
    vendedor_responsavel: 'Camila Rocha',
    origem: 'Evento',
    etapa_funil: 'Proposta Enviada',
    valor_estimado: 95000,
    probabilidade: 70,
    motivo_perda: '',
    data_criacao: '2026-09-15',
    data_atualizacao: '2026-11-10',
    proximo_followup: '2026-11-20', // Overdue
    observacoes: [
      { id: 1, data: '2026-09-20 15:00', texto: 'Contato inicial realizado na Feira AgroTech 2026.', autor: 'Camila Rocha' }
    ]
  },
  {
    id: 'DEAL-1006',
    empresa: 'Clínica VidaMais',
    contato_nome: 'Dra. Patricia Gomes',
    contato_email: 'patricia@vidamais.com.br',
    contato_telefone: '(21) 99333-2211',
    vendedor_responsavel: 'Rafael Mendes',
    origem: 'Parceiros',
    etapa_funil: 'Venda Ganha',
    valor_estimado: 18500,
    probabilidade: 100,
    motivo_perda: '',
    data_criacao: '2026-08-10',
    data_atualizacao: '2026-09-02',
    proximo_followup: '2026-12-01',
    observacoes: [
      { id: 1, data: '2026-09-02 10:30', texto: 'Fechamento rápido após indicação de parceiro de integração ERP.', autor: 'Rafael Mendes' }
    ]
  },
  {
    id: 'DEAL-1007',
    empresa: 'Construtora Alfa',
    contato_nome: 'Eng. Fernando Ribeiro',
    contato_email: 'fernando@construtoraalfa.com.br',
    contato_telefone: '(11) 98111-9900',
    vendedor_responsavel: 'Bruno Costa',
    origem: 'Outbound',
    etapa_funil: 'Prospect',
    valor_estimado: 110000,
    probabilidade: 20,
    motivo_perda: '',
    data_criacao: '2026-11-10',
    data_atualizacao: '2026-11-10',
    proximo_followup: '2026-11-23', // Today
    observacoes: [
      { id: 1, data: '2026-11-10 11:00', texto: 'Mapeamento de conta realizado. Decisor identificado.', autor: 'Bruno Costa' }
    ]
  },
  {
    id: 'DEAL-1008',
    empresa: 'Varejo Express',
    contato_nome: 'Lucas Martins',
    contato_email: 'lucas@varejoexpress.com',
    contato_telefone: '(19) 98711-2233',
    vendedor_responsavel: 'Juliana Alves',
    origem: 'Inbound',
    etapa_funil: 'Perdido',
    valor_estimado: 28000,
    probabilidade: 0,
    motivo_perda: 'Preço',
    data_criacao: '2026-06-18',
    data_atualizacao: '2026-07-05',
    proximo_followup: '2026-07-05',
    observacoes: [
      { id: 1, data: '2026-07-05 16:00', texto: 'Cliente optou por concorrente com preço 30% inferior.', autor: 'Juliana Alves' }
    ]
  },
  {
    id: 'DEAL-1009',
    empresa: 'Nexus Cloud Lab',
    contato_nome: 'Vanessa Castro',
    contato_email: 'vcastro@nexuscloud.com.br',
    contato_telefone: '(11) 99444-5566',
    vendedor_responsavel: 'Camila Rocha',
    origem: 'Rede Social',
    etapa_funil: 'Lead Qualificado',
    valor_estimado: 54000,
    probabilidade: 50,
    motivo_perda: '',
    data_criacao: '2026-10-12',
    data_atualizacao: '2026-11-14',
    proximo_followup: '2026-11-26',
    observacoes: [
      { id: 1, data: '2026-11-14 09:30', texto: 'Lead engajado via campanha no LinkedIn. Demo realizada com sucesso.', autor: 'Camila Rocha' }
    ]
  },
  {
    id: 'DEAL-1010',
    empresa: 'Solar Energy Brasil',
    contato_nome: 'Marcos Vinicius',
    contato_email: 'mvinicius@solarenergy.com.br',
    contato_telefone: '(48) 98822-7711',
    vendedor_responsavel: 'Rafael Mendes',
    origem: 'Indicação',
    etapa_funil: 'Venda Ganha',
    valor_estimado: 75000,
    probabilidade: 100,
    motivo_perda: '',
    data_criacao: '2026-09-01',
    data_atualizacao: '2026-09-29',
    proximo_followup: '2026-12-05',
    observacoes: [
      { id: 1, data: '2026-09-29 11:15', texto: 'Contrato aprovado pelo departamento jurídico.', autor: 'Rafael Mendes' }
    ]
  },
  {
    id: 'DEAL-1011',
    empresa: 'Eduka Plataforma',
    contato_nome: 'Prof. Gabriel Santos',
    contato_email: 'gabriel@eduka.edu.br',
    contato_telefone: '(31) 99222-8899',
    vendedor_responsavel: 'Bruno Costa',
    origem: 'Evento',
    etapa_funil: 'Prospect',
    valor_estimado: 22000,
    probabilidade: 25,
    motivo_perda: '',
    data_criacao: '2026-11-14',
    data_atualizacao: '2026-11-14',
    proximo_followup: '2026-11-27',
    observacoes: [
      { id: 1, data: '2026-11-14 17:00', texto: 'Troca de contatos na EdTech Conference. Enviado e-mail de introdução.', autor: 'Bruno Costa' }
    ]
  },
  {
    id: 'DEAL-1012',
    empresa: 'BioSaúde Farma',
    contato_nome: 'Renata Vasconcelos',
    contato_email: 'renata@biosaude.com.br',
    contato_telefone: '(11) 98333-4455',
    vendedor_responsavel: 'Juliana Alves',
    origem: 'Outbound',
    etapa_funil: 'Proposta Enviada',
    valor_estimado: 42000,
    probabilidade: 65,
    motivo_perda: '',
    data_criacao: '2026-10-22',
    data_atualizacao: '2026-11-08',
    proximo_followup: '2026-11-15', // Overdue
    observacoes: [
      { id: 1, data: '2026-11-08 14:20', texto: 'Proposta customizada entregue ao diretor de compras.', autor: 'Juliana Alves' }
    ]
  },
  {
    id: 'DEAL-1013',
    empresa: 'Transportes Veloz',
    contato_nome: 'Sergio Barbosa',
    contato_email: 'sergio@tveloz.com.br',
    contato_telefone: '(81) 99666-5544',
    vendedor_responsavel: 'Camila Rocha',
    origem: 'Outbound',
    etapa_funil: 'Perdido',
    valor_estimado: 60000,
    probabilidade: 0,
    motivo_perda: 'Concorrência',
    data_criacao: '2026-07-08',
    data_atualizacao: '2026-08-01',
    proximo_followup: '2026-08-01',
    observacoes: [
      { id: 1, data: '2026-08-01 10:00', texto: 'Perdido para concorrente devido a suporte presencial.', autor: 'Camila Rocha' }
    ]
  },
  {
    id: 'DEAL-1014',
    empresa: 'Metalúrgica Real',
    contato_nome: 'Humberto Silva',
    contato_email: 'humberto@metalurgicareal.com.br',
    contato_telefone: '(11) 98700-1122',
    vendedor_responsavel: 'Bruno Costa',
    origem: 'Parceiros',
    etapa_funil: 'Venda Ganha',
    valor_estimado: 88000,
    probabilidade: 100,
    motivo_perda: '',
    data_criacao: '2026-10-18',
    data_atualizacao: '2026-11-05',
    proximo_followup: '2026-12-10',
    observacoes: [
      { id: 1, data: '2026-11-05 15:30', texto: 'Contrato assinado com sucesso!', autor: 'Bruno Costa' }
    ]
  },
  {
    id: 'DEAL-1015',
    empresa: 'SmartRetail Analytics',
    contato_nome: 'Beatriz Mendez',
    contato_email: 'beatriz@smartretail.com',
    contato_telefone: '(11) 97122-3344',
    vendedor_responsavel: 'Rafael Mendes',
    origem: 'Rede Social',
    etapa_funil: 'Lead Qualificado',
    valor_estimado: 38000,
    probabilidade: 45,
    motivo_perda: '',
    data_criacao: '2026-11-05',
    data_atualizacao: '2026-11-18',
    proximo_followup: '2026-11-25',
    observacoes: [
      { id: 1, data: '2026-11-18 11:00', texto: 'Inbound gerado por webinar promovido no YouTube/LinkedIn.', autor: 'Rafael Mendes' }
    ]
  },
  {
    id: 'DEAL-1016',
    empresa: 'Inova T.I. Systems',
    contato_nome: 'Alexandre Peixoto',
    contato_email: 'alexandre@inovati.com.br',
    contato_telefone: '(21) 98877-6655',
    vendedor_responsavel: 'Juliana Alves',
    origem: 'Evento',
    etapa_funil: 'Perdido',
    valor_estimado: 15000,
    probabilidade: 0,
    motivo_perda: 'Sem orçamento',
    data_criacao: '2026-08-25',
    data_atualizacao: '2026-09-10',
    proximo_followup: '2026-09-10',
    observacoes: [
      { id: 1, data: '2026-09-10 14:00', texto: 'Verba congelada pela diretoria.', autor: 'Juliana Alves' }
    ]
  },
  {
    id: 'DEAL-1017',
    empresa: 'Consultoria Sigma',
    contato_nome: 'Tânia Duarte',
    contato_email: 'tania@consultoriasigma.com.br',
    contato_telefone: '(11) 99111-2233',
    vendedor_responsavel: 'Camila Rocha',
    origem: 'Outbound',
    etapa_funil: 'Prospect',
    valor_estimado: 52000,
    probabilidade: 15,
    motivo_perda: '',
    data_criacao: '2026-11-18',
    data_atualizacao: '2026-11-18',
    proximo_followup: '2026-11-30',
    observacoes: [
      { id: 1, data: '2026-11-18 10:00', texto: 'Contato prospectado via LinkedIn Sales Navigator.', autor: 'Camila Rocha' }
    ]
  },
  {
    id: 'DEAL-1018',
    empresa: 'MaxSeguros B2B',
    contato_nome: 'Guilherme Siqueira',
    contato_email: 'guilherme@maxseguros.com.br',
    contato_telefone: '(11) 97444-1100',
    vendedor_responsavel: 'Rafael Mendes',
    origem: 'Indicação',
    etapa_funil: 'Venda Ganha',
    valor_estimado: 90000,
    probabilidade: 100,
    motivo_perda: '',
    data_criacao: '2026-11-01',
    data_atualizacao: '2026-11-19',
    proximo_followup: '2026-12-15',
    observacoes: [
      { id: 1, data: '2026-11-19 16:20', texto: 'Fechamento rápido e contrato ativado.', autor: 'Rafael Mendes' }
    ]
  }
];

const INITIAL_COMPANIES = [
  { id: 'COMP-1', nome: 'TechNova Soluções', cnpj: '12.345.678/0001-90', setor: 'Tecnologia & SaaS', cidade: 'São Paulo - SP', contato_principal: 'Ana Souza' },
  { id: 'COMP-2', nome: 'LogiTrack Brasil', cnpj: '98.765.432/0001-10', setor: 'Logística & Transportes', cidade: 'Curitiba - PR', contato_principal: 'Rafael Mendes' },
  { id: 'COMP-3', nome: 'Grupo Horizonte Alimentos', cnpj: '45.111.222/0001-33', setor: 'Indústria Alimentícia', cidade: 'Belo Horizonte - MG', contato_principal: 'Carlos Eduardo' },
  { id: 'COMP-4', nome: 'FinPay Pagamentos', cnpj: '33.999.888/0001-55', setor: 'Fintech & Serviços', cidade: 'São Paulo - SP', contato_principal: 'Mariana Lima' },
  { id: 'COMP-5', nome: 'AgroVerde S.A.', cnpj: '77.888.999/0001-44', setor: 'Agronegócio', cidade: 'Goiânia - GO', contato_principal: 'Roberto Dias' }
];

const INITIAL_REPS_LIST = [
  { id: 'REP-1', nome: 'Camila Rocha', perfil: 'Gestor', cargo: 'Gestora Comercial', email: 'camila.rocha@helus.com.br', meta_mensal: 250000, status: 'Ativo' },
  { id: 'REP-2', nome: 'Rafael Mendes', perfil: 'Executivo', cargo: 'Executivo de Contas', email: 'rafael.mendes@helus.com.br', meta_mensal: 220000, status: 'Ativo' },
  { id: 'REP-3', nome: 'Bruno Costa', perfil: 'Vendedor', cargo: 'Vendedor B2B', email: 'bruno.costa@helus.com.br', meta_mensal: 200000, status: 'Ativo' },
  { id: 'REP-4', nome: 'Juliana Alves', perfil: 'Administrador', cargo: 'Administradora CRM', email: 'juliana.alves@helus.com.br', meta_mensal: 150000, status: 'Ativo' }
];

const USER_PROFILES = ['Vendedor', 'Executivo', 'Gestor', 'Administrador'];
const DEFAULT_ORIGINS = ['Outbound', 'Inbound', 'Indicação', 'Evento', 'Parceiros', 'Rede Social'];
const STAGES = ['Prospect', 'Lead Qualificado', 'Proposta Enviada', 'Venda Ganha', 'Perdido'];
const REPS = ['Camila Rocha', 'Rafael Mendes', 'Bruno Costa', 'Juliana Alves'];
const LOST_REASONS = ['Preço', 'Concorrência', 'Sem orçamento', 'Sem retorno', 'Timing / Projeto adiado'];

const TODAY_STR = '2026-11-23';

// Formatting Helpers
const formatBRL = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

const formatDate = (isoStr) => {
  if (!isoStr) return '-';
  const clean = isoStr.split('T')[0];
  const parts = clean.split('-');
  if (parts.length !== 3) return isoStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

const getFollowupStatus = (dateStr) => {
  if (!dateStr) return { label: 'Sem data', style: 'bg-slate-100 text-slate-600 border-slate-200' };
  const d = dateStr.split('T')[0];
  if (d < TODAY_STR) {
    return { label: 'Atrasado', style: 'bg-rose-50 text-rose-700 border-rose-200 font-semibold' };
  } else if (d === TODAY_STR) {
    return { label: 'Hoje', style: 'bg-amber-50 text-amber-700 border-amber-200 font-semibold' };
  } else {
    return { label: 'No prazo', style: 'bg-slate-50 text-slate-600 border-slate-200' };
  }
};

const getStageBadgeStyle = (stage) => {
  switch (stage) {
    case 'Prospect': return 'bg-sky-50 text-sky-700 border-sky-200';
    case 'Lead Qualificado': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    case 'Proposta Enviada': return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Venda Ganha': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Perdido': return 'bg-rose-50 text-rose-700 border-rose-200';
    default: return 'bg-slate-50 text-slate-600 border-slate-200';
  }
};

const getOriginBadgeStyle = (origin) => {
  switch (origin) {
    case 'Rede Social': return 'bg-pink-50 text-pink-700 border-pink-200 font-bold';
    case 'Inbound': return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'Outbound': return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Indicação': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Evento': return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Parceiros': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    default: return 'bg-slate-50 text-slate-600 border-slate-200';
  }
};

const getAvatarInitials = (name) => {
  if (!name) return 'HE';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return parts[0].substring(0, 2).toUpperCase();
};

export default function App() {
  // Atualiza o título da guia do navegador para "Helus"
  useEffect(() => {
    document.title = 'Helus';
  }, []);

  // ------------------------------------------
  // AUTH & USER PERSISTENCE STATE
  // ------------------------------------------
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('helus_current_user');
      return saved ? JSON.parse(saved) : {
        nome: 'Camila Rocha',
        email: 'camila.rocha@helus.com.br',
        perfil: 'Gestor',
        cargo: 'Gestora Comercial B2B',
        telefone: '(11) 99888-7766',
        departamento: 'Vendas Enterprise',
        meta_mensal: 300000
      };
    } catch (e) {
      return null;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem('helus_is_authenticated') === 'true';
    } catch (e) {
      return true;
    }
  });

  // Main Deals state
  const [deals, setDeals] = useState(() => {
    try {
      const local = localStorage.getItem('helus_deals_v3');
      return local ? JSON.parse(local) : INITIAL_DEALS;
    } catch (e) {
      return INITIAL_DEALS;
    }
  });

  // Auxiliary Registrations (Companies & Reps & Origins)
  const [companies, setCompanies] = useState(() => {
    try {
      const saved = localStorage.getItem('helus_companies');
      return saved ? JSON.parse(saved) : INITIAL_COMPANIES;
    } catch (e) {
      return INITIAL_COMPANIES;
    }
  });

  const [repsList, setRepsList] = useState(() => {
    try {
      const saved = localStorage.getItem('helus_reps');
      return saved ? JSON.parse(saved) : INITIAL_REPS_LIST;
    } catch (e) {
      return INITIAL_REPS_LIST;
    }
  });

  const [originsList, setOriginsList] = useState(() => {
    try {
      const saved = localStorage.getItem('helus_origins');
      return saved ? JSON.parse(saved) : DEFAULT_ORIGINS;
    } catch (e) {
      return DEFAULT_ORIGINS;
    }
  });

  // Navigation Tab: 'dashboard' | 'kanban' | 'table' | 'relatorios' | 'notificacoes' | 'meu_perfil' | 'cadastros'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toastMsg, setToastMsg] = useState(null);

  // Dropdowns & Drawer states
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationMenuOpen, setIsNotificationMenuOpen] = useState(false);
  
  // Modals state
  const [isDealModalOpen, setIsDealModalOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  
  const [isLostReasonModalOpen, setIsLostReasonModalOpen] = useState(false);
  const [pendingLostChange, setPendingLostChange] = useState(null);

  const [isNotesDrawerOpen, setIsNotesDrawerOpen] = useState(false);
  const [selectedDealForNotes, setSelectedDealForNotes] = useState(null);
  const [newNoteText, setNewNoteText] = useState('');

  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [dealToDelete, setDealToDelete] = useState(null);

  const [isResetPasswordModalOpen, setIsResetPasswordModalOpen] = useState(false);

  // AI Assistant Chat State
  const [isAiOpen, setIsAiOpen] = useState(false);

  // Save changes to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('helus_deals_v3', JSON.stringify(deals));
      localStorage.setItem('helus_companies', JSON.stringify(companies));
      localStorage.setItem('helus_reps', JSON.stringify(repsList));
      localStorage.setItem('helus_origins', JSON.stringify(originsList));
      localStorage.setItem('helus_is_authenticated', isAuthenticated ? 'true' : 'false');
      if (currentUser) {
        localStorage.setItem('helus_current_user', JSON.stringify(currentUser));
      }
    } catch (e) {
      console.error(e);
    }
  }, [deals, companies, repsList, originsList, isAuthenticated, currentUser]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsProfileDropdownOpen(false);
    showToast('Você saiu da sessão no Helus.');
  };

  const resetDemoData = () => {
    setDeals(INITIAL_DEALS);
    setCompanies(INITIAL_COMPANIES);
    setRepsList(INITIAL_REPS_LIST);
    setOriginsList(DEFAULT_ORIGINS);
    showToast('Dados de demonstração do Helus restaurados!');
  };

  // Dynamically generate Notifications from Deals
  const notifications = useMemo(() => {
    const list = [];
    let id = 1;

    // Overdue followups
    deals.forEach((d) => {
      if (d.proximo_followup && d.proximo_followup < TODAY_STR && d.etapa_funil !== 'Perdido' && d.etapa_funil !== 'Venda Ganha') {
        list.push({
          id: id++,
          tipo: 'Atrasos',
          titulo: `Follow-up atrasado: ${d.empresa}`,
          descricao: `Ação agendada com ${d.contato_nome} para ${formatDate(d.proximo_followup)} pendente.`,
          data: d.proximo_followup,
          lida: false,
          dealId: d.id,
          actionLabel: 'Abrir histórico e reagendar'
        });
      }
    });

    // Recent Won Deals
    deals.filter(d => d.etapa_funil === 'Venda Ganha').slice(0, 4).forEach((d) => {
      list.push({
        id: id++,
        tipo: 'Vendas',
        titulo: `🎉 Nova Venda Ganha: ${d.empresa}`,
        descricao: `Contrato de ${formatBRL(d.valor_estimado)} fechado por ${d.vendedor_responsavel}.`,
        data: d.data_atualizacao || d.data_criacao,
        lida: true,
        dealId: d.id,
        actionLabel: 'Ver detalhes do fechamento'
      });
    });

    // System Notification
    list.push({
      id: id++,
      tipo: 'Sistema',
      titulo: 'Assistente Helus AI ativo',
      descricao: 'Clique aqui para abrir o Helus AI e analisar seu funil, metas e oportunidades.',
      data: TODAY_STR,
      lida: false,
      openAi: true,
      actionLabel: 'Conversar com Helus AI'
    });

    return list;
  }, [deals]);

  const [notificationsState, setNotificationsState] = useState([]);

  useEffect(() => {
    setNotificationsState(notifications);
  }, [notifications.length]);

  const unreadNotificationsCount = useMemo(() => {
    return notificationsState.filter(n => !n.lida).length;
  }, [notificationsState]);

  const markAllNotificationsRead = () => {
    setNotificationsState(notificationsState.map(n => ({ ...n, lida: true })));
    showToast('Todas as notificações foram marcadas como lidas.');
  };

  // Navegação interativa ao clicar na notificação
  const handleNotificationClick = (notif) => {
    setNotificationsState((prev) =>
      prev.map((item) => (item.id === notif.id ? { ...item, lida: true } : item))
    );
    setIsNotificationMenuOpen(false);

    if (notif.openAi) {
      setIsAiOpen(true);
      return;
    }

    if (notif.dealId) {
      const targetDeal = deals.find((d) => d.id === notif.dealId);
      if (targetDeal) {
        setActiveTab('table');
        setSelectedDealForNotes(targetDeal);
        setIsNotesDrawerOpen(true);
        showToast(`Abrindo interação de "${targetDeal.empresa}"`);
      }
    }
  };

  // CRUD Oportunidades
  const handleSaveDeal = (formData) => {
    const isEdit = !!formData.id;
    let updatedDeals;

    if (isEdit) {
      updatedDeals = deals.map((d) => (d.id === formData.id ? { ...formData, data_atualizacao: new Date().toISOString().split('T')[0] } : d));
      showToast(`Oportunidade "${formData.empresa}" atualizada!`);
    } else {
      const newId = `DEAL-${1000 + deals.length + 1}`;
      const newDeal = {
        ...formData,
        id: newId,
        data_criacao: formData.data_criacao || new Date().toISOString().split('T')[0],
        data_atualizacao: new Date().toISOString().split('T')[0],
        observacoes: formData.observacoes || [{ id: Date.now(), data: `${new Date().toISOString().split('T')[0]} 09:00`, texto: 'Oportunidade criada no Helus.', autor: formData.vendedor_responsavel }]
      };
      updatedDeals = [newDeal, ...deals];
      showToast(`Oportunidade "${newDeal.empresa}" criada no Helus!`);
    }

    setDeals(updatedDeals);
    setIsDealModalOpen(false);
    setEditingDeal(null);
  };

  const handleStageChange = (dealId, targetStage, customReason = '') => {
    const deal = deals.find((d) => d.id === dealId);
    if (!deal) return;

    if (targetStage === 'Perdido' && !customReason && deal.etapa_funil !== 'Perdido') {
      setPendingLostChange({ dealId, targetStage });
      setIsLostReasonModalOpen(true);
      return;
    }

    const updated = deals.map((d) => {
      if (d.id === dealId) {
        let prob = d.probabilidade;
        if (targetStage === 'Venda Ganha') prob = 100;
        if (targetStage === 'Perdido') prob = 0;

        const noteText = targetStage === 'Perdido' 
          ? `Status alterado para Perdido. Motivo: ${customReason || d.motivo_perda || 'Não informado'}`
          : `Status alterado de ${d.etapa_funil} para ${targetStage}.`;

        const newNotes = [
          ...(d.observacoes || []),
          { id: Date.now(), data: `${new Date().toISOString().split('T')[0]} 12:00`, texto: noteText, autor: d.vendedor_responsavel }
        ];

        return {
          ...d,
          etapa_funil: targetStage,
          probabilidade: prob,
          motivo_perda: targetStage === 'Perdido' ? (customReason || d.motivo_perda) : '',
          data_atualizacao: new Date().toISOString().split('T')[0],
          observacoes: newNotes
        };
      }
      return d;
    });

    setDeals(updated);
    showToast(`Oportunidade "${deal.empresa}" movida para ${targetStage}!`);
  };

  const confirmLostReason = (reason, note) => {
    if (!pendingLostChange) return;
    const { dealId } = pendingLostChange;
    const deal = deals.find((d) => d.id === dealId);

    const updated = deals.map((d) => {
      if (d.id === dealId) {
        const newNotes = [...(d.observacoes || [])];
        if (note.trim()) {
          newNotes.push({ id: Date.now(), data: `${new Date().toISOString().split('T')[0]} 12:00`, texto: `Nota de Perda: ${note}`, autor: d.vendedor_responsavel });
        }
        newNotes.push({ id: Date.now() + 1, data: `${new Date().toISOString().split('T')[0]} 12:00`, texto: `Perdido por motivo: ${reason}`, autor: d.vendedor_responsavel });

        return {
          ...d,
          etapa_funil: 'Perdido',
          probabilidade: 0,
          motivo_perda: reason,
          data_atualizacao: new Date().toISOString().split('T')[0],
          observacoes: newNotes
        };
      }
      return d;
    });

    setDeals(updated);
    setIsLostReasonModalOpen(false);
    setPendingLostChange(null);
    showToast(`Oportunidade "${deal?.empresa}" arquivada como Perdida.`);
  };

  const handleDeleteDeal = () => {
    if (!dealToDelete) return;
    setDeals(deals.filter((d) => d.id !== dealToDelete.id));
    setIsDeleteConfirmOpen(false);
    showToast(`Oportunidade "${dealToDelete.empresa}" removida.`);
    setDealToDelete(null);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNoteText.trim() || !selectedDealForNotes) return;

    const newNoteObj = {
      id: Date.now(),
      data: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`,
      texto: newNoteText.trim(),
      autor: selectedDealForNotes.vendedor_responsavel || currentUser?.nome || 'Usuário Helu'
    };

    const updatedDeals = deals.map((d) => {
      if (d.id === selectedDealForNotes.id) {
        const updatedObs = [newNoteObj, ...(d.observacoes || [])];
        const updatedDeal = { ...d, observacoes: updatedObs, data_atualizacao: new Date().toISOString().split('T')[0] };
        setSelectedDealForNotes(updatedDeal);
        return updatedDeal;
      }
      return d;
    });

    setDeals(updatedDeals);
    setNewNoteText('');
    showToast('Nova anotação gravada no histórico.');
  };

  // If not authenticated, render Login/Cadastro Screen
  if (!isAuthenticated) {
    return (
      <AuthScreen
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setIsAuthenticated(true);
          showToast(`Bem-vindo ao Helus, ${user.nome}!`);
        }}
      />
    );
  }

  return (
    <div className="flex h-screen bg-slate-900 font-sans text-slate-800 antialiased overflow-hidden">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl border border-slate-700 animate-bounce">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span className="text-sm font-medium">{toastMsg}</span>
        </div>
      )}

      {/* SIDEBAR FIXA - BRANDING HELUS */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 font-black text-xl tracking-tighter">
              H
            </div>
            <div>
              <h1 className="font-extrabold text-white text-xl tracking-tight leading-none flex items-center gap-1">
                Helus <span className="text-[10px] bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded-md font-mono">B2B</span>
              </h1>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">CRM Inteligente</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="p-4">
          <button
            onClick={() => { setEditingDeal(null); setIsDealModalOpen(true); }}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/30 transition duration-150 ease-in-out cursor-pointer active:scale-95"
          >
            <Plus className="w-5 h-5" />
            <span>Nova Oportunidade</span>
          </button>
        </div>

        {/* Navigation Menu (Administração por último) */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {/* 1. Dashboard */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition ${
              activeTab === 'dashboard'
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard Executivo</span>
          </button>

          {/* 2. Pipeline */}
          <button
            onClick={() => setActiveTab('kanban')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition ${
              activeTab === 'kanban'
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Kanban className="w-4 h-4" />
            <span>Pipeline</span>
            <span className="ml-auto bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-full font-mono">
              {deals.filter(d => d.etapa_funil !== 'Perdido' && d.etapa_funil !== 'Venda Ganha').length}
            </span>
          </button>

          {/* 3. Base de Oportunidades */}
          <button
            onClick={() => setActiveTab('table')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition ${
              activeTab === 'table'
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <TableIcon className="w-4 h-4" />
            <span>Oportunidades</span>
            <span className="ml-auto bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-full font-mono">
              {deals.length}
            </span>
          </button>

          {/* 4. Relatórios */}
          <button
            onClick={() => setActiveTab('relatorios')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition ${
              activeTab === 'relatorios'
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Relatórios Gerenciais</span>
          </button>

          {/* 5. Notificações */}
          <button
            onClick={() => setActiveTab('notificacoes')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition ${
              activeTab === 'notificacoes'
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Notificações</span>
            {unreadNotificationsCount > 0 && (
              <span className="ml-auto bg-pink-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* 6. Meu Perfil */}
          <button
            onClick={() => setActiveTab('meu_perfil')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition ${
              activeTab === 'meu_perfil'
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Meu Perfil</span>
          </button>

          {/* 7. Administração (Última aba) */}
          <button
            onClick={() => setActiveTab('cadastros')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition ${
              activeTab === 'cadastros'
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Administração</span>
          </button>
        </nav>

        {/* Footer info & Reset Demo */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={resetDemoData}
            className="w-full flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800 py-2 px-3 rounded-lg transition border border-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Resetar Dados Demo</span>
          </button>
          
          <div className="text-[10px] text-slate-500 text-center font-mono">
            Helus B2B v3.1 • 2026
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50 text-slate-900 overflow-hidden relative">
        {/* TOP HEADER BAR WITH PROFILE MENU & NOTIFICATION BELL */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 shadow-xs z-20">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
              {activeTab === 'dashboard' && 'Dashboard Executivo & Indicadores'}
              {activeTab === 'kanban' && 'Pipeline Comercial'}
              {activeTab === 'table' && 'Gestão de Base de Oportunidades'}
              {activeTab === 'relatorios' && 'Relatórios e Performance'}
              {activeTab === 'notificacoes' && 'Central de Alertas & Notificações'}
              {activeTab === 'meu_perfil' && 'Meu Perfil & Configurações de Conta'}
              {activeTab === 'cadastros' && 'Administração & Cadastros Auxiliares'}
            </h2>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-4">
            {/* Helus AI Quick Status Badge */}
            <button
              onClick={() => setIsAiOpen(true)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-xl hover:bg-indigo-100 transition cursor-pointer text-xs font-semibold"
            >
              <Bot className="w-4 h-4 text-indigo-600 animate-pulse" />
              <span>Helus AI Assistente</span>
            </button>

            {/* Notifications Bell Dropdown Icon */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationMenuOpen(!isNotificationMenuOpen)}
                className="p-2 text-slate-500 hover:text-indigo-600 rounded-xl hover:bg-slate-100 transition relative cursor-pointer"
                title="Notificações"
              >
                <Bell className="w-5 h-5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-pink-500 rounded-full border-2 border-white"></span>
                )}
              </button>

              {/* Notification Quick Preview Dropdown */}
              {isNotificationMenuOpen && (
                <div
                  onMouseLeave={() => setIsNotificationMenuOpen(false)}
                  className="absolute right-0 top-10 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl z-40 p-4 text-xs space-y-3 animate-in fade-in zoom-in-95 duration-150"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-800 text-sm">Notificações Helus</span>
                    <button
                      onClick={() => { setActiveTab('notificacoes'); setIsNotificationMenuOpen(false); }}
                      className="text-indigo-600 font-semibold hover:underline text-[11px]"
                    >
                      Ver todas ({notificationsState.length})
                    </button>
                  </div>

                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {notificationsState.slice(0, 4).map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => handleNotificationClick(n)}
                        className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-100 hover:border-indigo-200 space-y-1 transition cursor-pointer group"
                      >
                        <div className="font-bold text-slate-800 group-hover:text-indigo-700 flex items-center justify-between">
                          <span>{n.titulo}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 shrink-0" />
                        </div>
                        <div className="text-slate-600 text-[11px]">{n.descricao}</div>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={markAllNotificationsRead}
                    className="w-full text-center text-slate-500 hover:text-slate-800 font-medium pt-1 text-[11px]"
                  >
                    Marcar todas como lidas
                  </button>
                </div>
              )}
            </div>

            {/* USER AVATAR & PROFILE DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center gap-2.5 pl-3 py-1 rounded-xl hover:bg-slate-100 transition cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
                  {getAvatarInitials(currentUser?.nome)}
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-extrabold text-slate-800 leading-tight">{currentUser?.nome}</div>
                  <div className="text-[10px] text-indigo-600 font-bold">{currentUser?.perfil || 'Gestor'}</div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileDropdownOpen && (
                <div
                  onMouseLeave={() => setIsProfileDropdownOpen(false)}
                  className="absolute right-0 top-12 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl z-40 py-2 text-xs divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-150"
                >
                  {/* Dropdown Header User Info */}
                  <div className="px-4 py-3 bg-slate-50/70">
                    <div className="font-bold text-slate-900 text-sm">{currentUser?.nome}</div>
                    <div className="text-slate-500 text-[11px]">{currentUser?.email}</div>
                    <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                      <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-md text-[10px] font-bold">
                        Perfil: {currentUser?.perfil || 'Gestor'}
                      </span>
                      <span className="bg-slate-200/70 text-slate-700 px-2 py-0.5 rounded-md text-[10px] font-semibold">
                        {currentUser?.cargo}
                      </span>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="py-1">
                    <button
                      onClick={() => { setActiveTab('meu_perfil'); setIsProfileDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-slate-700 flex items-center gap-2.5 font-medium transition"
                    >
                      <User className="w-4 h-4 text-indigo-600" />
                      <span>Meu Perfil & Dados</span>
                    </button>

                    <button
                      onClick={() => { setIsResetPasswordModalOpen(true); setIsProfileDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-slate-700 flex items-center gap-2.5 font-medium transition"
                    >
                      <Key className="w-4 h-4 text-amber-600" />
                      <span>Resetar / Alterar Senha</span>
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="py-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2.5 hover:bg-rose-50 text-rose-600 flex items-center gap-2.5 font-bold transition"
                    >
                      <LogOut className="w-4 h-4 text-rose-600" />
                      <span>Sair da Tela (Logout)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* VIEW ROUTER */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
          {activeTab === 'dashboard' && (
            <DashboardView deals={deals} repsList={repsList} originsList={originsList} />
          )}

          {activeTab === 'kanban' && (
            <KanbanView
              deals={deals}
              onStageChange={handleStageChange}
              onEditDeal={(deal) => { setEditingDeal(deal); setIsDealModalOpen(true); }}
              onOpenNotes={(deal) => { setSelectedDealForNotes(deal); setIsNotesDrawerOpen(true); }}
            />
          )}

          {activeTab === 'table' && (
            <TableView
              deals={deals}
              onEditDeal={(deal) => { setEditingDeal(deal); setIsDealModalOpen(true); }}
              onOpenNotes={(deal) => { setSelectedDealForNotes(deal); setIsNotesDrawerOpen(true); }}
              onDeleteDeal={(deal) => { setDealToDelete(deal); setIsDeleteConfirmOpen(true); }}
              onStageChange={handleStageChange}
            />
          )}

          {activeTab === 'cadastros' && (
            <CadastrosView
              companies={companies}
              setCompanies={setCompanies}
              repsList={repsList}
              setRepsList={setRepsList}
              originsList={originsList}
              setOriginsList={setOriginsList}
              showToast={showToast}
            />
          )}

          {activeTab === 'relatorios' && (
            <RelatoriosView deals={deals} repsList={repsList} originsList={originsList} />
          )}

          {activeTab === 'notificacoes' && (
            <NotificacoesView
              notifications={notificationsState}
              onMarkAllRead={markAllNotificationsRead}
              onNotificationClick={handleNotificationClick}
            />
          )}

          {activeTab === 'meu_perfil' && (
            <MeuPerfilView
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              onOpenPasswordModal={() => setIsResetPasswordModalOpen(true)}
              showToast={showToast}
            />
          )}
        </main>
      </div>

      {/* FLOATING AGENT IA ASSISTANT (HELUS AI - BOTTOM RIGHT) */}
      <HeluAiAssistantFloating
        deals={deals}
        repsList={repsList}
        isOpen={isAiOpen}
        setIsOpen={setIsAiOpen}
      />

      {/* MODALS & DRAWERS */}
      {isDealModalOpen && (
        <DealFormModal
          deal={editingDeal}
          originsList={originsList}
          onSave={handleSaveDeal}
          onClose={() => { setIsDealModalOpen(false); setEditingDeal(null); }}
        />
      )}

      {isLostReasonModalOpen && (
        <LostReasonModal
          onConfirm={confirmLostReason}
          onClose={() => { setIsLostReasonModalOpen(false); setPendingLostChange(null); }}
        />
      )}

      {isNotesDrawerOpen && selectedDealForNotes && (
        <NotesDrawer
          deal={selectedDealForNotes}
          newNoteText={newNoteText}
          setNewNoteText={setNewNoteText}
          onAddNote={handleAddNote}
          onClose={() => { setIsNotesDrawerOpen(false); setSelectedDealForNotes(null); }}
        />
      )}

      {isDeleteConfirmOpen && dealToDelete && (
        <DeleteConfirmModal
          deal={dealToDelete}
          onConfirm={handleDeleteDeal}
          onClose={() => { setIsDeleteConfirmOpen(false); setDealToDelete(null); }}
        />
      )}

      {isResetPasswordModalOpen && (
        <ResetPasswordModal
          onClose={() => setIsResetPasswordModalOpen(false)}
          showToast={showToast}
        />
      )}
    </div>
  );
}

// ==========================================
// AUTHENTICATION SCREEN (LOGIN & CADASTRO)
// ==========================================
function AuthScreen({ onLoginSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [email, setEmail] = useState('camila.rocha@helus.com.br');
  const [password, setPassword] = useState('123456');
  const [nome, setNome] = useState('');
  const [perfil, setPerfil] = useState('Gestor');
  const [cargo, setCargo] = useState('Gestora Comercial B2B');
  const [telefone, setTelefone] = useState('(11) 98877-6655');

  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    onLoginSuccess({
      nome: email.includes('camila') ? 'Camila Rocha' : 'Usuário Helus',
      email: email,
      perfil: perfil,
      cargo: cargo || `${perfil} Comercial`,
      telefone: telefone,
      departamento: 'Vendas Enterprise',
      meta_mensal: 250000
    });
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (!nome || !email || !password) return;

    onLoginSuccess({
      nome,
      email,
      perfil,
      cargo: cargo || perfil,
      telefone,
      departamento: 'Comercial B2B',
      meta_mensal: 200000
    });
  };

  const handleDemoLogin = (demoPerfil = 'Gestor') => {
    onLoginSuccess({
      nome: 'Camila Rocha',
      email: 'camila.rocha@helus.com.br',
      perfil: demoPerfil,
      cargo: `${demoPerfil} Comercial B2B`,
      telefone: '(11) 99888-7766',
      departamento: 'Diretoria Comercial',
      meta_mensal: 300000
    });
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center p-4 font-sans text-slate-800">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-800/20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Brand Header */}
        <div className="bg-slate-900 p-8 text-center text-white relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-indigo-500/30 font-black text-3xl mx-auto mb-3">
            H
          </div>
          <h1 className="text-2xl font-black tracking-tight">Helus</h1>
          <p className="text-xs text-slate-400 mt-1">Plataforma Inteligente de Vendas & Conversão B2B</p>
        </div>

        {/* Tab Toggle Login vs Signup */}
        {mode !== 'forgot' && (
          <div className="flex border-b border-slate-200 bg-slate-50">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-3 text-xs font-bold transition border-b-2 ${
                mode === 'login'
                  ? 'border-indigo-600 text-indigo-600 bg-white'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Entrar na Conta
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-3 text-xs font-bold transition border-b-2 ${
                mode === 'signup'
                  ? 'border-indigo-600 text-indigo-600 bg-white'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Criar Nova Conta
            </button>
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 space-y-4">
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">E-mail Corporativo</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2.5 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    placeholder="voce@empresa.com.br"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Perfil de Acesso</label>
                <select
                  value={perfil}
                  onChange={(e) => setPerfil(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-slate-900 font-bold focus:outline-none"
                >
                  {USER_PROFILES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700">Senha</label>
                  <button
                    type="button"
                    onClick={() => { setMode('forgot'); setForgotSent(false); }}
                    className="text-indigo-600 hover:underline text-[11px] font-semibold"
                  >
                    Esqueci minha senha
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2.5 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-600/30 transition text-sm cursor-pointer"
              >
                Acessar Helus
              </button>

              <div className="relative my-3">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold text-slate-400"><span className="bg-white px-2">acesso rápido demo</span></div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {USER_PROFILES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleDemoLogin(p)}
                    className="py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 font-bold transition flex items-center justify-center gap-1.5 border border-slate-200 text-[11px]"
                  >
                    <UserCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>Demo {p}</span>
                  </button>
                ))}
              </div>
            </form>
          )}

          {mode === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nome Completo *</label>
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none"
                  placeholder="Ex: Camila Rocha"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">E-mail Corporativo *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none"
                  placeholder="camila@suaempresa.com.br"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Perfil *</label>
                  <select
                    value={perfil}
                    onChange={(e) => setPerfil(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-bold focus:outline-none"
                  >
                    {USER_PROFILES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Telefone</label>
                  <input
                    type="text"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Cargo / Função</label>
                <input
                  type="text"
                  value={cargo}
                  onChange={(e) => setCargo(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Senha *</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-600/30 transition text-sm cursor-pointer mt-2"
              >
                Cadastrar e Começar
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <div className="space-y-4 text-xs">
              <div className="text-center">
                <h3 className="font-bold text-slate-800 text-base">Recuperação de Senha</h3>
                <p className="text-slate-500 mt-1">Informe seu e-mail para receber as instruções.</p>
              </div>

              {forgotSent ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <div className="font-bold">E-mail de recuperação enviado!</div>
                  <div className="text-[11px]">Verifique a caixa de entrada de {forgotEmail} para redefinir sua senha.</div>
                  <button
                    onClick={() => setMode('login')}
                    className="mt-2 text-indigo-600 font-bold underline text-xs"
                  >
                    Voltar ao Login
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">E-mail Cadastrado</label>
                    <input
                      type="email"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-slate-900 focus:outline-none"
                      placeholder="seu.email@empresa.com.br"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
                  >
                    Enviar Instruções
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="w-full py-2 text-slate-500 hover:text-slate-800 font-medium text-center block"
                  >
                    Cancelar e Voltar
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT 1: DASHBOARD EXECUTIVO
// ==========================================
function DashboardView({ deals, repsList, originsList }) {
  const [periodFilter, setPeriodFilter] = useState('all'); // 'all' | 'this_month' | 'last_quarter' | 'year' | 'custom'
  const [customStartDate, setCustomStartDate] = useState('2026-06-01');
  const [customEndDate, setCustomEndDate] = useState(TODAY_STR);
  const [repFilter, setRepFilter] = useState('all');
  const [originFilter, setOriginFilter] = useState('all');
  const [hoveredFunnelStage, setHoveredFunnelStage] = useState(null);
  const [hoveredMonth, setHoveredMonth] = useState(null);

  const filteredDeals = useMemo(() => {
    return deals.filter((d) => {
      if (repFilter !== 'all' && d.vendedor_responsavel !== repFilter) return false;
      if (originFilter !== 'all' && d.origem !== originFilter) return false;

      const created = d.data_criacao || TODAY_STR;
      if (periodFilter === 'this_month') {
        return created.startsWith('2026-11');
      }
      if (periodFilter === 'last_quarter') {
        return created >= '2026-08-01' && created <= '2026-11-30';
      }
      if (periodFilter === 'year') {
        return created.startsWith('2026');
      }
      if (periodFilter === 'custom') {
        if (customStartDate && created < customStartDate) return false;
        if (customEndDate && created > customEndDate) return false;
      }
      return true;
    });
  }, [deals, periodFilter, customStartDate, customEndDate, repFilter, originFilter]);

  const metrics = useMemo(() => {
    const prospects = filteredDeals.filter((d) => d.etapa_funil === 'Prospect');
    const leads = filteredDeals.filter((d) => d.etapa_funil === 'Lead Qualificado');
    const proposals = filteredDeals.filter((d) => d.etapa_funil === 'Proposta Enviada');
    const won = filteredDeals.filter((d) => d.etapa_funil === 'Venda Ganha');
    const lost = filteredDeals.filter((d) => d.etapa_funil === 'Perdido');

    const prospectsValue = prospects.reduce((acc, d) => acc + (d.valor_estimado || 0), 0);
    const leadsValue = leads.reduce((acc, d) => acc + (d.valor_estimado || 0), 0);
    const proposalsValue = proposals.reduce((acc, d) => acc + (d.valor_estimado || 0), 0);
    const wonValue = won.reduce((acc, d) => acc + (d.valor_estimado || 0), 0);

    const totalBase = filteredDeals.length;
    const conversionRate = totalBase > 0 ? ((won.length / totalBase) * 100).toFixed(1) : '0.0';
    const avgTicket = won.length > 0 ? wonValue / won.length : 0;

    return {
      prospectsCount: prospects.length,
      prospectsValue,
      leadsCount: leads.length,
      leadsValue,
      proposalsCount: proposals.length,
      proposalsValue,
      wonCount: won.length,
      wonValue,
      lostCount: lost.length,
      conversionRate,
      avgTicket
    };
  }, [filteredDeals]);

  const monthlySeries = useMemo(() => {
    const months = [
      { key: '2026-06', label: 'Jun/26' },
      { key: '2026-07', label: 'Jul/26' },
      { key: '2026-08', label: 'Ago/26' },
      { key: '2026-09', label: 'Set/26' },
      { key: '2026-10', label: 'Out/26' },
      { key: '2026-11', label: 'Nov/26' }
    ];

    const series = months.map((m) => {
      const mDeals = filteredDeals.filter((d) => (d.data_criacao || '').startsWith(m.key));
      const mWon = filteredDeals.filter(
        (d) => d.etapa_funil === 'Venda Ganha' && (d.data_atualizacao || d.data_criacao || '').startsWith(m.key)
      );
      return {
        ...m,
        leadsCount: mDeals.length,
        wonCount: mWon.length,
        wonValue: mWon.reduce((acc, d) => acc + (d.valor_estimado || 0), 0)
      };
    });

    const maxLeads = Math.max(1, ...series.map((s) => s.leadsCount));
    const maxWon = Math.max(1, ...series.map((s) => s.wonCount));
    return { series, maxLeads, maxWon };
  }, [filteredDeals]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-slate-700">
            <Filter className="w-4 h-4 text-indigo-600" />
            <span>Filtros:</span>
          </div>

          <select
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">Todo o Histórico</option>
            <option value="this_month">Este Mês (Nov/2026)</option>
            <option value="last_quarter">Último Trimestre</option>
            <option value="year">Ano 2026</option>
            <option value="custom">Personalizado</option>
          </select>

          {periodFilter === 'custom' && (
            <div className="flex items-center gap-2 bg-indigo-50/60 border border-indigo-200 px-3 py-1.5 rounded-xl">
              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-[11px] font-bold text-slate-600">De:</span>
              <input
                type="date"
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-800"
              />
              <span className="text-[11px] font-bold text-slate-600">Até:</span>
              <input
                type="date"
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-800"
              />
            </div>
          )}

          <select
            value={repFilter}
            onChange={(e) => setRepFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">Todos os Vendedores</option>
            {repsList.map((r) => (
              <option key={r.id} value={r.nome}>{r.nome}</option>
            ))}
          </select>

          <select
            value={originFilter}
            onChange={(e) => setOriginFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">Todas as Origens</option>
            {originsList.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => {
            setPeriodFilter('all');
            setRepFilter('all');
            setOriginFilter('all');
          }}
          className="text-slate-500 hover:text-indigo-600 font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          Limpar Filtros
        </button>
      </div>

      {/* 4 Main Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Total de Prospects</span>
            <span className="p-2 rounded-xl bg-sky-50 text-sky-600"><Compass className="w-4 h-4" /></span>
          </div>
          <div className="text-2xl font-black text-slate-900">{metrics.prospectsCount}</div>
          <div className="text-xs font-semibold text-slate-500">Pipeline: <strong className="text-slate-800">{formatBRL(metrics.prospectsValue)}</strong></div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Total de Leads</span>
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600"><Users className="w-4 h-4" /></span>
          </div>
          <div className="text-2xl font-black text-slate-900">{metrics.leadsCount}</div>
          <div className="text-xs font-semibold text-slate-500">Qualificados: <strong className="text-slate-800">{formatBRL(metrics.leadsValue)}</strong></div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Total de Vendas</span>
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600"><DollarSign className="w-4 h-4" /></span>
          </div>
          <div className="text-2xl font-black text-emerald-600">{formatBRL(metrics.wonValue)}</div>
          <div className="text-xs font-semibold text-slate-500">
            <strong className="text-slate-800">{metrics.wonCount}</strong> contratos • Ticket médio <strong className="text-slate-800">{formatBRL(metrics.avgTicket)}</strong>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Conversão</span>
            <span className="p-2 rounded-xl bg-pink-50 text-pink-600"><TrendingUp className="w-4 h-4" /></span>
          </div>
          <div className="text-2xl font-black text-slate-900">{metrics.conversionRate}%</div>
          <div className="text-xs font-semibold text-slate-500">
            Base filtrada: <strong className="text-slate-800">{filteredDeals.length}</strong> opps • <strong className="text-rose-600">{metrics.lostCount}</strong> perdidas
          </div>
        </div>
      </div>

      {/* Funnel & Monthly Evolution (Interactive Charts) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600" />
              <span>Funil de Conversão</span>
            </h3>
            <span className="text-[11px] text-slate-400 font-semibold">Passe o cursor para detalhar</span>
          </div>

          <div className="space-y-2.5 text-xs">
            {[
              { label: 'Prospect', count: metrics.prospectsCount, val: metrics.prospectsValue, bar: 'from-sky-500 to-sky-400', glow: 'shadow-sky-500/30', ring: 'border-sky-300 bg-sky-50/60' },
              { label: 'Lead Qualificado', count: metrics.leadsCount, val: metrics.leadsValue, bar: 'from-indigo-600 to-indigo-400', glow: 'shadow-indigo-500/30', ring: 'border-indigo-300 bg-indigo-50/60' },
              { label: 'Proposta Enviada', count: metrics.proposalsCount, val: metrics.proposalsValue, bar: 'from-amber-500 to-amber-400', glow: 'shadow-amber-500/30', ring: 'border-amber-300 bg-amber-50/60' },
              { label: 'Venda Ganha', count: metrics.wonCount, val: metrics.wonValue, bar: 'from-emerald-600 to-emerald-400', glow: 'shadow-emerald-500/30', ring: 'border-emerald-300 bg-emerald-50/60' }
            ].map((step) => {
              const sharePct = filteredDeals.length > 0 ? ((step.count / filteredDeals.length) * 100).toFixed(1) : '0.0';
              const widthPct = filteredDeals.length > 0 ? Math.max(10, Math.round((step.count / filteredDeals.length) * 100)) : 10;
              const isHovered = hoveredFunnelStage === step.label;

              return (
                <div
                  key={step.label}
                  onMouseEnter={() => setHoveredFunnelStage(step.label)}
                  onMouseLeave={() => setHoveredFunnelStage(null)}
                  className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isHovered
                      ? `${step.ring} scale-[1.02] shadow-md`
                      : 'border-transparent hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold text-slate-700 mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <span>{step.label}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white border border-slate-200 text-slate-600">
                        {sharePct}%
                      </span>
                    </span>
                    <span className="text-slate-900">{step.count} opps • {formatBRL(step.val)}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5">
                    <div
                      className={`h-full bg-gradient-to-r ${step.bar} rounded-full transition-all duration-300 ${isHovered ? `shadow-lg ${step.glow}` : ''}`}
                      style={{ width: `${widthPct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-600" />
              <span>Evolução Mensal (Novas Oportunidades vs. Vendas Ganhas)</span>
            </h3>
            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <span className="flex items-center gap-1.5 text-indigo-600"><span className="w-2.5 h-2.5 rounded-xs bg-indigo-500"></span>Novas Opps</span>
              <span className="flex items-center gap-1.5 text-emerald-600"><span className="w-2.5 h-2.5 rounded-xs bg-emerald-500"></span>Vendas Ganhas</span>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-3 pt-6 items-end h-52 border-b border-slate-100 pb-2 relative">
            {monthlySeries.series.map((m) => {
              const isHovered = hoveredMonth?.key === m.key;
              return (
                <div
                  key={m.key}
                  onMouseEnter={() => setHoveredMonth(m)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  className={`flex flex-col items-center gap-2 h-full justify-end rounded-xl p-1.5 transition-all duration-200 cursor-pointer relative ${
                    isHovered ? 'bg-indigo-50/70 ring-1 ring-indigo-200 scale-105' : 'hover:bg-slate-50'
                  }`}
                >
                  {/* Floating Tooltip on Hover */}
                  {isHovered && (
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-20 bg-slate-900 text-white px-3 py-2 rounded-xl shadow-xl text-[10px] whitespace-nowrap pointer-events-none border border-slate-700 animate-in fade-in zoom-in-95 duration-150">
                      <div className="font-extrabold text-indigo-300 mb-0.5">{m.label}</div>
                      <div>Novas Opps: <strong>{m.leadsCount}</strong></div>
                      <div>Vendas: <strong className="text-emerald-400">{m.wonCount}</strong> ({formatBRL(m.wonValue)})</div>
                    </div>
                  )}

                  <div className="flex items-end gap-1.5 h-32 w-full justify-center">
                    <div
                      className={`w-4 rounded-t-md transition-all duration-300 ${
                        isHovered
                          ? 'bg-gradient-to-t from-indigo-600 to-indigo-400 shadow-lg shadow-indigo-500/40 scale-x-110'
                          : 'bg-indigo-500'
                      }`}
                      style={{ height: `${Math.max(10, Math.round((m.leadsCount / monthlySeries.maxLeads) * 100))}%` }}
                    ></div>
                    <div
                      className={`w-4 rounded-t-md transition-all duration-300 ${
                        isHovered
                          ? 'bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-lg shadow-emerald-500/40 scale-x-110'
                          : 'bg-emerald-500'
                      }`}
                      style={{ height: `${m.wonCount > 0 ? Math.max(14, Math.round((m.wonCount / monthlySeries.maxWon) * 100)) : 5}%` }}
                    ></div>
                  </div>
                  <div className={`text-[11px] font-bold transition-colors ${isHovered ? 'text-indigo-700' : 'text-slate-600'}`}>
                    {m.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT 2: PIPELINE COMERCIAL (KANBAN)
// ==========================================
function KanbanView({ deals, onStageChange, onEditDeal, onOpenNotes }) {
  const [draggedDealId, setDraggedDealId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);
  const [openMenuDealId, setOpenMenuDealId] = useState(null);

  const handleDragStart = (e, dealId) => {
    setDraggedDealId(dealId);
    if (e.dataTransfer) {
      e.dataTransfer.setData('text/plain', dealId);
      e.dataTransfer.effectAllowed = 'move';
    }
  };

  const handleDragOver = (e, stage) => {
    e.preventDefault();
    if (dragOverStage !== stage) {
      setDragOverStage(stage);
    }
  };

  const handleDrop = (e, targetStage) => {
    e.preventDefault();
    const id = draggedDealId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : null);
    setDraggedDealId(null);
    setDragOverStage(null);
    if (id) {
      onStageChange(id, targetStage);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-800 text-sm">Pipeline Visual por Etapa</h3>
          <p className="text-xs text-slate-500">Arraste os cards entre colunas ou utilize o menu rápido para avançar negociações.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">
            Total no Pipeline: <strong className="text-slate-900">{deals.length}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700">
            Valor Total: <strong>{formatBRL(deals.reduce((acc, d) => acc + (d.valor_estimado || 0), 0))}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
        {STAGES.map((stage) => {
          const stageDeals = deals.filter((d) => d.etapa_funil === stage);
          const stageSum = stageDeals.reduce((acc, d) => acc + (d.valor_estimado || 0), 0);
          const isOver = dragOverStage === stage;

          return (
            <div
              key={stage}
              onDragOver={(e) => handleDragOver(e, stage)}
              onDragLeave={() => setDragOverStage(null)}
              onDrop={(e) => handleDrop(e, stage)}
              className={`rounded-2xl border p-3.5 min-h-[420px] flex flex-col gap-3 transition ${
                isOver
                  ? 'bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-500/20'
                  : 'bg-slate-100/70 border-slate-200/80'
              }`}
            >
              <div className="pb-2 border-b border-slate-200/80 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border ${getStageBadgeStyle(stage)}`}>
                    {stage}
                  </span>
                  <span className="text-xs font-mono font-bold bg-white text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                    {stageDeals.length}
                  </span>
                </div>
                <div className="text-xs font-extrabold text-slate-800">{formatBRL(stageSum)}</div>
              </div>

              <div className="space-y-3 flex-1">
                {stageDeals.map((deal) => {
                  const fu = getFollowupStatus(deal.proximo_followup);

                  return (
                    <div
                      key={deal.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, deal.id)}
                      onDragEnd={() => { setDraggedDealId(null); setDragOverStage(null); }}
                      className={`bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition cursor-grab active:cursor-grabbing space-y-2.5 relative ${
                        draggedDealId === deal.id ? 'opacity-50 scale-95' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="font-extrabold text-slate-900 text-xs truncate">{deal.empresa}</h4>
                          <p className="text-[11px] text-slate-500 truncate">{deal.contato_nome}</p>
                        </div>

                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setOpenMenuDealId(openMenuDealId === deal.id ? null : deal.id)}
                            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
                            title="Ações rápidas"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {openMenuDealId === deal.id && (
                            <div
                              onMouseLeave={() => setOpenMenuDealId(null)}
                              className="absolute right-0 top-6 w-44 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-1 text-[11px]"
                            >
                              <button
                                type="button"
                                onClick={() => { onEditDeal(deal); setOpenMenuDealId(null); }}
                                className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-700 font-semibold flex items-center gap-2"
                              >
                                <Edit className="w-3.5 h-3.5 text-indigo-600" />
                                <span>Editar Oportunidade</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => { onOpenNotes(deal); setOpenMenuDealId(null); }}
                                className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-700 font-semibold flex items-center gap-2"
                              >
                                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Notas ({deal.observacoes?.length || 0})</span>
                              </button>
                              <div className="border-t border-slate-100 my-1"></div>
                              {STAGES.filter((s) => s !== deal.etapa_funil).map((nextStage) => (
                                <button
                                  key={nextStage}
                                  type="button"
                                  onClick={() => { onStageChange(deal.id, nextStage); setOpenMenuDealId(null); }}
                                  className="w-full text-left px-3 py-1.5 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 font-medium flex items-center gap-1.5"
                                >
                                  <ArrowRight className="w-3 h-3 text-slate-400" />
                                  <span>Mover: {nextStage}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-sm font-black text-slate-900">{formatBRL(deal.valor_estimado)}</div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`text-[10px] px-2 py-0.5 rounded-md border ${getOriginBadgeStyle(deal.origem)}`}>
                          {deal.origem}
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-md border ${fu.style}`}>
                          {fu.label} • {formatDate(deal.proximo_followup)}
                        </span>
                      </div>

                      {deal.etapa_funil === 'Perdido' && deal.motivo_perda && (
                        <div className="text-[10px] bg-rose-50 text-rose-700 border border-rose-200 px-2 py-1 rounded-lg font-semibold">
                          Motivo: {deal.motivo_perda}
                        </div>
                      )}

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-700 truncate">{deal.vendedor_responsavel}</span>
                        <button
                          type="button"
                          onClick={() => onOpenNotes(deal)}
                          className="text-indigo-600 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>{deal.observacoes?.length || 0}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}

                {stageDeals.length === 0 && (
                  <div className="h-32 border-2 border-dashed border-slate-300/80 rounded-xl flex items-center justify-center text-xs text-slate-400 font-medium p-4 text-center">
                    Arraste uma oportunidade para {stage}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT 3: GESTÃO DE BASE (TABELA)
// ==========================================
function TableView({ deals, onEditDeal, onOpenNotes, onDeleteDeal, onStageChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [sortBy, setSortBy] = useState('valor_desc');

  const processedDeals = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = deals.filter((d) => {
      if (stageFilter !== 'all' && d.etapa_funil !== stageFilter) return false;
      if (!query) return true;
      return (
        (d.empresa || '').toLowerCase().includes(query) ||
        (d.contato_nome || '').toLowerCase().includes(query) ||
        (d.contato_email || '').toLowerCase().includes(query) ||
        (d.vendedor_responsavel || '').toLowerCase().includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'valor_desc') return (b.valor_estimado || 0) - (a.valor_estimado || 0);
      if (sortBy === 'valor_asc') return (a.valor_estimado || 0) - (b.valor_estimado || 0);
      if (sortBy === 'data_desc') return (b.data_criacao || '').localeCompare(a.data_criacao || '');
      if (sortBy === 'data_asc') return (a.data_criacao || '').localeCompare(b.data_criacao || '');
      return 0;
    });
  }, [deals, searchTerm, stageFilter, sortBy]);

  const handleExportCsv = () => {
    const headers = ['ID', 'Empresa', 'Contato', 'Email', 'Telefone', 'Vendedor', 'Origem', 'Etapa', 'Valor', 'Followup'];
    const rows = processedDeals.map((d) => [
      d.id,
      `"${(d.empresa || '').replace(/"/g, '""')}"`,
      `"${(d.contato_nome || '').replace(/"/g, '""')}"`,
      d.contato_email || '',
      d.contato_telefone || '',
      `"${(d.vendedor_responsavel || '').replace(/"/g, '""')}"`,
      d.origem || '',
      d.etapa_funil || '',
      d.valor_estimado || 0,
      formatDate(d.proximo_followup)
    ]);

    const csvContent = '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `helus-oportunidades-${TODAY_STR}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar empresa, contato, e-mail ou vendedor..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">Todas as Etapas</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="valor_desc">Maior Valor (R$)</option>
            <option value="valor_asc">Menor Valor (R$)</option>
            <option value="data_desc">Mais Recentes</option>
            <option value="data_asc">Mais Antigos</option>
          </select>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Exportar CSV ({processedDeals.length})</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[11px]">
              <tr>
                <th className="py-3 px-4">Empresa / Contato</th>
                <th className="py-3 px-4">Vendedor</th>
                <th className="py-3 px-4">Origem</th>
                <th className="py-3 px-4">Etapa</th>
                <th className="py-3 px-4">Valor Estimado</th>
                <th className="py-3 px-4">Follow-up</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedDeals.map((deal) => {
                const fu = getFollowupStatus(deal.proximo_followup);

                return (
                  <tr key={deal.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4">
                      <div className="font-extrabold text-slate-900">{deal.empresa}</div>
                      <div className="text-[11px] text-slate-500">{deal.contato_nome} • {deal.contato_email || deal.contato_telefone}</div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{deal.vendedor_responsavel}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] px-2.5 py-1 rounded-md border ${getOriginBadgeStyle(deal.origem)}`}>
                        {deal.origem}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={deal.etapa_funil}
                        onChange={(e) => onStageChange(deal.id, e.target.value)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border cursor-pointer focus:outline-none ${getStageBadgeStyle(deal.etapa_funil)}`}
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s} className="bg-white text-slate-800">{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 font-black text-slate-900">{formatBRL(deal.valor_estimado)}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] px-2 py-1 rounded-md border inline-block ${fu.style}`}>
                        {fu.label} • {formatDate(deal.proximo_followup)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onOpenNotes(deal)}
                          className="p-1.5 text-slate-500 hover:text-emerald-600 rounded-lg hover:bg-emerald-50 transition cursor-pointer"
                          title="Histórico e Notas"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditDeal(deal)}
                          className="p-1.5 text-slate-500 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 transition cursor-pointer"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDeal(deal)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition cursor-pointer"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {processedDeals.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-400 font-medium">
                    Nenhuma oportunidade encontrada com os filtros atuais.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT 4: ADMINISTRAÇÃO & CADASTROS AUXILIARES
// ==========================================
function CadastrosView({ companies, setCompanies, repsList, setRepsList, originsList, setOriginsList, showToast }) {
  const [subTab, setSubTab] = useState('empresas'); // 'empresas' | 'vendedores' | 'origens'

  const [newCompanyName, setNewCompanyName] = useState('');
  const [newCompanyCnpj, setNewCompanyCnpj] = useState('');

  const [newRepName, setNewRepName] = useState('');
  const [newRepEmail, setNewRepEmail] = useState('');
  const [newRepPerfil, setNewRepPerfil] = useState('Vendedor');
  const [newRepRole, setNewRepRole] = useState('');
  const [editingRepId, setEditingRepId] = useState(null);

  const [newOriginName, setNewOriginName] = useState('');

  const handleAddCompany = (e) => {
    e.preventDefault();
    if (!newCompanyName.trim()) return;
    const item = {
      id: `COMP-${companies.length + 1}`,
      nome: newCompanyName.trim(),
      cnpj: newCompanyCnpj || '00.000.000/0001-00',
      setor: 'Serviços B2B',
      cidade: 'São Paulo - SP',
      contato_principal: 'Contato Comercial'
    };
    setCompanies([...companies, item]);
    setNewCompanyName('');
    setNewCompanyCnpj('');
    showToast('Nova empresa cadastrada com sucesso!');
  };

  const handleAddOrUpdateRep = (e) => {
    e.preventDefault();
    if (!newRepName.trim()) return;

    if (editingRepId) {
      const updated = repsList.map(r => (r.id === editingRepId ? {
        ...r,
        nome: newRepName.trim(),
        email: newRepEmail.trim() || r.email,
        perfil: newRepPerfil,
        cargo: newRepRole || r.cargo
      } : r));
      setRepsList(updated);
      showToast('Dados do colaborador atualizados com sucesso!');
      setEditingRepId(null);
    } else {
      const item = {
        id: `REP-${repsList.length + 1}`,
        nome: newRepName.trim(),
        email: newRepEmail.trim() || `${newRepName.toLowerCase().replace(/\s+/g, '.')}@helus.com.br`,
        perfil: newRepPerfil,
        cargo: newRepRole || `${newRepPerfil} Comercial`,
        meta_mensal: 200000,
        status: 'Ativo'
      };
      setRepsList([...repsList, item]);
      showToast('Novo colaborador adicionado!');
    }

    setNewRepName('');
    setNewRepEmail('');
    setNewRepPerfil('Vendedor');
    setNewRepRole('');
  };

  const startEditRep = (rep) => {
    setEditingRepId(rep.id);
    setNewRepName(rep.nome);
    setNewRepEmail(rep.email);
    setNewRepPerfil(rep.perfil || 'Vendedor');
    setNewRepRole(rep.cargo);
  };

  const handleAddOrigin = (e) => {
    e.preventDefault();
    if (!newOriginName.trim() || originsList.includes(newOriginName.trim())) return;
    setOriginsList([...originsList, newOriginName.trim()]);
    setNewOriginName('');
    showToast('Nova origem de aquisição cadastrada!');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Subtab Toggle */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-2">
        <button
          onClick={() => setSubTab('empresas')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            subTab === 'empresas' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Empresas & Contas ({companies.length})</span>
        </button>

        <button
          onClick={() => setSubTab('vendedores')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            subTab === 'vendedores' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Vendedores & Colaboradores ({repsList.length})</span>
        </button>

        <button
          onClick={() => setSubTab('origens')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            subTab === 'origens' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Origens de Aquisição ({originsList.length})</span>
        </button>
      </div>

      {/* Subtab Content: Empresas */}
      {subTab === 'empresas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs h-fit space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Cadastrar Nova Empresa</h3>
            <form onSubmit={handleAddCompany} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Razão Social / Nome Fantasia *</label>
                <input
                  type="text"
                  required
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  placeholder="Ex: Empresa Exemplo S.A."
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">CNPJ</label>
                <input
                  type="text"
                  value={newCompanyCnpj}
                  onChange={(e) => setNewCompanyCnpj(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  placeholder="00.000.000/0001-00"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
              >
                Salvar Empresa
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Empresas Cadastradas</h3>
            <div className="divide-y divide-slate-100 text-xs">
              {companies.map((c) => (
                <div key={c.id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{c.nome}</div>
                    <div className="text-slate-500">CNPJ: {c.cnpj} • {c.setor}</div>
                  </div>
                  <span className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium">{c.cidade}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Subtab Content: Vendedores e Colaboradores */}
      {subTab === 'vendedores' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs h-fit space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">
              {editingRepId ? 'Editar Colaborador' : 'Adicionar Novo Colaborador'}
            </h3>
            <form onSubmit={handleAddOrUpdateRep} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nome Completo *</label>
                <input
                  type="text"
                  required
                  value={newRepName}
                  onChange={(e) => setNewRepName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  placeholder="Ex: Carlos Silva"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">E-mail do Colaborador *</label>
                <input
                  type="email"
                  required
                  value={newRepEmail}
                  onChange={(e) => setNewRepEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  placeholder="carlos.silva@helus.com.br"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Perfil de Acesso *</label>
                <select
                  value={newRepPerfil}
                  onChange={(e) => setNewRepPerfil(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 font-bold focus:outline-none"
                >
                  {USER_PROFILES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Cargo / Função</label>
                <input
                  type="text"
                  value={newRepRole}
                  onChange={(e) => setNewRepRole(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  placeholder="Executivo de Contas B2B"
                />
              </div>
              <div className="flex gap-2 pt-1">
                {editingRepId && (
                  <button
                    type="button"
                    onClick={() => { setEditingRepId(null); setNewRepName(''); setNewRepEmail(''); setNewRepPerfil('Vendedor'); setNewRepRole(''); }}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                  >
                    Cancelar
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
                >
                  {editingRepId ? 'Salvar Alterações' : 'Cadastrar Colaborador'}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Equipe de Colaboradores & Perfis Helus</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {repsList.map((r) => (
                <div key={r.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0">
                      {getAvatarInitials(r.nome)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 truncate">{r.nome}</span>
                        <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.2 rounded text-[9px] font-extrabold shrink-0">
                          {r.perfil || 'Vendedor'}
                        </span>
                      </div>
                      <div className="text-slate-500 text-[11px] font-medium truncate">{r.email}</div>
                      <div className="text-slate-600 font-semibold text-[10px] mt-0.5">{r.cargo} • Meta: {formatBRL(r.meta_mensal)}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => startEditRep(r)}
                    className="p-1.5 text-slate-400 hover:text-indigo-600 shrink-0"
                    title="Editar colaborador"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Subtab Content: Origens */}
      {subTab === 'origens' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs h-fit space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Cadastrar Canal de Origem</h3>
            <form onSubmit={handleAddOrigin} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nome do Canal *</label>
                <input
                  type="text"
                  required
                  value={newOriginName}
                  onChange={(e) => setNewOriginName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  placeholder="Ex: Google Ads / TikTok"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
              >
                Adicionar Origem
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Canais de Aquisição Habilitados</h3>
            <div className="flex flex-wrap gap-3">
              {originsList.map((o) => (
                <div key={o} className={`px-4 py-2 rounded-xl border text-xs flex items-center gap-2 ${getOriginBadgeStyle(o)}`}>
                  <Tag className="w-3.5 h-3.5" />
                  <span>{o}</span>
                  {o === 'Rede Social' && <span className="bg-pink-500 text-white text-[9px] px-1.5 rounded-full font-bold">NOVO</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// COMPONENT 5: RELATÓRIOS GERENCIAIS (NOVA ABA)
// ==========================================
function RelatoriosView({ deals, repsList, originsList }) {
  const handlePrint = () => {
    window.print();
  };

  // Performance calculations
  const totalRevenue = deals.filter(d => d.etapa_funil === 'Venda Ganha').reduce((acc, c) => acc + c.valor_estimado, 0);
  const totalLost = deals.filter(d => d.etapa_funil === 'Perdido').reduce((acc, c) => acc + c.valor_estimado, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-800 text-base">Relatório Executivo de Performance Helus</h3>
          <p className="text-xs text-slate-500">Métricas consolidadas de conversão, metas e canais.</p>
        </div>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-800 transition"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimir / Exportar PDF</span>
        </button>
      </div>

      {/* Report Cards Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <div className="text-xs font-bold text-slate-500 uppercase">Receita Fechada Total</div>
          <div className="text-2xl font-black text-emerald-600 mt-1">{formatBRL(totalRevenue)}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <div className="text-xs font-bold text-slate-500 uppercase">Volume Descartado (Perdido)</div>
          <div className="text-2xl font-black text-rose-600 mt-1">{formatBRL(totalLost)}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <div className="text-xs font-bold text-slate-500 uppercase">Destaque Canal Rede Social</div>
          <div className="text-2xl font-black text-pink-600 mt-1">
            {deals.filter(d => d.origem === 'Rede Social').length} opps
          </div>
        </div>
      </div>

      {/* Table Report per Rep */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h4 className="font-bold text-slate-800 text-sm">Ranking e Atingimento de Metas dos Vendedores</h4>
        <table className="w-full text-left text-xs text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
            <tr>
              <th className="py-2.5 px-3">Vendedor</th>
              <th className="py-2.5 px-3">Total Opps</th>
              <th className="py-2.5 px-3">Vendas Ganhas</th>
              <th className="py-2.5 px-3">Receita Gerada</th>
              <th className="py-2.5 px-3">Meta Mensal</th>
              <th className="py-2.5 px-3">% Atingimento</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {repsList.map((r) => {
              const rDeals = deals.filter(d => d.vendedor_responsavel === r.nome);
              const won = rDeals.filter(d => d.etapa_funil === 'Venda Ganha');
              const wonVal = won.reduce((acc, c) => acc + c.valor_estimado, 0);
              const pctMeta = ((wonVal / (r.meta_mensal || 200000)) * 100).toFixed(0);

              return (
                <tr key={r.id}>
                  <td className="py-3 px-3 font-bold text-slate-900">{r.nome}</td>
                  <td className="py-3 px-3">{rDeals.length}</td>
                  <td className="py-3 px-3 font-bold text-emerald-700">{won.length}</td>
                  <td className="py-3 px-3 font-black text-slate-900">{formatBRL(wonVal)}</td>
                  <td className="py-3 px-3">{formatBRL(r.meta_mensal)}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-md font-bold text-[11px] ${pctMeta >= 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                      {pctMeta}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT 6: NOTIFICAÇÕES INTERATIVAS
// ==========================================
function NotificacoesView({ notifications, onMarkAllRead, onNotificationClick }) {
  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-800 text-base">Central de Notificações & Alertas</h3>
          <p className="text-xs text-slate-500">Clique em qualquer notificação para ir diretamente à interação correspondente.</p>
        </div>
        <button
          onClick={onMarkAllRead}
          className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-indigo-100 transition cursor-pointer"
        >
          Marcar todas como lidas
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => onNotificationClick(n)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onNotificationClick(n); }}
            className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 cursor-pointer group hover:shadow-md hover:border-indigo-300 ${
              n.lida ? 'bg-white border-slate-200' : 'bg-indigo-50/40 border-indigo-200 shadow-xs'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2.5 rounded-xl mt-0.5 ${n.tipo === 'Atrasos' ? 'bg-rose-100 text-rose-700' : n.tipo === 'Vendas' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
                {n.tipo === 'Atrasos' ? <Clock className="w-5 h-5" /> : n.tipo === 'Vendas' ? <Award className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 group-hover:text-indigo-700 text-sm transition-colors">{n.titulo}</h4>
                <p className="text-xs text-slate-600 mt-1">{n.descricao}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[10px] text-slate-400 font-mono">{formatDate(n.data)}</span>
                  <span className="text-[11px] font-bold text-indigo-600 flex items-center gap-1 group-hover:underline">
                    <span>{n.actionLabel || 'Ir para interação'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 mt-1">
              {!n.lida && (
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" title="Não lida"></span>
              )}
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT 7: MEU PERFIL
// ==========================================
function MeuPerfilView({ currentUser, setCurrentUser, onOpenPasswordModal, showToast }) {
  const [nome, setNome] = useState(currentUser?.nome || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [perfil, setPerfil] = useState(currentUser?.perfil || 'Gestor');
  const [cargo, setCargo] = useState(currentUser?.cargo || '');
  const [telefone, setTelefone] = useState(currentUser?.telefone || '');
  const [meta, setMeta] = useState(currentUser?.meta_mensal || 250000);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updated = {
      ...currentUser,
      nome,
      email,
      perfil,
      cargo,
      telefone,
      meta_mensal: Number(meta)
    };
    setCurrentUser(updated);
    showToast('Perfil e e-mail atualizados com sucesso!');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-pink-500 text-white font-black text-xl flex items-center justify-center shadow-lg">
          {getAvatarInitials(currentUser?.nome)}
        </div>
        <div>
          <h3 className="font-extrabold text-slate-900 text-lg">{currentUser?.nome}</h3>
          <p className="text-xs text-slate-500">{currentUser?.cargo} • {currentUser?.email}</p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="bg-indigo-600 text-white px-2.5 py-0.5 rounded-md text-[10px] font-bold">
              Perfil: {currentUser?.perfil || 'Gestor'}
            </span>
            <span className="bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-md text-[10px] font-bold border border-indigo-100">
              Sessão Ativa no Helus
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h4 className="font-bold text-slate-800 text-sm">Editar Meus Dados</h4>
        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nome Completo</label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">E-mail Corporativo do Colaborador *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Perfil de Acesso</label>
              <select
                value={perfil}
                onChange={(e) => setPerfil(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-bold focus:outline-none"
              >
                {USER_PROFILES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Cargo / Posição</label>
              <input
                type="text"
                value={cargo}
                onChange={(e) => setCargo(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Telefone de Contato</label>
              <input
                type="text"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Meta Mensal de Vendas (R$)</label>
              <input
                type="number"
                value={meta}
                onChange={(e) => setMeta(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-bold focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onOpenPasswordModal}
              className="flex items-center gap-2 text-amber-700 bg-amber-50 px-4 py-2 rounded-xl font-bold hover:bg-amber-100 transition"
            >
              <Key className="w-4 h-4" />
              <span>Resetar / Alterar Senha</span>
            </button>

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-2 rounded-xl transition shadow-md shadow-indigo-600/30"
            >
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// FLOATING IA ASSISTANT (HELUS AI - INTELIGÊNCIA APRIMORADA)
// ==========================================
function HeluAiAssistantFloating({ deals, repsList, isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Olá! Sou o Helus AI, seu especialista comercial. Posso responder sobre vendas ganhas, ranking de vendedores, funil, taxa de conversão, follow-ups atrasados, motivos de perda ou desempenho por origem. O que deseja consultar?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Dynamic Context Builder from Real CRM Data
  const buildContextPrompt = () => {
    const totalDeals = deals.length;
    const wonDeals = deals.filter(d => d.etapa_funil === 'Venda Ganha');
    const wonTotal = wonDeals.reduce((acc, c) => acc + c.valor_estimado, 0);
    const lostDeals = deals.filter(d => d.etapa_funil === 'Perdido');
    const overdue = deals.filter(d => d.proximo_followup && d.proximo_followup < TODAY_STR && d.etapa_funil !== 'Perdido' && d.etapa_funil !== 'Venda Ganha');

    return `Você é o "Helus AI", o assistente virtual especialista do CRM Comercial Helus.
Responda de forma clara, analítica, objetiva e amigável em português do Brasil com base nos dados abaixo.

DADOS EM TEMPO REAL DO HELUS (2026):
- Total de Oportunidades: ${totalDeals}
- Vendas Ganhas: ${wonDeals.length} contratos fechados (${formatBRL(wonTotal)})
- Oportunidades Perdidas: ${lostDeals.length}
- Follow-ups Atrasados: ${overdue.length} (${overdue.map(d => `${d.empresa} [${d.vendedor_responsavel}]`).join(', ')})
- Equipe: ${repsList.map(r => `${r.nome} (${r.perfil || 'Vendedor'}, Meta: ${formatBRL(r.meta_mensal)})`).join('; ')}

BASE DE OPORTUNIDADES:
${JSON.stringify(deals.map(d => ({
  id: d.id,
  empresa: d.empresa,
  contato: d.contato_nome,
  etapa: d.etapa_funil,
  valor: d.valor_estimado,
  vendedor: d.vendedor_responsavel,
  origem: d.origem,
  followup: d.proximo_followup,
  motivo_perda: d.motivo_perda
})))}`;
  };

  const generateSmartAnswer = (query) => {
    const q = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    const prospects = deals.filter(d => d.etapa_funil === 'Prospect');
    const leads = deals.filter(d => d.etapa_funil === 'Lead Qualificado');
    const proposals = deals.filter(d => d.etapa_funil === 'Proposta Enviada');
    const won = deals.filter(d => d.etapa_funil === 'Venda Ganha');
    const lost = deals.filter(d => d.etapa_funil === 'Perdido');
    const wonVal = won.reduce((acc, c) => acc + (c.valor_estimado || 0), 0);
    const activeVal = [...prospects, ...leads, ...proposals].reduce((acc, c) => acc + (c.valor_estimado || 0), 0);

    // 1. Pergunta sobre vendedor específico
    const matchedRep = repsList.find(r => q.includes(r.nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(' ')[0]));
    if (matchedRep) {
      const rDeals = deals.filter(d => d.vendedor_responsavel === matchedRep.nome);
      const rWon = rDeals.filter(d => d.etapa_funil === 'Venda Ganha');
      const rRev = rWon.reduce((acc, c) => acc + (c.valor_estimado || 0), 0);
      const pctMeta = ((rRev / (matchedRep.meta_mensal || 200000)) * 100).toFixed(0);
      return `📊 Desempenho de ${matchedRep.nome} (${matchedRep.perfil || 'Vendedor'}):\n• Total de oportunidades: ${rDeals.length}\n• Vendas ganhas: ${rWon.length} contratos (${formatBRL(rRev)})\n• Meta mensal: ${formatBRL(matchedRep.meta_mensal)} (${pctMeta}% atingido)\n• Contas principais: ${rDeals.slice(0, 3).map(d => d.empresa).join(', ')}.`;
    }

    // 2. Ranking de vendedores / quem vendeu mais
    if (q.includes('ranking') || q.includes('melhor vendedor') || q.includes('quem vendeu mais') || q.includes('vendedores') || q.includes('equipe')) {
      const ranking = repsList
        .map(r => {
          const rWon = won.filter(d => d.vendedor_responsavel === r.nome);
          const total = rWon.reduce((acc, c) => acc + (c.valor_estimado || 0), 0);
          return { nome: r.nome, total, qtd: rWon.length };
        })
        .sort((a, b) => b.total - a.total);

      return `🏆 Ranking Comercial Helus (Vendas Ganhas):\n${ranking
        .map((r, i) => `${i + 1}º ${r.nome}: ${formatBRL(r.total)} (${r.qtd} contratos)`)
        .join('\n')}`;
    }

    // 3. Follow-ups atrasados
    if (q.includes('atrasad') || q.includes('followup') || q.includes('follow-up') || q.includes('pendencia')) {
      const overdue = deals.filter(d => d.proximo_followup && d.proximo_followup < TODAY_STR && d.etapa_funil !== 'Perdido' && d.etapa_funil !== 'Venda Ganha');
      if (overdue.length === 0) return '✅ Excelente! Não há nenhum follow-up atrasado no Helus no momento.';
      return `⏰ Atenção! Existem ${overdue.length} oportunidades com follow-up atrasado:\n${overdue
        .map(d => `• ${d.empresa} (${formatBRL(d.valor_estimado)}) — Resp.: ${d.vendedor_responsavel} | Data: ${formatDate(d.proximo_followup)}`)
        .join('\n')}`;
    }

    // 4. Motivos de perda
    if (q.includes('perdid') || q.includes('perda') || q.includes('motivo')) {
      const lostVal = lost.reduce((acc, c) => acc + (c.valor_estimado || 0), 0);
      return `📉 Análise de Oportunidades Perdidas (${lost.length} opps • ${formatBRL(lostVal)}):\n${lost
        .map(d => `• ${d.empresa}: ${d.motivo_perda || 'Não especificado'} (${formatBRL(d.valor_estimado)})`)
        .join('\n')}`;
    }

    // 5. Origens / Rede Social
    if (q.includes('rede social') || q.includes('social') || q.includes('origem') || q.includes('canal')) {
      const byOrigin = deals.reduce((acc, d) => {
        acc[d.origem] = (acc[d.origem] || 0) + 1;
        return acc;
      }, {});
      const list = Object.entries(byOrigin).map(([k, v]) => `• ${k}: ${v} oportunidades`).join('\n');
      return `📲 Distribuição por Canal de Origem no Helus:\n${list}`;
    }

    // 6. Propostas em aberto / negociação
    if (q.includes('proposta') || q.includes('negociacao') || q.includes('aberto') || q.includes('pipeline')) {
      const propVal = proposals.reduce((acc, c) => acc + (c.valor_estimado || 0), 0);
      return `💼 Resumo do Pipeline Ativo (${formatBRL(activeVal)} em negociação):\n• Prospects: ${prospects.length}\n• Leads Qualificados: ${leads.length}\n• Propostas Enviadas: ${proposals.length} (${formatBRL(propVal)})\nDestaques em proposta: ${proposals.map(d => `${d.empresa} (${formatBRL(d.valor_estimado)})`).join(', ')}.`;
    }

    // 7. Vendas ganhas / faturamento / ticket médio / conversão
    if (q.includes('venda') || q.includes('ganha') || q.includes('faturamento') || q.includes('receita') || q.includes('ticket') || q.includes('conversao')) {
      const conv = deals.length > 0 ? ((won.length / deals.length) * 100).toFixed(1) : '0.0';
      const ticket = won.length > 0 ? wonVal / won.length : 0;
      return `💰 Indicadores de Fechamento Helus:\n• Vendas Ganhas: ${won.length} contratos\n• Receita Total Fechada: ${formatBRL(wonVal)}\n• Ticket Médio: ${formatBRL(ticket)}\n• Taxa de Conversão Geral: ${conv}%`;
    }

    // Resumo executivo completo para qualquer outra pergunta
    const conv = deals.length > 0 ? ((won.length / deals.length) * 100).toFixed(1) : '0.0';
    return `📌 Panorama Geral do Helus:\n• Base total: ${deals.length} oportunidades\n• Funil ativo: ${prospects.length} Prospects, ${leads.length} Leads e ${proposals.length} Propostas (${formatBRL(activeVal)})\n• Vendas Ganhas: ${won.length} contratos (${formatBRL(wonVal)}) • Conversão: ${conv}%\n\nVocê pode perguntar detalhes sobre um vendedor (ex: "Como está a Camila?"), ranking, follow-ups atrasados, propostas ou motivos de perda!`;
  };

  const handleSendMessage = async (customQuery = null) => {
    const userText = customQuery || input;
    if (!userText.trim()) return;

    const newMsgList = [...messages, { role: 'user', text: userText }];
    setMessages(newMsgList);
    if (!customQuery) setInput('');
    setIsLoading(true);

    try {
      const apiKey = "";
      const systemPrompt = buildContextPrompt();
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userText }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      const data = await response.json();
      const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (answer) {
        setMessages([...newMsgList, { role: 'assistant', text: answer }]);
      } else {
        setMessages([...newMsgList, { role: 'assistant', text: generateSmartAnswer(userText) }]);
      }
    } catch (e) {
      setMessages([...newMsgList, { role: 'assistant', text: generateSmartAnswer(userText) }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 hover:scale-105 transition active:scale-95 cursor-pointer border-2 border-white"
        >
          <Bot className="w-6 h-6 animate-pulse" />
          <span className="font-bold text-xs pr-1">Helus AI</span>
        </button>
      )}

      {/* Chat Box Drawer */}
      {isOpen && (
        <div className="bg-white w-[380px] sm:w-[420px] h-[520px] rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-xs text-white">
                AI
              </div>
              <div>
                <h4 className="font-bold text-xs">Assistente Helus AI</h4>
                <span className="text-[10px] text-emerald-400 font-mono">Conectado ao CRM Helus</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggested Chips */}
          <div className="bg-slate-50 p-2.5 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto text-[11px] whitespace-nowrap">
            <button
              onClick={() => handleSendMessage('Qual o ranking dos vendedores?')}
              className="bg-white border border-slate-200 px-2.5 py-1 rounded-full text-slate-700 hover:border-indigo-500 transition font-medium"
            >
              🏆 Ranking Equipe
            </button>
            <button
              onClick={() => handleSendMessage('Quais follow-ups estão atrasados?')}
              className="bg-white border border-slate-200 px-2.5 py-1 rounded-full text-slate-700 hover:border-indigo-500 transition font-medium"
            >
              ⏰ Follow-ups Atrasados
            </button>
            <button
              onClick={() => handleSendMessage('Qual o resumo do pipeline e propostas?')}
              className="bg-white border border-slate-200 px-2.5 py-1 rounded-full text-slate-700 hover:border-indigo-500 transition font-medium"
            >
              💼 Pipeline Ativo
            </button>
            <button
              onClick={() => handleSendMessage('Analise os motivos de perda')}
              className="bg-white border border-slate-200 px-2.5 py-1 rounded-full text-slate-700 hover:border-indigo-500 transition font-medium"
            >
              📉 Motivos de Perda
            </button>
          </div>

          {/* Message History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-indigo-600 text-white font-medium rounded-tr-none shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-3 rounded-2xl text-slate-500 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
                  <span>Analisando CRM Helus...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte ao Helus AI..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-xl transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

// ==========================================
// MODAL: FORMULARIO DE OPORTUNIDADE
// ==========================================
function DealFormModal({ deal, originsList, onSave, onClose }) {
  const isEdit = !!deal;
  const [empresa, setEmpresa] = useState(deal?.empresa || '');
  const [contatoNome, setContatoNome] = useState(deal?.contato_nome || '');
  const [contatoEmail, setContatoEmail] = useState(deal?.contato_email || '');
  const [contatoTelefone, setContatoTelefone] = useState(deal?.contato_telefone || '');
  const [vendedor, setVendedor] = useState(deal?.vendedor_responsavel || REPS[0]);
  const [origem, setOrigem] = useState(deal?.origem || 'Rede Social');
  const [etapa, setEtapa] = useState(deal?.etapa_funil || STAGES[0]);
  const [valor, setValor] = useState(deal?.valor_estimado || 30000);
  const [probabilidade, setProbabilidade] = useState(deal?.probabilidade ?? 25);
  const [motivoPerda, setMotivoPerda] = useState(deal?.motivo_perda || '');
  const [proximoFollowup, setProximoFollowup] = useState(deal?.proximo_followup || TODAY_STR);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!empresa.trim() || !contatoNome.trim()) return;

    onSave({
      ...(deal || {}),
      empresa: empresa.trim(),
      contato_nome: contatoNome.trim(),
      contato_email: contatoEmail.trim(),
      contato_telefone: contatoTelefone.trim(),
      vendedor_responsavel: vendedor,
      origem: origem,
      etapa_funil: etapa,
      valor_estimado: Number(valor),
      probabilidade: Number(probabilidade),
      motivo_perda: etapa === 'Perdido' ? motivoPerda : '',
      proximo_followup: proximoFollowup
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h3 className="text-base font-bold text-slate-800">
            {isEdit ? `Editar Oportunidade #${deal.id}` : 'Nova Oportunidade Helus'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Empresa / Conta *</label>
              <input type="text" required value={empresa} onChange={(e) => setEmpresa(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Nome do Contato *</label>
              <input type="text" required value={contatoNome} onChange={(e) => setContatoNome(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">E-mail</label>
              <input type="email" value={contatoEmail} onChange={(e) => setContatoEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Telefone</label>
              <input type="text" value={contatoTelefone} onChange={(e) => setContatoTelefone(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Vendedor Responsável</label>
              <select value={vendedor} onChange={(e) => setVendedor(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-bold focus:outline-none">
                {REPS.map((r) => (<option key={r} value={r}>{r}</option>))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Canal de Origem</label>
              <select value={origem} onChange={(e) => setOrigem(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-bold focus:outline-none">
                {originsList.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Etapa do Funil</label>
              <select value={etapa} onChange={(e) => setEtapa(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-bold focus:outline-none">
                {STAGES.map((s) => (<option key={s} value={s}>{s}</option>))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Valor Estimado (R$)</label>
              <input type="number" value={valor} onChange={(e) => setValor(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-bold focus:outline-none" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Próximo Follow-up</label>
              <input type="date" value={proximoFollowup} onChange={(e) => setProximoFollowup(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-semibold focus:outline-none" />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-slate-600 font-semibold hover:bg-slate-100">Cancelar</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md">Salvar Oportunidade</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// MODAL: MOTIVO DA PERDA
// ==========================================
function LostReasonModal({ onConfirm, onClose }) {
  const [reason, setReason] = useState(LOST_REASONS[0]);
  const [note, setNote] = useState('');

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-rose-200 shadow-2xl w-full max-w-md p-6 space-y-4">
        <div className="flex items-center gap-3 text-rose-600">
          <AlertCircle className="w-6 h-6" />
          <h3 className="font-bold text-slate-900 text-base">Motivo da Perda (Obrigatório)</h3>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Selecione o Motivo *</label>
            <select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-bold focus:outline-none">
              {LOST_REASONS.map((r) => (<option key={r} value={r}>{r}</option>))}
            </select>
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Anotações Adicionais</label>
            <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 focus:outline-none" placeholder="Detalhes do descarte..."></textarea>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2 text-xs font-semibold">
          <button onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
          <button onClick={() => onConfirm(reason, note)} className="px-5 py-2 bg-rose-600 text-white font-bold rounded-xl shadow-md">Confirmar Perda</button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// DRAWER: HISTÓRICO & NOTAS
// ==========================================
function NotesDrawer({ deal, newNoteText, setNewNoteText, onAddNote, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col">
        <div className="p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">{deal.empresa}</h3>
            <p className="text-xs text-slate-500">Histórico de Observações & Follow-ups</p>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={onAddNote} className="p-4 border-b border-slate-200 space-y-2 text-xs">
          <textarea
            required
            rows={3}
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            placeholder="Digite os detalhes da interação..."
            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-800 focus:outline-none"
          ></textarea>
          <div className="flex justify-end">
            <button type="submit" className="bg-indigo-600 text-white font-bold px-4 py-2 rounded-xl text-xs">Registrar Nota</button>
          </div>
        </form>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50 text-xs">
          {deal.observacoes?.map((obs) => (
            <div key={obs.id} className="bg-white p-3 rounded-xl border border-slate-200 space-y-1">
              <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
                <span className="text-indigo-600">{obs.autor}</span>
                <span>{obs.data}</span>
              </div>
              <p className="text-slate-700 font-medium">{obs.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODAL: RESETAR / ALTERAR SENHA
// ==========================================
function ResetPasswordModal({ onClose, showToast }) {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      setErrorMsg('A nova senha e a confirmação não conferem.');
      return;
    }
    setErrorMsg('');
    showToast('Sua senha foi redefinida com sucesso no Helu CRM!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md p-6 space-y-4">
        <div className="flex items-center gap-2.5 text-indigo-600">
          <Key className="w-5 h-5" />
          <h3 className="font-bold text-slate-900 text-base">Resetar / Alterar Senha</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block font-bold text-slate-700 mb-1">Senha Atual</label>
            <input
              type="password"
              required
              value={currentPass}
              onChange={(e) => setCurrentPass(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Nova Senha</label>
            <input
              type="password"
              required
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Confirmar Nova Senha</label>
            <input
              type="password"
              required
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 font-semibold hover:bg-slate-100 rounded-xl">Cancelar</button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 text-white font-bold rounded-xl shadow-md">Salvar Senha</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// MODAL: EXCLUIR OPORTUNIDADE
// ==========================================
function DeleteConfirmModal({ deal, onConfirm, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-sm p-6 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <Trash2 className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-slate-900 text-base">Remover "{deal.empresa}"?</h3>
        <div className="flex justify-center gap-3 pt-2 text-xs font-semibold">
          <button onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl flex-1">Cancelar</button>
          <button onClick={onConfirm} className="px-4 py-2 bg-rose-600 text-white font-bold rounded-xl shadow-md flex-1">Excluir</button>
        </div>
      </div>
    </div>
  );
}