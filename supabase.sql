-- Chatarras Raid 2027: base de datos (pegar entero en Supabase > SQL Editor > Run)

-- 1. Miembros del equipo: solo estos emails pueden leer y escribir.
create table if not exists public.members (email text primary key);
-- Los emails NO van en este archivo (el repositorio es público).
-- Se añaden aparte en el SQL Editor, uno por línea:
--   insert into public.members (email) values ('email@ejemplo.com') on conflict do nothing;

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members m where lower(m.email) = lower(auth.jwt() ->> 'email'));
$$;

alter table public.members enable row level security;
drop policy if exists "members read" on public.members;
create policy "members read" on public.members for select to authenticated using (public.is_member());

-- 2. Datos de la app: tareas, gastos, material, roadbook y ajustes.
create table if not exists public.items (
  id text primary key,
  col text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.items enable row level security;
drop policy if exists "team all" on public.items;
create policy "team all" on public.items for all to authenticated
  using (public.is_member()) with check (public.is_member());

-- Cambios en directo entre los 3 móviles
do $$ begin
  alter publication supabase_realtime add table public.items;
exception when duplicate_object then null; end $$;

-- 3. Archivos del roadbook (PDF e imágenes), privados para el equipo.
insert into storage.buckets (id, name, public, file_size_limit)
values ('roadbook', 'roadbook', false, 52428800)
on conflict (id) do nothing;
drop policy if exists "team roadbook read" on storage.objects;
drop policy if exists "team roadbook write" on storage.objects;
drop policy if exists "team roadbook delete" on storage.objects;
create policy "team roadbook read" on storage.objects for select to authenticated
  using (bucket_id = 'roadbook' and public.is_member());
create policy "team roadbook write" on storage.objects for insert to authenticated
  with check (bucket_id = 'roadbook' and public.is_member());
create policy "team roadbook delete" on storage.objects for delete to authenticated
  using (bucket_id = 'roadbook' and public.is_member());

-- 4. Datos iniciales: tareas, lista de material y ajustes.
insert into public.items (id,col,data) values
('tasks/s01','tasks','{"cat": "Inscripción", "created": 1, "done": false, "due": "2027-01", "title": "Confirmar con la organización si hay plaza o lista de espera para noviembre 2027", "who": "Todos"}'::jsonb),
('tasks/s02','tasks','{"cat": "Inscripción", "created": 2, "done": false, "due": "2027-01", "title": "Pagar la reserva de plaza (100 €)", "who": "Todos"}'::jsonb),
('tasks/s03','tasks','{"cat": "Inscripción", "created": 3, "done": false, "due": "2027-05", "title": "Formalizar la inscripción completa (2.940 € para 3)", "who": "Todos"}'::jsonb),
('tasks/s04','tasks','{"cat": "Coche", "created": 4, "done": false, "due": "2027-01", "title": "Decidir el presupuesto máximo del coche entre los 3", "who": "Todos"}'::jsonb),
('tasks/s05','tasks','{"cat": "Coche", "created": 5, "done": false, "due": "2027-03", "title": "Elegir coche: comprobar fecha de 1ª matriculación (turismo < 2010, 4x4 < 2006) y 3+ plazas en ficha", "who": "Todos"}'::jsonb),
('tasks/s06','tasks','{"cat": "Coche", "created": 6, "done": false, "due": "2027-04", "title": "Comprar el coche y ponerlo a nombre de uno del equipo", "who": "Todos"}'::jsonb),
('tasks/s07','tasks','{"cat": "Coche", "created": 7, "done": false, "due": "2027-06", "title": "Revisión completa en taller: distribución, frenos, suspensión, radiador, batería", "who": "Todos"}'::jsonb),
('tasks/s08','tasks','{"cat": "Coche", "created": 8, "done": false, "due": "2027-08", "title": "Montar cubrecárter, ruedas all terrain y 2 ruedas de repuesto", "who": "Todos"}'::jsonb),
('tasks/s09','tasks','{"cat": "Coche", "created": 9, "done": false, "due": "2027-08", "title": "Instalar baca o portaequipajes y soporte para la tablet", "who": "Todos"}'::jsonb),
('tasks/s10','tasks','{"cat": "Coche", "created": 10, "done": false, "due": "2027-09", "title": "Prueba de carga: meter todo el material y los 3 en el coche", "who": "Todos"}'::jsonb),
('tasks/s11','tasks','{"cat": "Coche", "created": 11, "done": false, "due": "2027-10", "title": "Cambio de aceite y filtros justo antes de salir", "who": "Todos"}'::jsonb),
('tasks/s12','tasks','{"cat": "Documentación", "created": 12, "done": false, "due": "2027-09", "title": "ITV en vigor hasta después del raid", "who": "Todos"}'::jsonb),
('tasks/s13','tasks','{"cat": "Documentación", "created": 13, "done": false, "due": "2027-06", "title": "Pasaportes de los 3 con al menos 6 meses de validez en noviembre", "who": "Todos"}'::jsonb),
('tasks/s14','tasks','{"cat": "Documentación", "created": 14, "done": false, "due": "2027-09", "title": "Seguro del coche con cobertura en Marruecos (MA en carta verde) y grúa", "who": "Todos"}'::jsonb),
('tasks/s15','tasks','{"cat": "Documentación", "created": 15, "done": false, "due": "2027-09", "title": "Permiso internacional de conducir (DGT) para los 3", "who": "Todos"}'::jsonb),
('tasks/s16','tasks','{"cat": "Documentación", "created": 16, "done": false, "due": "2027-06", "title": "Leer qué cubre el seguro de viaje incluido y decidir si ampliarlo", "who": "Todos"}'::jsonb),
('tasks/s17','tasks','{"cat": "Documentación", "created": 17, "done": false, "due": "2027-10", "title": "Copias de todos los documentos en papel y en la nube", "who": "Todos"}'::jsonb),
('tasks/s18','tasks','{"cat": "Material", "created": 18, "done": false, "due": "2027-08", "title": "Comprar el material obligatorio (ver pestaña Material)", "who": "Todos"}'::jsonb),
('tasks/s19','tasks','{"cat": "Material", "created": 19, "done": false, "due": "2027-09", "title": "Probar tienda, sacos y cocina en una noche de acampada", "who": "Todos"}'::jsonb),
('tasks/s20','tasks','{"cat": "Logística", "created": 20, "done": false, "due": "2027-07", "title": "Reservar hotel la noche antes de la salida en Cádiz", "who": "Todos"}'::jsonb),
('tasks/s21','tasks','{"cat": "Logística", "created": 21, "done": false, "due": "2027-09", "title": "Planear la vuelta desde Marrakech (noches, ferry abierto)", "who": "Todos"}'::jsonb),
('tasks/s22','tasks','{"cat": "Logística", "created": 22, "done": false, "due": "2027-03", "title": "Pedir días libres en el trabajo (29 oct al 7 nov aprox.)", "who": "Todos"}'::jsonb),
('tasks/s23','tasks','{"cat": "Logística", "created": 23, "done": false, "due": "2027-02", "title": "Crear bote común y cuenta compartida para gastos", "who": "Todos"}'::jsonb),
('tasks/s24','tasks','{"cat": "Logística", "created": 24, "done": false, "due": "2027-03", "title": "Nombre del equipo, Instagram y diseño de vinilos", "who": "Todos"}'::jsonb),
('tasks/s25','tasks','{"cat": "Logística", "created": 25, "done": false, "due": "2027-06", "title": "Buscar patrocinadores locales", "who": "Todos"}'::jsonb),
('tasks/s26','tasks','{"cat": "Formación", "created": 26, "done": false, "due": "2027-07", "title": "Curso o práctica de conducción en arena", "who": "Todos"}'::jsonb),
('tasks/s27','tasks','{"cat": "Formación", "created": 27, "done": false, "due": "2027-08", "title": "Practicar navegación con roadbook y app (CAP, km parciales)", "who": "Todos"}'::jsonb),
('tasks/s28','tasks','{"cat": "Formación", "created": 28, "done": false, "due": "2027-09", "title": "Taller casero: los 3 cambian una rueda, una correa y un filtro de gasoil", "who": "Todos"}'::jsonb),
('tasks/s29','tasks','{"cat": "Formación", "created": 29, "done": false, "due": "2027-09", "title": "Curso básico de primeros auxilios", "who": "Todos"}'::jsonb),
('tasks/s30','tasks','{"cat": "Solidario", "created": 30, "done": false, "due": "2027-10", "title": "Reunir 10 kg de alimentos y 10 kg de material escolar", "who": "Todos"}'::jsonb),
('tasks/s31','tasks','{"cat": "Solidario", "created": 31, "done": false, "due": "2027-10", "title": "Recoger ropa infantil, calzado y pelotas para donar", "who": "Todos"}'::jsonb),
('gear/g01','gear','{"name": "Neumáticos all terrain o reforzados (juego)", "grp": "Obligatorio", "cost": 450, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g02','gear','{"name": "2 ruedas de repuesto completas (llanta y neumático)", "grp": "Obligatorio", "cost": 150, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g03','gear','{"name": "Extintor de 2 kg (o 2 de 1 kg)", "grp": "Obligatorio", "cost": 25, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g04','gear','{"name": "Cubrecárter de hierro o duraluminio", "grp": "Obligatorio", "cost": 250, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g05','gear','{"name": "Eslinga de 8 m, 1.500 kg, con 2 grilletes", "grp": "Obligatorio", "cost": 35, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g06','gear','{"name": "Pala", "grp": "Obligatorio", "cost": 20, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g07','gear','{"name": "Bidón de combustible de 10 L o más", "grp": "Obligatorio", "cost": 25, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g08','gear','{"name": "Triángulos o luz V16 y chalecos", "grp": "Obligatorio", "cost": 30, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g09','gear','{"name": "Botiquín completo", "grp": "Obligatorio", "cost": 40, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g10','gear','{"name": "Toma 12 V y cargador USB", "grp": "Obligatorio", "cost": 15, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g11','gear','{"name": "2 bidones de agua de 5 L", "grp": "Obligatorio", "cost": 10, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g12','gear','{"name": "Tienda de campaña para 3", "grp": "Obligatorio", "cost": 120, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g13','gear','{"name": "Sacos de dormir (3)", "grp": "Obligatorio", "cost": 150, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g14','gear','{"name": "Esterillas o colchones (3)", "grp": "Obligatorio", "cost": 60, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g15','gear','{"name": "2 móviles o tablet con la app (Android 10+)", "grp": "Obligatorio", "cost": 0, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g16','gear','{"name": "Mapa Michelin de Marruecos en papel", "grp": "Obligatorio", "cost": 12, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g17','gear','{"name": "Geolocalizador (alquiler a la organización)", "grp": "Obligatorio", "cost": 100, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g18','gear','{"name": "Planchas de desatasco (par)", "grp": "Recuperación", "cost": 80, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g19','gear','{"name": "Compresor 12 V y manómetro", "grp": "Recuperación", "cost": 50, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g20','gear','{"name": "Kit de mechas para neumáticos", "grp": "Recuperación", "cost": 15, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g21','gear','{"name": "Gato hidráulico o de botella y tabla base", "grp": "Recuperación", "cost": 40, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g22','gear','{"name": "Pinzas de arranque o arrancador portátil", "grp": "Recuperación", "cost": 50, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g23','gear','{"name": "Guantes de trabajo", "grp": "Recuperación", "cost": 10, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g24','gear','{"name": "Baca o portaequipajes", "grp": "Coche", "cost": 150, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g25','gear','{"name": "Cinchas y redes para atar la carga", "grp": "Coche", "cost": 30, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g26','gear','{"name": "Bidones extra de agua (20-30 L en total)", "grp": "Coche", "cost": 20, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g27','gear','{"name": "Caja de herramientas básica", "grp": "Coche", "cost": 60, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g28','gear','{"name": "Recambios: filtros, correa, fusibles, bombillas", "grp": "Coche", "cost": 120, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g29','gear','{"name": "Aceite, anticongelante y líquido de frenos", "grp": "Coche", "cost": 40, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g30','gear','{"name": "Cinta autovulcanizante, americana, bridas, masilla epoxi", "grp": "Coche", "cost": 30, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g31','gear','{"name": "Inversor 12 V a 230 V o power bank grande", "grp": "Coche", "cost": 40, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g32','gear','{"name": "Soporte firme para tablet y móvil", "grp": "Navegación", "cost": 30, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g33','gear','{"name": "Libreta y bolígrafo para el roadbook", "grp": "Navegación", "cost": 5, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g34','gear','{"name": "Walkies PMR para convoy", "grp": "Navegación", "cost": 40, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g35','gear','{"name": "Hornillo, gas y cazo", "grp": "Camping", "cost": 40, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g36','gear','{"name": "Linternas frontales (3)", "grp": "Camping", "cost": 30, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g37','gear','{"name": "Nevera o bolsa térmica", "grp": "Camping", "cost": 30, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g38','gear','{"name": "Bolsas de basura y papel higiénico", "grp": "Camping", "cost": 5, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g39','gear','{"name": "Sillas plegables (3)", "grp": "Camping", "cost": 45, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g40','gear','{"name": "Forro polar y ropa de abrigo para 0 °C", "grp": "Personal", "cost": 0, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g41','gear','{"name": "Gafas de sol, buff y protector solar", "grp": "Personal", "cost": 0, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g42','gear','{"name": "Medicación personal y suero oral", "grp": "Personal", "cost": 15, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g43','gear','{"name": "SIM marroquí (comprar en el puerto)", "grp": "Personal", "cost": 10, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g44','gear','{"name": "10 kg de alimentos no perecederos", "grp": "Solidario", "cost": 25, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g45','gear','{"name": "10 kg de material escolar", "grp": "Solidario", "cost": 30, "state": "Falta", "who": "Todos"}'::jsonb),
('gear/g46','gear','{"name": "Pelotas, ropa infantil y calzado", "grp": "Solidario", "cost": 0, "state": "Falta", "who": "Todos"}'::jsonb),
('config/main','config','{"names": ["Persona 1", "Persona 2", "Persona 3"], "car": "", "budgets": {}}'::jsonb)
on conflict (id) do nothing;
