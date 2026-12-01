# Job Application Tracker

A beginner-friendly starter project for tracking job applications. It uses
Next.js, TypeScript, and Tailwind CSS.

## Requirements

- Node.js (LTS)
- npm

## Get started

Open a terminal in the project folder and install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

On Windows PowerShell, if `npm` is blocked by the script execution policy, use
the `.cmd` version instead:

```powershell
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

```text
src/
  app/
    add/page.tsx       The starter form page
    page.tsx           The home page and application-list placeholder
    layout.tsx         Shared page layout and navigation
  components/
    Navbar.tsx         Links to Home and Add Application
  hooks/
    useLocalStorage.ts Reusable browser localStorage hook
  types/
    application.ts     Application data and status types
```

## Current status

The home page, navigation, and starter form are in place. The form does not save
applications yet, and the home page does not display saved applications yet.
The localStorage hook is ready to use, but it is not connected to either page.
No database or extra runtime libraries are used.

## Useful commands

```bash
npm run lint
npm run build
```

In PowerShell, use `npm.cmd` instead of `npm` if the execution policy blocks
the npm script.
