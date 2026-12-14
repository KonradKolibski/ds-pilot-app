# ds-pilot-app

Aplikacja testowa pilota DS. Sprawdza, czy zmiana z Figmy dociera do aplikacji jako nowa wersja paczki `@konradkolibski/ds-pilot`.

## Uruchomienie lokalnie

Jednorazowo zaloguj npm do GitHub Packages (token z uprawnieniem `read:packages`):

```bash
npm login --scope=@konradkolibski --auth-type=legacy --registry=https://npm.pkg.github.com
```

Potem:

```bash
npm install
npm run dev
```

## Aktualizacje DS (Renovate, wersja 1 flow)

| Typ wersji DS | Co się dzieje |
| --- | --- |
| patch | PR od Renovate wchodzi sam po zielonym CI |
| minor | PR czeka na review |
| major | PR czeka na review, w opisie changelog z listą zmian łamiących |
