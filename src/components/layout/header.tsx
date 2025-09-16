import { Logo } from '@/components/icons/logo';

export function Header() {
  return (
    <header className="py-4 px-4 md:px-6 border-b bg-card">
      <div className="container mx-auto flex items-center gap-3">
        <Logo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold font-headline text-foreground">
          AutoInspect
        </h1>
      </div>
    </header>
  );
}
