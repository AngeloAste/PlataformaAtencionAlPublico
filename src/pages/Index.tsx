import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, Monitor, Smartphone, BarChart3, Bell, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import logoLasCondes from "@/assets/logo-lascondes.svg";

const Index = () => {
  const features = [
    {
      icon: Calendar,
      title: "Agendamiento Web",
      description: "Reserva tu hora de atención desde cualquier lugar",
    },
    {
      icon: Smartphone,
      title: "Tótem de Autoatención",
      description: "Sistema de autoservicio para emisión de tickets",
    },
    {
      icon: Monitor,
      title: "Visor de Llamados",
      description: "Pantallas con turnos en tiempo real",
    },
    {
      icon: BarChart3,
      title: "Dashboard Administrativo",
      description: "Métricas y estadísticas de atención",
    },
    {
      icon: Bell,
      title: "Recordatorios Automáticos",
      description: "Notificaciones por email y WhatsApp",
    },
    {
      icon: Shield,
      title: "Seguridad y Cumplimiento",
      description: "Sistema conforme a normativas municipales",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="bg-background border-b shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <img src={logoLasCondes} alt="Municipalidad de Las Condes" className="h-12" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Plataforma de Atención a Público
            </h1>
            <p className="text-2xl mb-8 opacity-90">
              Municipalidad de Las Condes
            </p>
            <p className="text-xl mb-12 opacity-80 max-w-3xl mx-auto">
              Sistema integral de agendamiento, gestión de filas y atención ciudadana.
              Digitaliza la experiencia de atención municipal con tecnología moderna y accesible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/agendamiento">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6">
                  Agendar Cita
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                  Panel Administrativo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">Funcionalidades del Sistema</h2>
          <p className="text-center text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            Plataforma completa que cumple con todos los requisitos técnicos de la licitación
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 shadow-card hover:shadow-elevated transition-all">
                <div className="bg-gradient-primary w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Módulos del Sistema</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Link to="/agendamiento">
              <Card className="p-8 shadow-card hover:shadow-elevated transition-all cursor-pointer border-2 hover:border-primary">
                <Calendar className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-2">Agendamiento Ciudadano</h3>
                <p className="text-muted-foreground">
                  Portal web para que los vecinos agenden sus citas de forma autónoma
                </p>
              </Card>
            </Link>
            <Link to="/dashboard">
              <Card className="p-8 shadow-card hover:shadow-elevated transition-all cursor-pointer border-2 hover:border-primary">
                <BarChart3 className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-2">Panel Administrativo</h3>
                <p className="text-muted-foreground">
                  Dashboard con métricas, estadísticas y gestión de atenciones
                </p>
              </Card>
            </Link>
            <Link to="/totem">
              <Card className="p-8 shadow-card hover:shadow-elevated transition-all cursor-pointer border-2 hover:border-primary">
                <Smartphone className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-2">Tótem de Autoatención</h3>
                <p className="text-muted-foreground">
                  Kiosko digital para emisión de tickets presenciales
                </p>
              </Card>
            </Link>
            <Link to="/visor">
              <Card className="p-8 shadow-card hover:shadow-elevated transition-all cursor-pointer border-2 hover:border-primary">
                <Monitor className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-2">Visor de Llamados</h3>
                <p className="text-muted-foreground">
                  Pantallas con turnos actuales y notificaciones visuales
                </p>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Cumplimiento Técnico</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">100%</p>
              <p className="text-lg opacity-90">Anexo 4-A</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">20</p>
              <p className="text-lg opacity-90">Días Implementación</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">7</p>
              <p className="text-lg opacity-90">Módulos Integrados</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">AA</p>
              <p className="text-lg opacity-90">Accesibilidad</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-lg">
            © 2025 Municipalidad de Las Condes - Sistema de Atención a Público
          </p>
          <p className="text-sm opacity-75 mt-2">
            Plataforma desarrollada según Bases Técnicas de Licitación
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
