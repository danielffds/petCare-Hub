import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Plus, Filter, PawPrint, Scissors, Stethoscope, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";

const serviceIcons: Record<string, React.ElementType> = {
  "Banho": Droplets,
  "Tosa": Scissors,
  "Veterinário": Stethoscope,
  "Banho & Tosa": Scissors,
};

const appointments = [
  { id: 1, pet: "Rex", service: "Banho & Tosa", date: "2026-02-20", time: "09:00", status: "CONFIRMED", employee: "Ana Maria", duration: "1h30" },
  { id: 2, pet: "Luna", service: "Veterinário", date: "2026-02-20", time: "10:30", status: "PENDING", employee: "Dr. Carlos", duration: "30min" },
  { id: 3, pet: "Bolt", service: "Banho", date: "2026-02-21", time: "11:00", status: "CHECKED_IN", employee: "Roberto", duration: "45min" },
  { id: 4, pet: "Mia", service: "Tosa", date: "2026-02-21", time: "14:00", status: "IN_PROGRESS", employee: "Ana Maria", duration: "1h" },
  { id: 5, pet: "Thor", service: "Veterinário", date: "2026-02-22", time: "15:30", status: "COMPLETED", employee: "Dr. Carlos", duration: "45min" },
  { id: 6, pet: "Nina", service: "Banho", date: "2026-02-22", time: "16:00", status: "CANCELLED", employee: "Roberto", duration: "45min" },
];

const statusMap: Record<string, { label: string; classes: string }> = {
  PENDING: { label: "Pendente", classes: "bg-muted text-muted-foreground" },
  CONFIRMED: { label: "Confirmado", classes: "bg-info/20 text-info" },
  CHECKED_IN: { label: "Check-in", classes: "bg-warning/20 text-warning-foreground" },
  IN_PROGRESS: { label: "Em Andamento", classes: "bg-primary/20 text-primary" },
  COMPLETED: { label: "Concluído", classes: "bg-success/20 text-success" },
  CANCELLED: { label: "Cancelado", classes: "bg-destructive/20 text-destructive" },
};

const tabs = ["Todos", "Pendente", "Confirmado", "Em Andamento", "Concluído"];
const tabStatusMap: Record<string, string> = {
  "Pendente": "PENDING", "Confirmado": "CONFIRMED", "Em Andamento": "IN_PROGRESS", "Concluído": "COMPLETED",
};

const AppointmentsPage = () => {
  const [activeTab, setActiveTab] = useState("Todos");

  const filtered = activeTab === "Todos" ? appointments : appointments.filter(a => a.status === tabStatusMap[activeTab]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
              <Calendar className="h-6 w-6 text-primary" /> Agendamentos
            </h1>
            <p className="text-muted-foreground text-sm">Gerencie os agendamentos do PetShop</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" /> Novo Agendamento
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeTab === tab ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-3">
          {filtered.map((apt, i) => {
            const ServiceIcon = serviceIcons[apt.service] || PawPrint;
            const status = statusMap[apt.status];
            return (
              <motion.div
                key={apt.id}
                className="bg-background rounded-xl p-5 shadow-soft border flex flex-col sm:flex-row sm:items-center gap-4"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <ServiceIcon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 grid sm:grid-cols-4 gap-2 sm:items-center">
                  <div>
                    <p className="font-heading font-semibold">{apt.pet}</p>
                    <p className="text-sm text-muted-foreground">{apt.service}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{apt.date}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {apt.time} • {apt.duration}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm">{apt.employee}</p>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${status.classes}`}>
                      {status.label}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AppointmentsPage;
