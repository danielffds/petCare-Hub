import { motion } from "framer-motion";
import { DollarSign, Calendar, ShoppingBag, Users, TrendingUp, Star, Clock, PawPrint, Gift, Package } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useRole } from "@/contexts/RoleContext";

const stats = {
  ADMIN: [
    { icon: DollarSign, label: "Receita Mensal", value: "R$ 45.230", change: "+12.5%", color: "bg-primary/10 text-primary" },
    { icon: Calendar, label: "Agendamentos Hoje", value: "24", change: "+3", color: "bg-secondary/10 text-secondary" },
    { icon: ShoppingBag, label: "Pedidos Pendentes", value: "18", change: "-2", color: "bg-accent/10 text-accent" },
    { icon: Users, label: "Clientes Ativos", value: "1.234", change: "+45", color: "bg-info/10 text-info" },
  ],
  EMPLOYEE: [
    { icon: Calendar, label: "Meus Atendimentos Hoje", value: "8", change: "+2", color: "bg-primary/10 text-primary" },
    { icon: Clock, label: "Próximo Atendimento", value: "09:30", change: "em 15min", color: "bg-secondary/10 text-secondary" },
    { icon: Star, label: "Minha Avaliação", value: "4.8", change: "+0.1", color: "bg-accent/10 text-accent" },
    { icon: PawPrint, label: "Pets Atendidos (Mês)", value: "67", change: "+12", color: "bg-info/10 text-info" },
  ],
  CLIENT: [
    { icon: Calendar, label: "Próximo Agendamento", value: "25/02", change: "Banho & Tosa", color: "bg-primary/10 text-primary" },
    { icon: PawPrint, label: "Meus Pets", value: "3", change: "", color: "bg-secondary/10 text-secondary" },
    { icon: Gift, label: "Pontos de Fidelidade", value: "1.250", change: "Prata", color: "bg-accent/10 text-accent" },
    { icon: Package, label: "Pedidos Ativos", value: "2", change: "Em trânsito", color: "bg-info/10 text-info" },
  ],
};

const recentAppointments = [
  { pet: "Rex", service: "Banho & Tosa", time: "09:00", status: "Em Andamento", owner: "Maria Silva" },
  { pet: "Luna", service: "Veterinário", time: "10:30", status: "Confirmado", owner: "João Santos" },
  { pet: "Bolt", service: "Banho", time: "11:00", status: "Pendente", owner: "Ana Costa" },
  { pet: "Mia", service: "Tosa", time: "14:00", status: "Confirmado", owner: "Pedro Lima" },
  { pet: "Thor", service: "Veterinário", time: "15:30", status: "Pendente", owner: "Carla Mendes" },
];

const statusColors: Record<string, string> = {
  "Em Andamento": "bg-warning/20 text-warning-foreground",
  "Confirmado": "bg-success/20 text-success",
  "Pendente": "bg-muted text-muted-foreground",
};

const topEmployees = [
  { name: "Dr. Carlos", role: "Veterinário", rating: 4.9, appointments: 156 },
  { name: "Ana Maria", role: "Tosadora", rating: 4.8, appointments: 203 },
  { name: "Roberto", role: "Banhista", rating: 4.7, appointments: 189 },
];

const titles: Record<string, { title: string; subtitle: string }> = {
  ADMIN: { title: "Dashboard Administrativo", subtitle: "Visão geral do seu PetShop" },
  EMPLOYEE: { title: "Meu Painel", subtitle: "Seus atendimentos e desempenho" },
  CLIENT: { title: "Olá, João! 🐾", subtitle: "Veja o que está acontecendo com seus pets" },
};

const DashboardPage = () => {
  const { role } = useRole();
  const currentStats = stats[role];
  const { title, subtitle } = titles[role];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">{title}</h1>
          <p className="text-muted-foreground text-sm">{subtitle}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="bg-background rounded-xl p-5 shadow-soft border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                {stat.change && (
                  <span className="text-xs font-medium text-success flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" /> {stat.change}
                  </span>
                )}
              </div>
              <p className="text-2xl font-heading font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Appointments */}
          <div className="lg:col-span-2 bg-background rounded-xl shadow-soft border">
            <div className="p-5 border-b">
              <h2 className="font-heading font-semibold flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                {role === "CLIENT" ? "Meus Próximos Agendamentos" : "Agendamentos de Hoje"}
              </h2>
            </div>
            <div className="divide-y">
              {recentAppointments.map((apt) => (
                <div key={apt.pet + apt.time} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <PawPrint className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{apt.pet} {role !== "CLIENT" && <span className="text-muted-foreground font-normal">— {apt.owner}</span>}</p>
                      <p className="text-xs text-muted-foreground">{apt.service}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {apt.time}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[apt.status]}`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar panel - role specific */}
          <div className="bg-background rounded-xl shadow-soft border">
            <div className="p-5 border-b">
              <h2 className="font-heading font-semibold flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                {role === "ADMIN" ? "Top Funcionários" : role === "EMPLOYEE" ? "Meu Desempenho" : "Meus Pets"}
              </h2>
            </div>
            <div className="p-4 space-y-4">
              {role === "CLIENT" ? (
                <>
                  {[{ name: "Rex", breed: "Golden Retriever", next: "Banho 25/02" }, { name: "Luna", breed: "Persa", next: "Veterinário 01/03" }, { name: "Bolt", breed: "SRD", next: "Tosa 28/02" }].map((pet) => (
                    <div key={pet.name} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <PawPrint className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{pet.name}</p>
                        <p className="text-xs text-muted-foreground">{pet.breed}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">{pet.next}</p>
                    </div>
                  ))}
                </>
              ) : (
                topEmployees.map((emp, i) => (
                  <div key={emp.name} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{emp.name}</p>
                      <p className="text-xs text-muted-foreground">{emp.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium flex items-center gap-1">
                        <Star className="h-3 w-3 text-primary fill-primary" /> {emp.rating}
                      </p>
                      <p className="text-xs text-muted-foreground">{emp.appointments} atend.</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
