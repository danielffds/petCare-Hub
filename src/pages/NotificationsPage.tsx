import { motion } from "framer-motion";
import { Bell, Check, Calendar, ShoppingBag, Star, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";

const notifications = [
  { id: 1, type: "appointment", title: "Agendamento confirmado", message: "O banho do Rex foi confirmado para amanhã às 09:00.", time: "Há 5 min", read: false, icon: Calendar },
  { id: 2, type: "order", title: "Pedido enviado", message: "Seu pedido #1234 foi despachado e chegará em 2 dias.", time: "Há 1 hora", read: false, icon: ShoppingBag },
  { id: 3, type: "review", title: "Nova avaliação", message: "Maria Silva avaliou o serviço de Banho & Tosa com 5 estrelas.", time: "Há 3 horas", read: true, icon: Star },
  { id: 4, type: "loyalty", title: "Pontos ganhos!", message: "Você ganhou 50 pontos de fidelidade pelo último pedido.", time: "Há 1 dia", read: true, icon: Gift },
  { id: 5, type: "appointment", title: "Lembrete de agendamento", message: "Não esqueça: consulta veterinária da Luna amanhã às 10:30.", time: "Há 1 dia", read: true, icon: Calendar },
];

const NotificationsPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
            <Bell className="h-6 w-6 text-primary" /> Notificações
          </h1>
          <p className="text-muted-foreground text-sm">{notifications.filter(n => !n.read).length} não lidas</p>
        </div>
        <Button variant="outline" size="sm">
          <Check className="h-4 w-4 mr-2" /> Marcar todas como lidas
        </Button>
      </div>

      <div className="space-y-2">
        {notifications.map((n, i) => (
          <motion.div
            key={n.id}
            className={`rounded-xl p-4 border flex items-start gap-4 transition-colors ${n.read ? "bg-background" : "bg-primary/5 border-primary/20"}`}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${n.read ? "bg-muted" : "bg-primary/10"}`}>
              <n.icon className={`h-5 w-5 ${n.read ? "text-muted-foreground" : "text-primary"}`} />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{n.title}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{n.message}</p>
              <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
            </div>
            {!n.read && <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />}
          </motion.div>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

export default NotificationsPage;
