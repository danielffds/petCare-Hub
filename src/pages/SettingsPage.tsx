import { Settings, User, Bell, Shield, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import DashboardLayout from "@/components/DashboardLayout";

const SettingsPage = () => (
  <DashboardLayout>
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
          <Settings className="h-6 w-6 text-primary" /> Configurações
        </h1>
        <p className="text-muted-foreground text-sm">Gerencie suas preferências</p>
      </div>

      {/* Profile */}
      <div className="bg-background rounded-xl p-6 shadow-soft border space-y-4">
        <h2 className="font-heading font-semibold flex items-center gap-2"><User className="h-5 w-5 text-primary" /> Perfil</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>Nome</Label>
            <Input defaultValue="João" className="mt-1.5" />
          </div>
          <div>
            <Label>Sobrenome</Label>
            <Input defaultValue="Silva" className="mt-1.5" />
          </div>
          <div>
            <Label>Email</Label>
            <Input defaultValue="joao@email.com" className="mt-1.5" />
          </div>
          <div>
            <Label>Telefone</Label>
            <Input defaultValue="(11) 99999-9999" className="mt-1.5" />
          </div>
        </div>
        <Button>Salvar Alterações</Button>
      </div>

      {/* Notifications */}
      <div className="bg-background rounded-xl p-6 shadow-soft border space-y-4">
        <h2 className="font-heading font-semibold flex items-center gap-2"><Bell className="h-5 w-5 text-primary" /> Notificações</h2>
        {[
          { label: "Lembretes de agendamento", desc: "Receba avisos antes dos agendamentos" },
          { label: "Promoções e ofertas", desc: "Novidades sobre produtos e descontos" },
          { label: "Atualizações de pedidos", desc: "Status dos seus pedidos em tempo real" },
        ].map(n => (
          <div key={n.label} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{n.label}</p>
              <p className="text-xs text-muted-foreground">{n.desc}</p>
            </div>
            <Switch defaultChecked />
          </div>
        ))}
      </div>

      {/* Security */}
      <div className="bg-background rounded-xl p-6 shadow-soft border space-y-4">
        <h2 className="font-heading font-semibold flex items-center gap-2"><Shield className="h-5 w-5 text-primary" /> Segurança</h2>
        <div>
          <Label>Senha Atual</Label>
          <Input type="password" className="mt-1.5" placeholder="••••••••" />
        </div>
        <div>
          <Label>Nova Senha</Label>
          <Input type="password" className="mt-1.5" placeholder="••••••••" />
        </div>
        <Button variant="outline">Alterar Senha</Button>
      </div>
    </div>
  </DashboardLayout>
);

export default SettingsPage;
