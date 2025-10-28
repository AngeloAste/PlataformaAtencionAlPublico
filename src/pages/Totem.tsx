import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Users, CreditCard, HelpCircle, Printer, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import logoLasCondes from "@/assets/logo-lascondes.svg";

const Totem = () => {
  const [screen, setScreen] = useState<"inicio" | "servicio" | "rut" | "ticket">("inicio");
  const [selectedService, setSelectedService] = useState("");
  const [rut, setRut] = useState("");
  const [ticketNumber, setTicketNumber] = useState(0);

  const servicios = [
    { id: "certificados", nombre: "Certificados", icon: FileText, color: "bg-primary" },
    { id: "permisos", nombre: "Permisos", icon: Users, color: "bg-accent" },
    { id: "pagos", nombre: "Pagos", icon: CreditCard, color: "bg-warning" },
    { id: "consultas", nombre: "Consultas", icon: HelpCircle, color: "bg-destructive" },
  ];

  const handleServiceSelect = (servicioId: string) => {
    setSelectedService(servicioId);
    setScreen("rut");
  };

  const handleGenerateTicket = () => {
    const newTicket = Math.floor(Math.random() * 900) + 100;
    setTicketNumber(newTicket);
    setScreen("ticket");
    toast.success("Ticket generado exitosamente");
    
    // Auto reset después de 10 segundos
    setTimeout(() => {
      setScreen("inicio");
      setRut("");
      setSelectedService("");
    }, 10000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl h-[90vh] p-12 shadow-elevated">
        {/* Header */}
        <div className="text-center mb-12">
          <img src={logoLasCondes} alt="Municipalidad de Las Condes" className="h-20 mx-auto mb-6" />
          <p className="text-2xl text-muted-foreground">Sistema de Tótem de Autoatención</p>
        </div>

        {/* Pantalla Inicio */}
        {screen === "inicio" && (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-center mb-12">Seleccione su Servicio</h2>
            <div className="grid grid-cols-2 gap-8">
              {servicios.map((servicio) => (
                <button
                  key={servicio.id}
                  onClick={() => handleServiceSelect(servicio.id)}
                  className="p-12 bg-gradient-to-br from-secondary to-card border-4 border-border rounded-2xl hover:border-primary hover:scale-105 transition-all group"
                >
                  <div className={`${servicio.color} w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                    <servicio.icon className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-center">{servicio.nombre}</h3>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Pantalla RUT */}
        {screen === "rut" && (
          <div className="space-y-8">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setScreen("inicio")}
              className="mb-4"
            >
              <ArrowLeft className="h-6 w-6 mr-2" />
              Volver
            </Button>
            <h2 className="text-4xl font-bold text-center mb-12">Ingrese su RUT</h2>
            <div className="max-w-2xl mx-auto space-y-8">
              <Input
                value={rut}
                onChange={(e) => setRut(e.target.value)}
                placeholder="12.345.678-9"
                className="text-4xl p-12 text-center"
                maxLength={12}
              />
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, "K", 0, "←"].map((num) => (
                  <Button
                    key={num}
                    onClick={() => {
                      if (num === "←") {
                        setRut(rut.slice(0, -1));
                      } else {
                        setRut(rut + num);
                      }
                    }}
                    className="h-24 text-3xl font-bold"
                    variant={num === "←" ? "destructive" : "outline"}
                  >
                    {num}
                  </Button>
                ))}
              </div>
              <Button
                onClick={handleGenerateTicket}
                disabled={rut.length < 8}
                className="w-full h-20 text-3xl bg-gradient-primary"
              >
                <Printer className="h-8 w-8 mr-4" />
                Generar Ticket
              </Button>
            </div>
          </div>
        )}

        {/* Pantalla Ticket */}
        {screen === "ticket" && (
          <div className="text-center space-y-12 py-12">
            <div className="bg-gradient-primary text-primary-foreground rounded-3xl p-12 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-8">Su Número de Atención</h2>
              <div className="text-[120px] font-bold leading-none mb-8">{ticketNumber}</div>
              <p className="text-2xl mb-4">
                Servicio: {servicios.find((s) => s.id === selectedService)?.nombre}
              </p>
              <p className="text-xl opacity-90">RUT: {rut}</p>
            </div>
            <div className="bg-accent/10 border-4 border-accent rounded-2xl p-8 max-w-2xl mx-auto">
              <p className="text-2xl font-bold text-accent mb-4">Por favor espere</p>
              <p className="text-xl text-muted-foreground">
                Su número será llamado en el visor de atención
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="absolute bottom-8 left-0 right-0 text-center text-muted-foreground">
          <p className="text-lg">Municipalidad de Las Condes - Atención Ciudadana</p>
        </div>
      </Card>
    </div>
  );
};

export default Totem;
