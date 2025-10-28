import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Clock, CheckCircle, XCircle, Calendar, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import logoLasCondes from "@/assets/logo-lascondes.svg";

const Dashboard = () => {
  const stats = [
    {
      title: "Atenciones Hoy",
      value: "147",
      change: "+12%",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Tiempo Promedio Espera",
      value: "8 min",
      change: "-5%",
      icon: Clock,
      color: "text-accent",
    },
    {
      title: "Atenciones Completadas",
      value: "132",
      change: "+8%",
      icon: CheckCircle,
      color: "text-accent",
    },
    {
      title: "No Show",
      value: "15",
      change: "+2",
      icon: XCircle,
      color: "text-destructive",
    },
  ];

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

      <header className="bg-gradient-primary text-primary-foreground shadow-elevated">
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold">Dashboard de Atención</h1>
          <p className="text-primary-foreground/90 mt-2">
            Municipalidad de Las Condes - Panel de Administración
          </p>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title} className="p-6 shadow-card hover:shadow-elevated transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className={`text-sm mt-2 font-medium ${stat.color}`}>{stat.change}</p>
                </div>
                <div className={`${stat.color} bg-secondary p-4 rounded-lg`}>
                  <stat.icon className="h-8 w-8" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="h-6 w-6 text-primary" />
              <h2 className="text-xl font-bold">Próximas Citas</h2>
            </div>
            <div className="space-y-4">
              {[
                { time: "10:00", name: "Juan Pérez", service: "Certificados", status: "confirmado" },
                { time: "10:30", name: "María González", service: "Permisos", status: "pendiente" },
                { time: "11:00", name: "Carlos Silva", service: "Pagos", status: "confirmado" },
              ].map((cita, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{cita.time}</p>
                    </div>
                    <div>
                      <p className="font-semibold">{cita.name}</p>
                      <p className="text-sm text-muted-foreground">{cita.service}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      cita.status === "confirmado"
                        ? "bg-accent/10 text-accent"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {cita.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h2 className="text-xl font-bold">Estadísticas de la Semana</h2>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Certificados</span>
                  <span className="text-sm font-bold">245</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-gradient-primary h-3 rounded-full" style={{ width: "85%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Permisos</span>
                  <span className="text-sm font-bold">178</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-gradient-primary h-3 rounded-full" style={{ width: "65%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Pagos</span>
                  <span className="text-sm font-bold">312</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-gradient-primary h-3 rounded-full" style={{ width: "95%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Consultas</span>
                  <span className="text-sm font-bold">156</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-gradient-primary h-3 rounded-full" style={{ width: "55%" }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
