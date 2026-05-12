import { motion } from "framer-motion";
import { FileText, Eye, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";

const posts = [
  { id: 1, title: "10 dicas para cuidar do seu pet no verão", category: "Cuidados", excerpt: "Com as temperaturas altas, é importante manter seu pet hidratado e protegido.", date: "18/02/2026", views: 245, emoji: "☀️" },
  { id: 2, title: "Alimentação natural: vale a pena?", category: "Nutrição", excerpt: "Descubra os benefícios e cuidados ao optar por alimentação natural para seu pet.", date: "15/02/2026", views: 189, emoji: "🥗" },
  { id: 3, title: "Como identificar sinais de estresse em gatos", category: "Saúde", excerpt: "Aprenda a reconhecer os sinais de que seu gato pode estar estressado.", date: "12/02/2026", views: 312, emoji: "🐱" },
  { id: 4, title: "Exercícios para cães de apartamento", category: "Treinamento", excerpt: "Mantenha seu cão ativo mesmo em espaços pequenos com estas dicas.", date: "08/02/2026", views: 156, emoji: "🏃" },
  { id: 5, title: "Novidades em produtos pet 2026", category: "Novidades", excerpt: "Confira os lançamentos mais esperados do mundo pet para este ano.", date: "05/02/2026", views: 420, emoji: "✨" },
];

const categoryColors: Record<string, string> = {
  Cuidados: "bg-primary/10 text-primary",
  Nutrição: "bg-secondary/10 text-secondary",
  Saúde: "bg-accent/10 text-accent",
  Treinamento: "bg-info/10 text-info",
  Novidades: "bg-warning/10 text-warning-foreground",
};

const BlogPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" /> Blog
        </h1>
        <p className="text-muted-foreground text-sm">Dicas e novidades para cuidar do seu pet</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post, i) => (
          <motion.div
            key={post.id}
            className="bg-background rounded-xl shadow-soft border overflow-hidden hover:shadow-warm transition-all duration-300 cursor-pointer group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <div className="p-6">
              <div className="text-3xl mb-3">{post.emoji}</div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[post.category]}`}>{post.category}</span>
              <h3 className="font-heading font-semibold mt-3 group-hover:text-primary transition-colors">{post.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.date}</span>
                <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {post.views}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

export default BlogPage;
