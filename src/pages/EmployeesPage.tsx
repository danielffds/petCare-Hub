import { motion } from "framer-motion";
import { Users, Star, Calendar } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const employees = [
  { id: 1, name: "Ana Maria", role: "Tosadora", specialties: ["Tosa", "Banho & Tosa"], rating: 4.8, appointments: 203, status: "Ativo", emoji: "💇" },
  { id: 2, name: "Dr. Carlos", role: "Veterinário", specialties: ["Clínico Geral", "Vacinação"], rating: 4.9, appointments: 156, status: "Ativo", emoji: "🩺" },
  { id: 3, name: "Roberto", role: "Banhista", specialties: ["Banho", "Hidratação"], rating: 4.7, appointments: 189, status: "Ativo", emoji: "🛁" },
  { id: 4, name: "Juliana", role: "Atendente", specialties: ["Atendimento", "Vendas"], rating: 4.6, appointments: 0, status: "Ativo", emoji: "👩‍💼" },
  { id: 5, name: "Lucas", role: "Banhista", specialties: ["Banho", "Tosa Higiênica"], rating: 4.5, appointments: 134, status: "Inativo", emoji: "🚿" },
];

const EmployeesPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
          <Users className="h-6 w-6 text-primary" /> Funcionários
        </h1>
        <p className="text-muted-foreground text-sm">Equipe do PetShop</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((emp, i) => (
          <motion.div
            key={emp.id}
            className="bg-background rounded-xl p-6 shadow-soft border hover:shadow-warm transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="text-3xl">{emp.emoji}</div>
              <div>
                <h3 className="font-heading font-semibold">{emp.name}</h3>
                <p className="text-sm text-muted-foreground">{emp.role}</p>
              </div>
              <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-medium ${emp.status === "Ativo" ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"}`}>
                {emp.status}
              </span>
            </div>
            <div className="flex flex-wrap gap-1 mb-4">
              {emp.specialties.map(s => (
                <span key={s} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{s}</span>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm border-t pt-3">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Star className="h-3 w-3 text-primary fill-primary" /> {emp.rating}
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-3 w-3" /> {emp.appointments} atend.
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

export default EmployeesPage;
