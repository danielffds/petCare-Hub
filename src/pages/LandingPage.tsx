import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Dog, ShoppingBag, Calendar, Star, Heart, Shield, Scissors, Stethoscope, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-petshop.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const }
  }),
};

const services = [
  { icon: Scissors, title: "Banho & Tosa", desc: "Cuidados profissionais para deixar seu pet limpo e estiloso.", color: "bg-primary/10 text-primary" },
  { icon: Stethoscope, title: "Veterinário", desc: "Consultas e check-ups com veterinários experientes.", color: "bg-secondary/10 text-secondary" },
  { icon: ShoppingBag, title: "Pet Shop", desc: "Produtos premium: ração, brinquedos, acessórios e mais.", color: "bg-accent/10 text-accent" },
  { icon: Heart, title: "Fidelidade", desc: "Acumule pontos e ganhe descontos exclusivos em serviços.", color: "bg-info/10 text-info" },
];

const products = [
  { name: "Ração Premium", price: "R$ 89,90", category: "Alimentação", emoji: "🦴" },
  { name: "Coleira Estilosa", price: "R$ 45,00", category: "Acessórios", emoji: "🎀" },
  { name: "Brinquedo Interativo", price: "R$ 32,90", category: "Brinquedos", emoji: "🧸" },
  { name: "Shampoo Natural", price: "R$ 28,50", category: "Higiene", emoji: "🧴" },
];

const stats = [
  { value: "5.000+", label: "Pets Atendidos" },
  { value: "4.9", label: "Avaliação Média" },
  { value: "15+", label: "Profissionais" },
  { value: "98%", label: "Satisfação" },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <Dog className="h-8 w-8 text-primary" />
            <span className="font-heading text-2xl font-semibold text-foreground">PetShop</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#servicos" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Serviços</a>
            <a href="#produtos" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Produtos</a>
            <a href="#sobre" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Sobre</a>
            <a href="#contato" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Contato</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Entrar</Link>
            </Button>
            <Button asChild>
              <Link to="/register">Cadastre-se</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="PetShop - Cuidados para seu pet" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>
        <div className="relative container mx-auto px-4 py-32 md:py-44">
          <motion.div
            className="max-w-xl"
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={fadeUp} custom={0} className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6 backdrop-blur-sm">
              🐾 O melhor para seu pet
            </motion.span>
            <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6">
              Cuidado e carinho que seu pet merece
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-lg text-primary-foreground/80 mb-8 max-w-md">
              Banho, tosa, veterinário, produtos e muito mais. Tudo em um só lugar, com profissionais apaixonados por animais.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link to="/register">
                  Agendar Agora <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20" asChild>
                <Link to="/shop">Ver Produtos</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-warm border-b">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} className="text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <p className="text-3xl md:text-4xl font-heading font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Nossos Serviços</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2">Tudo para o bem-estar do seu pet</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                className="bg-gradient-card rounded-xl p-6 shadow-soft hover:shadow-warm transition-shadow duration-300 border"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${s.color} mb-4`}>
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section id="produtos" className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Pet Shop</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2">Produtos em destaque</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <motion.div
                key={p.name}
                className="bg-background rounded-xl p-6 shadow-soft hover:shadow-warm transition-all duration-300 border cursor-pointer group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="text-5xl mb-4">{p.emoji}</div>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{p.category}</span>
                <h3 className="font-heading text-lg font-semibold mt-3">{p.name}</h3>
                <p className="text-xl font-bold text-primary mt-2">{p.price}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button size="lg" variant="outline" asChild>
              <Link to="/shop">Ver todos os produtos <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About / Trust */}
      <section id="sobre" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Por que nos escolher?</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-6">Confiança e qualidade em cada detalhe</h2>
              <div className="space-y-4">
                {[
                  { icon: Shield, title: "Profissionais Certificados", desc: "Equipe treinada e apaixonada por animais." },
                  { icon: Star, title: "Avaliações 5 Estrelas", desc: "Milhares de clientes satisfeitos confiam em nós." },
                  { icon: Calendar, title: "Agendamento Fácil", desc: "Marque online em poucos cliques, sem complicação." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              className="bg-gradient-card rounded-2xl p-8 shadow-lifted border"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <Dog className="h-16 w-16 text-primary mx-auto mb-4 animate-paw-bounce" />
                <h3 className="font-heading text-2xl font-bold mb-2">Agende uma visita</h3>
                <p className="text-muted-foreground mb-6">Primeira consulta com 20% de desconto!</p>
                <Button size="lg" className="w-full" asChild>
                  <Link to="/register">Começar Agora</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contato" className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-8">Fale Conosco</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { icon: Phone, label: "(11) 99999-9999" },
              { icon: Mail, label: "contato@petshop.com" },
              { icon: MapPin, label: "Rua dos Pets, 123 - São Paulo" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-3 text-muted-foreground">
                <c.icon className="h-5 w-5 text-primary" />
                <span className="text-sm">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-10">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Dog className="h-6 w-6 text-primary" />
            <span className="font-heading text-xl">PetShop</span>
          </div>
          <p className="text-primary-foreground/60 text-sm">© 2026 PetShop. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
