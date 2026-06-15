import Link from "next/link";
import { Sparkles } from "lucide-react";
import { AuthForm } from "@/components/auth-form";

export default function SignupPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden bg-muted/20 order-2">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-indigo-500/20 via-background to-background" />
        <Link href="/" className="relative z-10 flex items-center gap-2 w-fit ml-auto">
          <span className="font-bold text-lg tracking-tight">FlowChat AI</span>
          <div className="bg-primary/20 p-2 rounded-full">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
        </Link>
        <div className="relative z-10 text-right">
          <h1 className="text-4xl font-bold mb-4">Join the future</h1>
          <p className="text-muted-foreground text-lg max-w-md ml-auto">
            Experience the power of autonomous AI agents working alongside your sales team.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center p-8 bg-background relative overflow-hidden order-1">
        {/* Subtle background glow */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="w-full max-w-md space-y-8 relative z-10">
          <div className="text-center lg:text-left mb-8">
            <h2 className="text-3xl font-bold tracking-tight">Create an account</h2>
            <p className="text-muted-foreground mt-2">Start your 14-day free trial today</p>
          </div>
          <AuthForm type="signup" />
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:text-primary/80 hover:underline font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
