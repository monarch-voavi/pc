import Header from './Header';
import StepNav from './StepNav';
import CompatibilityBanner from './CompatibilityBanner';
import ComponentSelector from './ComponentSelector';
import BuildSummary from './BuildSummary';
import { useConfigStore } from '../store/useConfigStore';

export default function App() {
  const { build } = useConfigStore();

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 font-sans flex flex-col">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Main panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <StepNav />
          <CompatibilityBanner build={build} />
          <ComponentSelector />
        </div>

        {/* Sidebar */}
        <BuildSummary />
      </div>
    </div>
  );
}
