# Nexo Seguros — Prototipo Web de Correduría y Gestoría Digital (Estética Apple Pro Titanium)

Prototipo funcional full-stack pensado para **presentar a clientes** en España y listo para desplegarse en un **VPS de Hostinger** con persistencia real en base de datos.

---

## 1. Modelos Web de Referencia en España Analizados

La arquitectura funcional y comercial del prototipo sintetiza lo mejor de **3 referentes españoles**:

1. **Tuio (`tuio.com`)**
   - Estética minimalista inspirada en Apple, lenguaje sin letra pequeña, enfoque 100% transparente y flujo de cálculo ágil en 3 pasos con precio mensual y anual instantáneo.
2. **Peris Correduría (`peris.es`) / Pont Grup (`pontgrup.com`)**
   - Modelo de **correduría independiente multicompañía** (+25 aseguradoras como Allianz, AXA, Mapfre, Zurich, Generali, Sanitas, Adeslas), defensa del asegurado en siniestros con timeline transparente y cumplimiento regulatorio español (**DGSFP**, **RDL 3/2020** Art. 155 de análisis objetivo, Departamento de Atención al Cliente y Canal Ético Art. 199).
3. **SingularCover + Málaga Online / Coverfy**
   - Especialización en **Pymes y Autónomos** (RC Profesional, Comercio/Oficinas), integración de **servicios de Gestoría** (transferencias DGT + seguro, auditoría de pólizas, certificados inmediatos, cartas de baja 30 días) y **Área de Cliente unificada**.

---

## 2. Arquitectura y Elección de Base de Datos

- **Framework:** Next.js 15 (App Router, TypeScript) + React 19 + Tailwind CSS v4 + Framer Motion + Lucide Icons.
- **Base de datos recomendada para este prototipo y VPS:** **SQLite con Prisma ORM (`prisma@6.6.0`)**.
  - **¿Por qué SQLite + Prisma?**
    - Cero servidores externos que mantener en local ni en el VPS inicial (un único archivo persistente `/app/data/prod.db` en volumen Docker).
    - Copia de seguridad instantánea copiando un archivo.
    - Esquema relacional tipado (`User`, `Quote`, `Policy`, `Claim`, `GestoriaRequest`, `ContactLead`) migrable en minutos a **PostgreSQL** cambiando `provider = "postgresql"` en `prisma/schema.prisma` cuando la cartera crezca.

---

## 3. Credenciales de Demostración (1-Clic en `/acceso`)

- **Cliente Demo:** `carlos.mendoza@ejemplo.es` / `Demo2026!`
  - Incluye 4 pólizas activas (Allianz Auto, Mapfre Hogar, Sanitas Salud, AXA RC Pyme), 2 siniestros (`SIN-2026-104` y `SIN-2026-089`) y trámites de gestoría.
- **Gestor / Corredor Demo (CRM):** `admin@nexoseguros.es` / `Admin2026!`
  - Acceso completo a `/panel-gestor` para gestionar presupuestos, emitir nuevas pólizas en cartera, actualizar expedientes de siniestros y revisar leads.

---

## 4. Ejecución en Local

```bash
npm install
npm run db:setup
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

---

## 5. Despliegue en VPS Hostinger con Cloudflare Tunnel (`cloudflared`)

Sin abrir ningún puerto público en el VPS (`127.0.0.1:3010`):

1. Conecta por SSH a tu VPS de Hostinger y clona el repositorio:
   ```bash
   git clone https://github.com/si01jaj/aurea-gestoria-seguros.git /opt/nexo-seguros
   cd /opt/nexo-seguros
   ```
2. Crea el archivo `.env` en el servidor con una clave secreta segura:
   ```bash
   cat << 'EOF' > .env
   AUTH_SECRET=genera_aqui_una_clave_larga_aleatoria
   APP_PORT=3010
   COOKIE_SECURE=true
   EOF
   ```
3. Construye y arranca el contenedor:
   ```bash
   docker compose up -d --build
   ```
   - `docker-entrypoint.sh` crea automáticamente `/app/data/prod.db` y carga los datos demo si la BD está vacía.
   - Comprueba en local dentro del VPS: `curl http://127.0.0.1:3010/api/health`
4. En **Cloudflare Zero Trust → Networks → Tunnels → Public Hostname**, añade:
   - **Subdomain:** `seguros` · **Domain:** `jj-apps.com` (`https://seguros.jj-apps.com`)
   - **Service Type:** `HTTP`
   - **URL:** `127.0.0.1:3010` *(si `cloudflared` corre en el host)* o `nexo-seguros-web:3000` *(si `cloudflared` corre en Docker conectado a la misma red)*.
