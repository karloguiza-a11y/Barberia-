# BARRIO 23 — Landing Page

Landing page de una barbería premium con estética urbana/streetwear
(Next.js 14 + TypeScript + Tailwind CSS + Framer Motion).

## Requisitos

- Node.js 18.17 o superior
- npm

## Instalación

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura

```
app/
  layout.tsx       # Carga de tipografías (Bebas Neue, Poppins, Inter) y metadata
  page.tsx          # Composición de la landing
  globals.css        # Base, grano de textura, marquee, focus states
components/
  Navbar.tsx
  Hero.tsx
  Marquee.tsx        # Ribbon animado — elemento de firma visual
  Nosotros.tsx
  Servicios.tsx      # Tarjetas con número de silla estilo jersey
  Galeria.tsx
  Testimonios.tsx
  Ubicacion.tsx       # Mapa embebido
  ReservarCTA.tsx     # Ancla #reservar (aquí se conectará el formulario real)
  Footer.tsx
```

## Paleta y tipografía

- Negro `#0D0D0D`, Gris oscuro `#1A1A1A`, Blanco `#FFFFFF`, Dorado `#C9A227`
- Display: Bebas Neue · Encabezados/UI: Poppins · Cuerpo: Inter

## Notas

- Las imágenes usan Unsplash como placeholder — reemplázalas por fotos reales
  del local antes de producción.
- El mapa usa un embed público de Google Maps sin API key; para producción
  se recomienda una Google Maps API key propia.
- El botón "Reservar ahora" apunta al ancla `#reservar`, donde en la
  siguiente etapa se conectará el formulario de citas real (con selección
  de barbero, horario disponible y subida de imagen de referencia).

## Próximos módulos del proyecto (fuera de este entregable)

1. Sistema de reservas (formulario + disponibilidad en tiempo real)
2. Backend (Node.js + Express + Prisma + PostgreSQL)
3. Panel de administrador (dashboard, calendario, gestión de barberos/servicios)
4. Autenticación (JWT + roles) y almacenamiento de imágenes (Cloudinary/S3)
