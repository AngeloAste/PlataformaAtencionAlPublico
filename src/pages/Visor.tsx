import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Bell } from "lucide-react";
import logoLasCondes from "@/assets/logo-lascondes.svg";

const Visor = () => {
  const [currentTicket, setCurrentTicket] = useState({ number: 147, window: 3 });
  const [previousTickets, setPreviousTickets] = useState([
    { number: 146, window: 2 },
    { number: 145, window: 1 },
    { number: 144, window: 4 },
  ]);

  // Simular llamados cada 30 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      const newTicket = {
        number: currentTicket.number + 1,
        window: Math.floor(Math.random() * 5) + 1,
      };
      setPreviousTickets([currentTicket, ...previousTickets.slice(0, 2)]);
      setCurrentTicket(newTicket);
      
      // Reproducir sonido de notificación
      const audio = new Audio("/notification.mp3");
      audio.play().catch(() => console.log("Audio playback failed"));
    }, 30000);

    return () => clearInterval(interval);
  }, [currentTicket, previousTickets]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-accent/20">
      <header className="bg-gradient-primary text-primary-foreground shadow-elevated py-8">
        <div className="container mx-auto px-6">
          <img src={logoLasCondes} alt="Municipalidad de Las Condes" className="h-16 mx-auto mb-4" />
          <p className="text-center text-2xl mt-3 opacity-90">Sistema de Llamados</p>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Ticket Actual */}
        <Card className="mb-12 p-16 shadow-elevated bg-gradient-to-br from-white to-secondary">
          <div className="flex items-center justify-center gap-12">
            <div className="animate-pulse">
              <Bell className="h-24 w-24 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-muted-foreground mb-6">
                Turno Actual
              </p>
              <div className="text-[180px] font-bold text-primary leading-none mb-6">
                {currentTicket.number}
              </div>
              <div className="bg-gradient-primary text-primary-foreground rounded-3xl py-8 px-16">
                <p className="text-5xl font-bold">
                  Ventanilla {currentTicket.window}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Tickets Anteriores */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center">Últimos Llamados</h2>
          <div className="grid grid-cols-3 gap-8">
            {previousTickets.map((ticket, index) => (
              <Card
                key={index}
                className="p-10 text-center shadow-card hover:shadow-elevated transition-all"
              >
                <p className="text-xl text-muted-foreground mb-4">Turno</p>
                <p className="text-7xl font-bold text-foreground mb-6">{ticket.number}</p>
                <div className="bg-secondary rounded-xl py-4">
                  <p className="text-2xl font-bold text-primary">
                    Ventanilla {ticket.window}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Información */}
        <Card className="mt-12 p-8 bg-accent/10 border-accent border-2">
          <p className="text-2xl text-center text-accent-foreground font-semibold">
            Por favor diríjase a la ventanilla indicada cuando escuche su número
          </p>
        </Card>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-gradient-primary text-primary-foreground py-4">
        <p className="text-center text-xl">
          Municipalidad de Las Condes - Atención Ciudadana | {new Date().toLocaleDateString("es-CL")}
        </p>
      </footer>
    </div>
  );
};

export default Visor;
