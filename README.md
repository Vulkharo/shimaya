# SHIMAYA — Sistema Web de Gestión de Reservas

Aplicación web desarrollada en **React + Vite** y **Bootstrap 5** para centralizar la gestión de reservas de mesas del restaurante SHIMAYA (Lima, Perú), evitando duplicaciones y conflictos de horarios en tiempo real.

## Tecnologías y Arquitectura
- **React 18+ & Vite:** Entorno de desarrollo moderno con carga rápida (HMR).
- **React Router DOM:** Navegación modular entre vistas de Cliente y Administrador.
- **Bootstrap 5 & Bootstrap Icons:** Interfaz responsiva adaptable a escritorio y móvil.
- **Custom Hook (`useReservas`) + Context API:** Gestión centralizada del estado con `useState`, sincronización y validación de conflictos en tiempo real con `useEffect`, y persistencia en `localStorage`.

## Requisitos Previos
- Node.js v18 o superior
- npm v9 o superior

## Instalación y Ejecución
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Vulkharo/shimaya.git
   cd SHIMAYA