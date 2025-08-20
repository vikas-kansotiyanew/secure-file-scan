import React from 'react';
import { Shield } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-screen border-b bg-card/50 backdrop-blur-sm">
      <div className="w-full max-w-7xl mx-auto px-4 py-4"> {/* Reduced from py-6 to py-4 */}
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-blue-100/30"> {/* Changed to light blue background */}
            <Shield className="h-5 w-5 text-blue-400" /> {/* Smaller and light blue */}
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Secure File Scanner</h1> {/* Reduced from text-2xl */}
            <p className="text-xs text-muted-foreground">Advanced threat detection for your files</p> {/* Reduced from text-sm */}
          </div>
        </div>
      </div>
    </header>
  );
};

export { Header };