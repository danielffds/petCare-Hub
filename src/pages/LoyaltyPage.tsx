import { motion } from "framer-motion";
import { Gift, Trophy, ArrowUp, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";

const tiers = [
  { name: "Bronze", min: 0, color: "bg-amber-700/20 text-amber-700", active: false },
  { name: "Prata", min: 500, color: "bg-slate-400/20 text-slate-500", active: false },
  { name: "Ouro", min: 1500, color: "bg-yellow-500/20 text-yellow-600", active: true },
  { name: "Platina", min: 5000, color: "bg-purple-400/20 text-purple-500", active: false },
];

const history = [
  { desc: "Pedido #1234 - Compra na loja", points: "+50", date: "18/02/2026", type: "earn" },
  { desc: "Agendamento Banho & Tosa - Rex", points: "+30", date: "15/02/2026", type: "earn" },
  { desc: "Resgate - Desconto R$10", points: "-100", date: "10/02/2026", type: "redeem" },
  { desc: "Pedido #1200 - Ração Premium", points: "+90", date: "05/02/2026", type: "earn" },
  { desc: "Agendamento Veterinário - Luna", points: "+20", date: "01/02/2026", type: "earn" },
];

const LoyaltyPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
          <Gift className="h-6 w-6 text-primary" /> Programa de Fidelidade
        </h1>
        <p className="text-muted-foreground text-sm">Acumule pontos e ganhe recompensas</p>
      </div>

      {/* Points card */}
      <motion.div className="bg-gradient-hero rounded-2xl p-8 text-center shadow-warm" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
        <Trophy className="h-12 w-12 mx-auto mb-3 text-primary-foreground" />
        <p className="text-primary-foreground/80 text-sm">Seus pontos</p>
        <p className="text-5xl font-heading font-bold text-primary-foreground">1.690</p>
        <p className="text-primary-foreground/70 text-sm mt-1">Nível: Ouro</p>
        <Button variant="outline" className="mt-4 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
          Resgatar Pontos
        </Button>
      </motion.div>

      {/* Tiers */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {tiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            className={`rounded-xl p-4 border text-center ${tier.active ? "ring-2 ring-primary shadow-warm" : ""}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${tier.color}`}>{tier.name}</span>
            <p className="text-xs text-muted-foreground mt-2">{tier.min}+ pontos</p>
          </motion.div>
        ))}
      </div>

      {/* History */}
      <div className="bg-background rounded-xl shadow-soft border">
        <div className="p-5 border-b">
          <h2 className="font-heading font-semibold flex items-center gap-2">
            <History className="h-5 w-5 text-primary" /> Histórico
          </h2>
        </div>
        <div className="divide-y">
          {history.map((h, i) => (
            <motion.div key={i} className="flex items-center justify-between p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
              <div>
                <p className="text-sm font-medium">{h.desc}</p>
                <p className="text-xs text-muted-foreground">{h.date}</p>
              </div>
              <span className={`font-heading font-bold text-sm ${h.type === "earn" ? "text-success" : "text-destructive"}`}>{h.points}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </DashboardLayout>
);

export default LoyaltyPage;
