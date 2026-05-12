import { motion } from "framer-motion";
import { Star, ThumbsUp, MessageSquare } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const reviews = [
  { id: 1, pet: "Rex", owner: "Maria Silva", rating: 5, comment: "Excelente atendimento! Meu Rex adorou o banho.", employee: "Ana Maria", service: "Banho & Tosa", date: "18/02/2026" },
  { id: 2, pet: "Luna", owner: "João Santos", rating: 4, comment: "Muito bom, pontual e cuidadoso.", employee: "Dr. Carlos", service: "Veterinário", date: "15/02/2026" },
  { id: 3, pet: "Bolt", owner: "Ana Costa", rating: 5, comment: "Melhor petshop da região!", employee: "Roberto", service: "Banho", date: "12/02/2026" },
  { id: 4, pet: "Mia", owner: "Pedro Lima", rating: 3, comment: "Bom serviço, mas demorou um pouco.", employee: "Ana Maria", service: "Tosa", date: "10/02/2026" },
  { id: 5, pet: "Thor", owner: "Carla Mendes", rating: 5, comment: "Simplesmente perfeito! Recomendo.", employee: "Dr. Carlos", service: "Veterinário", date: "08/02/2026" },
];

const ReviewsPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
          <Star className="h-6 w-6 text-primary" /> Avaliações
        </h1>
        <p className="text-muted-foreground text-sm">Feedback dos clientes sobre nossos serviços</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Média Geral", value: "4.4", icon: Star },
          { label: "Total de Avaliações", value: "5", icon: MessageSquare },
          { label: "Recomendações", value: "80%", icon: ThumbsUp },
        ].map((s, i) => (
          <motion.div key={s.label} className="bg-background rounded-xl p-5 shadow-soft border" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <s.icon className="h-5 w-5 text-primary mb-2" />
            <p className="text-2xl font-heading font-bold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="space-y-3">
        {reviews.map((r, i) => (
          <motion.div key={r.id} className="bg-background rounded-xl p-5 shadow-soft border" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-heading font-semibold">{r.owner} <span className="text-muted-foreground font-normal text-sm">— {r.pet}</span></p>
                <p className="text-xs text-muted-foreground">{r.service} • {r.employee} • {r.date}</p>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className={`h-4 w-4 ${idx < r.rating ? "text-primary fill-primary" : "text-muted"}`} />
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{r.comment}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

export default ReviewsPage;
