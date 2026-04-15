import { Cpu } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center gap-3 px-6 py-4 border-b border-[#2a2a3a] bg-[#0a0a0f]">
      <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
        <Cpu className="w-5 h-5 text-purple-400" />
      </div>
      <div>
        <h1 className="font-bold text-gray-100 text-lg leading-tight">PC Configurator</h1>
        <p className="text-xs text-gray-600">Build your dream rig</p>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow" />
        <span className="text-xs text-gray-600">Live pricing</span>
      </div>
    </header>
  );
}
