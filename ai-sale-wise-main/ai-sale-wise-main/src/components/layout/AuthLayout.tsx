import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-dashboard flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            POS Master
          </h1>
          <p className="text-muted-foreground">
            AI-Powered Point of Sale System
          </p>
        </div>
        
        <div className="bg-card rounded-xl shadow-elegant border p-6">
          {children}
        </div>
        
        <div className="text-center mt-6 text-sm text-muted-foreground">
          © 2024 POS Master. All rights reserved.
        </div>
      </div>
    </div>
  );
}