import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Search, Filter, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DashboardLayout from "@/components/DashboardLayout";

const categories = ["Todos", "Alimentação", "Higiene", "Brinquedos", "Acessórios", "Saúde"];

const products = [
  { id: 1, name: "Ração Premium Adulto", price: 89.9, category: "Alimentação", rating: 4.8, stock: 45, emoji: "🦴" },
  { id: 2, name: "Shampoo Neutro Pet", price: 28.5, category: "Higiene", rating: 4.6, stock: 32, emoji: "🧴" },
  { id: 3, name: "Bola Interativa LED", price: 34.9, category: "Brinquedos", rating: 4.9, stock: 18, emoji: "⚽" },
  { id: 4, name: "Coleira Ajustável PP", price: 22.0, category: "Acessórios", rating: 4.5, stock: 60, emoji: "🎀" },
  { id: 5, name: "Vermífugo Comprimido", price: 15.0, category: "Saúde", rating: 4.7, stock: 100, emoji: "💊" },
  { id: 6, name: "Ração Filhote Premium", price: 95.0, category: "Alimentação", rating: 4.9, stock: 30, emoji: "🍖" },
  { id: 7, name: "Cama Ortopédica M", price: 149.9, category: "Acessórios", rating: 4.8, stock: 12, emoji: "🛏️" },
  { id: 8, name: "Brinquedo de Corda", price: 19.9, category: "Brinquedos", rating: 4.4, stock: 55, emoji: "🧸" },
  { id: 9, name: "Condicionador Pet", price: 32.0, category: "Higiene", rating: 4.5, stock: 28, emoji: "✨" },
  { id: 10, name: "Antipulgas Spray", price: 42.0, category: "Saúde", rating: 4.6, stock: 40, emoji: "🛡️" },
  { id: 11, name: "Comedouro Inox G", price: 35.0, category: "Acessórios", rating: 4.7, stock: 25, emoji: "🥣" },
  { id: 12, name: "Petisco Natural", price: 18.9, category: "Alimentação", rating: 4.8, stock: 70, emoji: "🥩" },
];

const ShopPage = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered = products.filter(p =>
    (activeCategory === "Todos" || p.category === activeCategory) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-primary" /> Loja
            </h1>
            <p className="text-muted-foreground text-sm">{filtered.length} produtos disponíveis</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar produtos..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              className="bg-background rounded-xl p-5 shadow-soft border hover:shadow-warm transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div className="text-4xl mb-3">{product.emoji}</div>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{product.category}</span>
              <h3 className="font-heading font-semibold mt-2 text-sm">{product.name}</h3>
              <div className="flex items-center gap-1 mt-1">
                <Star className="h-3 w-3 text-primary fill-primary" />
                <span className="text-xs text-muted-foreground">{product.rating} • {product.stock} em estoque</span>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-lg font-bold text-primary">R$ {product.price.toFixed(2)}</span>
                <Button size="sm">
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ShopPage;
