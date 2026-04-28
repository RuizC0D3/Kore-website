# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**KORE** - Ultra-minimalist E-commerce Platform built with React, Vite, and Supabase.

## Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS v3
- **State**: Zustand
- **Routing**: React Router DOM v6
- **Animations**: Framer Motion
- **Backend**: Supabase (PostgreSQL + Auth)

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (http://localhost:3000) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/     # Navbar, Footer, ProductCard, CartDrawer
├── pages/          # Home, ProductDetail, Cart, Category, About, Contact
├── store/          # Zustand stores (cart, products, categories)
├── types/          # TypeScript types
├── services/       # Supabase API service
└── utils/          # Helper functions
```

## Categories

Products organized by:
- **procesadores** - Processors
- **tarjetas-graficas** - Graphics Cards
- **consolas** - Consoles
- **celulares** - Mobile Phones

## Supabase Setup

1. Create project at [supabase.com](https://supabase.com)
2. Add credentials to `.env`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_SUPABASE_SECRET`
3. Run SQL from `supabase-schema.sql` in Supabase dashboard

## Color Palette

- Background: `#FAFAFA`
- Text: `#1A1A1A`
- Accent: `#10B981` (emerald)
- Border: `#E5E5E5`
