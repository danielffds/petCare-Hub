import { motion } from "framer-motion";
import { PawPrint, Plus, Heart, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";

const pets = [
  { id: 1, name: "Rex", species: "Cachorro", breed: "Golden Retriever", age: "3 anos", weight: "32kg", emoji: "🐕", lastVisit: "15/02/2026" },
  { id: 2, name: "Luna", species: "Gato", breed: "Siamês", age: "2 anos", weight: "4.5kg", emoji: "🐱", lastVisit: "10/02/2026" },
  { id: 3, name: "Bolt", species: "Cachorro", breed: "Border Collie", age: "5 anos", weight: "20kg", emoji: "🐕‍🦺", lastVisit: "18/02/2026" },
  { id: 4, name: "Mia", species: "Gato", breed: "Persa", age: "1 ano", weight: "3.8kg", emoji: "😺", lastVisit: "12/02/2026" },
];

const PetsPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
              <PawPrint className="h-6 w-6 text-primary" /> Meus Pets
            </h1>
            <p className="text-muted-foreground text-sm">{pets.length} pets cadastrados</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" /> Adicionar Pet
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {pets.map((pet, i) => (
            <motion.div
              key={pet.id}
              className="bg-background rounded-xl p-6 shadow-soft border hover:shadow-warm transition-all duration-300 cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="text-5xl mb-4 group-hover:animate-paw-bounce">{pet.emoji}</div>
              <h3 className="font-heading text-xl font-bold">{pet.name}</h3>
              <p className="text-sm text-muted-foreground">{pet.breed}</p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Espécie</span>
                  <span className="font-medium">{pet.species}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Idade</span>
                  <span className="font-medium">{pet.age}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Peso</span>
                  <span className="font-medium">{pet.weight}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                Última visita: {pet.lastVisit}
              </div>
            </motion.div>
          ))}

          {/* Add pet card */}
          <motion.div
            className="border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer min-h-[250px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: pets.length * 0.1 }}
          >
            <Plus className="h-10 w-10 mb-2" />
            <span className="font-heading font-medium">Adicionar Pet</span>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PetsPage;
