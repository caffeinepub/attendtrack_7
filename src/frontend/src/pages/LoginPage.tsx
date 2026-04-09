import { Button } from "@/components/ui/button";
import { BarChart3, Clock, ShieldCheck, Users } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const FEATURES = [
  {
    icon: Clock,
    title: "Real-Time Check-In",
    desc: "Instant clock-in/out with live session tracking and daily summaries.",
  },
  {
    icon: Users,
    title: "Team Visibility",
    desc: "Managers see team attendance, headcount, and daily status at a glance.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    desc: "Monthly summaries, department stats, and attendance trend insights.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Private",
    desc: "Identity-verified login. Your data lives on a decentralized platform.",
  },
];

export default function LoginPage() {
  const { login, isLoading } = useAuth();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Left — Branding panel */}
      <div className="relative flex flex-col justify-between bg-primary text-primary-foreground md:w-[42%] px-10 py-12 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute bottom-10 right-[-80px] w-80 h-80 rounded-full bg-white/5 pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight">
              AttendTrack
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl leading-tight mb-4">
            Modern Attendance
            <br />
            Management
          </h1>
          <p className="text-primary-foreground/75 text-base leading-relaxed max-w-sm">
            Streamline workforce attendance, leave management, and reporting —
            all in one place.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-4 mt-12 md:mt-0">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">
                    {feat.title}
                  </p>
                  <p className="text-xs text-primary-foreground/60 leading-relaxed mt-0.5">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 mt-8">
          <p className="text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} AttendTrack. Powered by caffeine.ai
          </p>
        </div>
      </div>

      {/* Right — Login panel */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 bg-background">
        <div className="w-full max-w-sm space-y-8" data-ocid="login-panel">
          <div className="text-center space-y-2">
            <h2 className="font-display font-bold text-2xl text-foreground">
              Welcome back
            </h2>
            <p className="text-sm text-muted-foreground">
              Sign in with Internet Identity to access your attendance
              dashboard.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 shadow-elevated space-y-6">
            {/* II Login button */}
            <Button
              size="lg"
              className="w-full font-semibold text-base h-12 transition-smooth"
              onClick={login}
              disabled={isLoading}
              data-ocid="login-btn"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Connecting…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  Sign in with Internet Identity
                </span>
              )}
            </Button>

            <div className="text-center space-y-1">
              <p className="text-xs text-muted-foreground">
                New to Internet Identity?{" "}
                <a
                  href="https://identity.ic0.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Create an anchor
                </a>
              </p>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                After signing in, use the{" "}
                <span className="font-medium text-foreground">user menu</span>{" "}
                to switch roles (employee / manager / admin) and explore all
                features.
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Your identity is secured by the Internet Computer.
            <br />
            No passwords stored.
          </p>
        </div>
      </div>
    </div>
  );
}
