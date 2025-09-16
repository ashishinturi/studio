import { AutoInspectPage } from '@/components/auto-inspect/auto-inspect-page';
import { Header } from '@/components/layout/header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <AutoInspectPage />
      </main>
    </div>
  );
}
