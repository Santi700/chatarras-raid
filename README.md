# Chatarras Raid 2027: app del equipo

App instalable (PWA) para los 3 del equipo: etapas, roadbook, tareas, gastos, material, turnos y mecánica rápida.
Funciona sin cobertura y es gratis: código en GitHub Pages y datos en Supabase (plan Free, sin tarjeta).

Dirección de la app: https://santi700.github.io/chatarras-raid/

## Puesta en marcha (una sola vez)

1. **Supabase**: crea un proyecto en https://supabase.com (región Europa).
2. **SQL Editor > New query**: pega `supabase.sql` y pulsa *Run*. Después, en otra consulta, añade cada email del equipo:
   `insert into public.members (email) values ('email@ejemplo.com') on conflict do nothing;`
   Para quitar a alguien: `delete from public.members where email = 'email@ejemplo.com';`
3. **Authentication > Sign In / Providers > Email**: desactiva *Allow new users to sign up*, para que nadie pueda crearse cuenta.
4. **Cuentas**: en *Authentication > Users > Add user > Create new user*, crea cada cuenta con email y una contraseña provisional, y marca *Auto Confirm User*.
   Cada uno puede cambiar su contraseña dentro de la app, en la pestaña Extras.
   Para que vea los datos, su email también tiene que estar en la tabla `members` (paso 2).
5. **Project Settings > API**: copia *Project URL* y *anon public key* en `config.js`.
6. **GitHub Pages**: Settings > Pages > Deploy from branch > `main` / root.

## Instalar en el móvil

- **iPhone**: abre el enlace en Safari > Compartir > *Añadir a pantalla de inicio*.
- **Android**: abre el enlace en Chrome > menú > *Instalar app*.

Entra con tu email y tu contraseña. La sesión se queda guardada en el móvil.

## Sin cobertura

- La app y los últimos datos quedan guardados en el móvil.
- Los cambios que hagáis sin cobertura se suben solos al volver la conexión.
- Los PDF e imágenes del roadbook se descargan al móvil la primera vez que abres la app con cobertura después de subirlos.

## Nota

Supabase pausa los proyectos gratis tras 7 días sin uso. Si pasa, entra en supabase.com y pulsa *Restore*.
Usad la app al menos una vez por semana, sobre todo en las semanas del raid.
