import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, FileText, Mail, Phone, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import logoLasCondes from "@/assets/logo-lascondes.svg";

const Agendamiento = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    servicio: "",
    fecha: "",
    hora: "",
    rut: "",
    nombre: "",
    email: "",
    telefono: "",
  });

  const servicios = [
    { id: "certificados", nombre: "Certificados", icon: FileText },
    { id: "permisos", nombre: "Permisos de Circulación", icon: FileText },
    { id: "pagos", nombre: "Pagos y Contribuciones", icon: FileText },
    { id: "consultas", nombre: "Consultas Generales", icon: FileText },
  ];

  const horarios = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "14:00", "14:30", "15:00", "15:30", "16:00"
  ];

  const handleServiceSelect = (servicioId: string) => {
    setFormData({ ...formData, servicio: servicioId });
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Cita agendada exitosamente", {
      description: "Recibirá una confirmación por email y WhatsApp",
    });
    setStep(5);
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Navbar */}
      <nav className="bg-background border-b shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoLasCondes} alt="Municipalidad de Las Condes" className="h-12" />
          </Link>
          <Link to="/">
            <Button variant="ghost">Volver al Inicio</Button>
          </Link>
        </div>
      </nav>

      {/* Header */}
      <header className="bg-gradient-primary text-primary-foreground shadow-elevated">
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold">Agendamiento de Citas</h1>
          <p className="text-primary-foreground/90 mt-2">
            Municipalidad de Las Condes - Sistema de Agendamiento en Línea
          </p>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 max-w-4xl">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8 gap-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= s
                    ? "bg-gradient-primary text-primary-foreground shadow-elevated"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {s}
              </div>
              {s < 4 && (
                <div
                  className={`w-16 h-1 mx-2 transition-all ${
                    step > s ? "bg-primary" : "bg-secondary"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card className="p-8 shadow-elevated">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Seleccione el Servicio</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {servicios.map((servicio) => (
                  <button
                    key={servicio.id}
                    onClick={() => handleServiceSelect(servicio.id)}
                    className="p-6 border-2 border-border rounded-lg hover:border-primary hover:bg-secondary transition-all text-left group"
                  >
                    <servicio.icon className="h-10 w-10 text-primary mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold text-lg">{servicio.nombre}</h3>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Calendar className="h-7 w-7 text-primary" />
                Seleccione Fecha
              </h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="fecha">Fecha de Atención</Label>
                  <Input
                    id="fecha"
                    type="date"
                    value={formData.fecha}
                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                    className="mt-2"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <Button
                  onClick={() => setStep(3)}
                  disabled={!formData.fecha}
                  className="w-full bg-gradient-primary"
                >
                  Continuar
                </Button>
                <Button variant="outline" onClick={() => setStep(1)} className="w-full">
                  Volver
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Clock className="h-7 w-7 text-primary" />
                Seleccione Horario
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                {horarios.map((hora) => (
                  <button
                    key={hora}
                    onClick={() => {
                      setFormData({ ...formData, hora });
                      setStep(4);
                    }}
                    className={`p-4 border-2 rounded-lg font-bold transition-all ${
                      formData.hora === hora
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary hover:bg-secondary"
                    }`}
                  >
                    {hora}
                  </button>
                ))}
              </div>
              <Button variant="outline" onClick={() => setStep(2)} className="w-full">
                Volver
              </Button>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Datos Personales</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="rut">RUT</Label>
                  <Input
                    id="rut"
                    placeholder="12.345.678-9"
                    value={formData.rut}
                    onChange={(e) => setFormData({ ...formData, rut: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="nombre">Nombre Completo</Label>
                  <Input
                    id="nombre"
                    placeholder="Juan Pérez González"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">
                    <Mail className="inline h-4 w-4 mr-1" />
                    Correo Electrónico
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="telefono">
                    <Phone className="inline h-4 w-4 mr-1" />
                    Teléfono (WhatsApp)
                  </Label>
                  <Input
                    id="telefono"
                    placeholder="+56 9 1234 5678"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-primary">
                  Confirmar Cita
                </Button>
                <Button variant="outline" onClick={() => setStep(3)} className="w-full">
                  Volver
                </Button>
              </form>
            </div>
          )}

          {step === 5 && (
            <div className="text-center py-8">
              <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-12 w-12 text-accent" />
              </div>
              <h2 className="text-2xl font-bold mb-4">¡Cita Agendada Exitosamente!</h2>
              <div className="bg-secondary p-6 rounded-lg text-left max-w-md mx-auto mb-6">
                <p className="mb-2">
                  <strong>Servicio:</strong>{" "}
                  {servicios.find((s) => s.id === formData.servicio)?.nombre}
                </p>
                <p className="mb-2">
                  <strong>Fecha:</strong> {formData.fecha}
                </p>
                <p className="mb-2">
                  <strong>Hora:</strong> {formData.hora}
                </p>
                <p>
                  <strong>RUT:</strong> {formData.rut}
                </p>
              </div>
              <p className="text-muted-foreground mb-6">
                Recibirá confirmación por email 3 días antes y recordatorio por WhatsApp 2 días
                antes de su cita.
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => {
                    setStep(1);
                    setFormData({
                      servicio: "",
                      fecha: "",
                      hora: "",
                      rut: "",
                      nombre: "",
                      email: "",
                      telefono: "",
                    });
                  }} 
                  className="bg-gradient-primary"
                >
                  Agendar Otra Cita
                </Button>
                <Button variant="outline" onClick={() => window.location.href = "/"}>
                  Volver al Inicio
                </Button>
              </div>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};

export default Agendamiento;
