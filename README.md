# Generador de Recibo de Caja Menor

Una aplicación web profesional para generar recibos de caja menor con diseño limpio y moderno, construida con Astro.

## ✨ Características

- **Formulario Interactivo**: Campos completos para todos los detalles del recibo
- **Vista Previa en Tiempo Real**: Actualización instantánea del recibo mientras escribes
- **Generación de Imagen**: Descarga el recibo como imagen PNG de alta calidad
- **Diseño Responsivo**: Funciona perfectamente en dispositivos móviles y de escritorio
- **Interfaz Profesional**: Diseño limpio con esquema de colores verde profesional
- **Validación de Formulario**: Campos requeridos para asegurar completitud
- **Arquitectura Modular**: Código organizado en componentes reutilizables

## 🏗️ Arquitectura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── ReceiptForm.astro    # Formulario del recibo
│   └── ReceiptPreview.astro # Vista previa del recibo
├── layouts/            # Layouts de la aplicación
│   └── Layout.astro        # Layout principal con estilos globales
├── pages/              # Páginas de la aplicación
│   └── index.astro         # Página principal
└── scripts/            # Scripts de TypeScript
    └── receiptUtils.ts     # Lógica del generador de recibos
```

## 🎨 Diseño

- **Colores**: Esquema verde profesional (#22c55e)
- **Tipografía**: Fuentes modernas y legibles
- **Layout**: Diseño de dos columnas con formulario y vista previa
- **Responsivo**: Adaptable a diferentes tamaños de pantalla

## 🚀 Instalación

1. Clona el repositorio:
```bash
git clone <repository-url>
cd recibo-caja-mejor
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:4321`

## 📱 Uso

1. **Llena el Formulario**: Completa todos los campos del recibo
2. **Vista Previa**: Observa cómo se actualiza el recibo en tiempo real
3. **Genera Imagen**: Haz clic en "Generar Imagen del Recibo"
4. **Descarga**: El recibo se descargará automáticamente como imagen PNG

## 🛠️ Tecnologías

- **Astro**: Framework web moderno y rápido
- **TypeScript**: Tipado estático para mejor mantenibilidad
- **HTML2Canvas**: Generación de imágenes desde HTML
- **CSS Grid**: Layout responsivo y flexible
- **Componentes Modulares**: Arquitectura limpia y reutilizable

## 📋 Campos del Recibo

- Número de Recibo
- Monto ($)
- Ciudad
- Fecha
- Pagado a
- Concepto
- La suma de (en letras)
- Código (opcional)
- Aprobado (opcional)
- Firma y Sello
- Número de Identificación

## 🎯 Características Técnicas

- **Escala de Imagen**: 2x para calidad de impresión
- **Formato de Salida**: PNG con fondo blanco
- **Validación**: Campos requeridos y validación de tipos
- **Accesibilidad**: Labels apropiados y estructura semántica
- **Código Limpio**: Separación de responsabilidades en componentes

## 🏛️ Estructura de Componentes

### Layout.astro
- Contiene la estructura HTML base
- Incluye todos los estilos CSS globales
- Maneja el `<head>` y `<body>` de la aplicación

### ReceiptForm.astro
- Formulario completo con todos los campos
- Validación HTML5 nativa
- Diseño responsivo y accesible

### ReceiptPreview.astro
- Vista previa del recibo en tiempo real
- Estructura idéntica al recibo final
- Campos que se actualizan dinámicamente

### receiptUtils.ts
- Lógica de negocio en TypeScript
- Manejo de eventos del formulario
- Generación de imágenes con HTML2Canvas
- Actualización en tiempo real de la vista previa

## 📱 Responsividad

- **Desktop**: Layout de dos columnas
- **Tablet**: Adaptación automática del grid
- **Mobile**: Layout de una columna optimizado

## 🔧 Personalización

El diseño puede personalizarse fácilmente modificando:
- Variables CSS en `Layout.astro`
- Estilos de formulario en `ReceiptForm.astro`
- Layout del recibo en `ReceiptPreview.astro`
- Tipografía y espaciado en los estilos globales

## 🚀 Ventajas de la Arquitectura Modular

- **Mantenibilidad**: Código organizado y fácil de mantener
- **Reutilización**: Componentes que pueden reutilizarse
- **Escalabilidad**: Fácil agregar nuevas funcionalidades
- **Testing**: Componentes individuales más fáciles de probar
- **Colaboración**: Múltiples desarrolladores pueden trabajar en paralelo

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

---

Desarrollado con ❤️ usando Astro y TypeScript
