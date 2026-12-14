import { useState } from 'react';
import { Button } from '@konradkolibski/ds-pilot';

// Ekran do weryfikacji pilota: po każdej nowej wersji DS sprawdzasz tu, czy zmiana z Figmy dotarła.
export function App() {
  const [dark, setDark] = useState(false);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
  };

  return (
    <main className="mx-auto flex max-w-(--container-xl) flex-col gap-lg p-xl">
      <h1 className="text-heading-4 font-semibold">Aplikacja testowa DS</h1>
      <p className="text-small text-muted-foreground">
        Wersja paczki widoczna w package.json. Nowe wersje przychodzą jako PR od Renovate.
      </p>
      <div className="flex flex-wrap gap-sm">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button size="sm">Small</Button>
      </div>
      <div>
        <Button variant="secondary" onClick={toggle}>
          Tryb: {dark ? 'dark' : 'light'}
        </Button>
      </div>
    </main>
  );
}
