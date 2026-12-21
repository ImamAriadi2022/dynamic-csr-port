-- Idempotent starter content for the portfolio.
-- Existing rows are never deleted or overwritten. The only UPDATE statements
-- below upgrade the exact starter placeholders from schema.sql.

begin;

-- The base profile inserted by the earlier schema migration used these exact
-- defaults. Update it only while all of those starter values remain untouched.
update public.profiles
set professional_title = 'Informatics Engineering Graduate',
    headline = 'Fresh Graduate in Informatics Engineering with an interest in Technology, Digital Solutions, Data Management, and Professional Operations.',
    biography = 'Lulusan S1 Teknik Informatika Universitas Lampung yang memiliki ketertarikan pada pengembangan teknologi digital, pengelolaan informasi, analisis, dan penyelesaian masalah. Memiliki pengalaman dalam pengembangan aplikasi berbasis web, pengelolaan proyek, dokumentasi, serta koordinasi kegiatan organisasi. Terbuka untuk mengembangkan kompetensi dan berkontribusi dalam lingkungan kerja profesional.',
    location = 'Punggur, Lampung Tengah, Lampung, Indonesia'
where full_name = 'Dian Fatonah'
  and professional_title = 'Professional Career Candidate'
  and headline = 'Lulusan Teknik Informatika yang siap berkontribusi melalui teknologi, analisis, dan pengelolaan informasi.'
  and biography = ''
  and location = 'Punggur, Lampung Tengah, Lampung'
  and email = ''
  and phone = ''
  and availability_status = 'Fresh Graduate';

insert into public.profiles(id, full_name, professional_title, headline, biography, location, email, phone, availability_status, is_published)
select '11111111-1111-4111-8111-111111111101',
       'Dian Fatonah',
       'Informatics Engineering Graduate',
       'Fresh Graduate in Informatics Engineering with an interest in Technology, Digital Solutions, Data Management, and Professional Operations.',
       'Lulusan S1 Teknik Informatika Universitas Lampung yang memiliki ketertarikan pada pengembangan teknologi digital, pengelolaan informasi, analisis, dan penyelesaian masalah. Memiliki pengalaman dalam pengembangan aplikasi berbasis web, pengelolaan proyek, dokumentasi, serta koordinasi kegiatan organisasi. Terbuka untuk mengembangkan kompetensi dan berkontribusi dalam lingkungan kerja profesional.',
       'Punggur, Lampung Tengah, Lampung, Indonesia', '', '', 'Fresh Graduate', true
where not exists (select 1 from public.profiles)
on conflict do nothing;

update public.education
set degree = 'Sarjana (S1)', description = 'Fresh Graduate'
where institution = 'Universitas Lampung'
  and degree = 'S1'
  and major = 'Teknik Informatika'
  and description = 'Lulus · Fresh Graduate'
  and is_graduated = true;

insert into public.education(id, institution, degree, major, description, is_graduated, display_order, is_published)
select '11111111-1111-4111-8111-111111111102', 'Universitas Lampung', 'Sarjana (S1)', 'Teknik Informatika', 'Fresh Graduate', true, 0, true
where not exists (select 1 from public.education where institution = 'Universitas Lampung' and major = 'Teknik Informatika')
on conflict do nothing;

insert into public.experiences(id, position, organization, location, employment_type, start_date, end_date, description, display_order, is_published)
select '11111111-1111-4111-8111-111111111201', 'Programmer', 'Hangugi Munhwa', '', '', date '2025-02-01', date '2025-04-01', 'Pengembangan website untuk lembaga pendidikan dan pelatihan bahasa Korea.', 0, true
where not exists (select 1 from public.experiences where organization = 'Hangugi Munhwa' and position = 'Programmer' and start_date = date '2025-02-01')
on conflict do nothing;

insert into public.experiences(id, position, organization, location, employment_type, start_date, end_date, description, display_order, is_published)
select '11111111-1111-4111-8111-111111111202', 'Full Stack Developer', 'Goshi', '', '', date '2024-12-01', date '2025-04-01', 'Pengembangan aplikasi dan website perusahaan menggunakan React.js dan Node.js, termasuk implementasi autentikasi, pengelolaan pengguna, dan integrasi API.', 1, true
where not exists (select 1 from public.experiences where organization = 'Goshi' and position = 'Full Stack Developer' and start_date = date '2024-12-01')
on conflict do nothing;

insert into public.experiences(id, position, organization, location, employment_type, start_date, end_date, description, display_order, is_published)
select '11111111-1111-4111-8111-111111111203', 'Production Manager', 'GiNK Technology', '', '', date '2024-10-01', date '2024-12-01', 'Koordinasi kegiatan produksi, pemantauan progres, pengelolaan tugas menggunakan Trello, dan penyusunan laporan.', 2, true
where not exists (select 1 from public.experiences where organization = 'GiNK Technology' and position = 'Production Manager' and start_date = date '2024-10-01')
on conflict do nothing;

insert into public.projects(id, title, slug, description, category, role, technologies, is_featured, display_order, is_published)
select '11111111-1111-4111-8111-111111111301', 'ParkFinder', 'parkfinder', 'Pengembangan antarmuka sistem parkir pintar berbasis web dan mobile.', 'Web & Mobile Application', 'Frontend Developer', array['React.js', 'Flutter'], true, 0, true
where not exists (select 1 from public.projects where slug = 'parkfinder')
on conflict do nothing;

insert into public.projects(id, title, slug, description, category, role, technologies, is_featured, display_order, is_published)
select '11111111-1111-4111-8111-111111111302', 'CVku', 'cvku', 'Platform pembuatan CV berbasis web dengan konsep pengelolaan profil dan template secara dinamis.', 'Web Application', 'Personal Project', '{}', true, 1, true
where not exists (select 1 from public.projects where slug = 'cvku')
on conflict do nothing;

insert into public.projects(id, title, slug, description, category, role, technologies, is_featured, display_order, is_published)
select '11111111-1111-4111-8111-111111111303', 'Archtera', 'archtera', 'Konsep platform pengembangan design system berbantuan AI.', 'SaaS / AI Application', 'Personal Project', '{}', false, 2, true
where not exists (select 1 from public.projects where slug = 'archtera')
on conflict do nothing;

insert into public.certifications(id, name, issuer, display_order, is_published)
select '11111111-1111-4111-8111-111111111401', 'Digital Marketing', 'BNSP', 0, true
where not exists (select 1 from public.certifications where name = 'Digital Marketing' and issuer = 'BNSP')
on conflict do nothing;

insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111501', 'React.js', 'Technical', 0, true where not exists (select 1 from public.skills where name = 'React.js' and category = 'Technical') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111502', 'Next.js', 'Technical', 1, true where not exists (select 1 from public.skills where name = 'Next.js' and category = 'Technical') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111503', 'JavaScript', 'Technical', 2, true where not exists (select 1 from public.skills where name = 'JavaScript' and category = 'Technical') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111504', 'TypeScript', 'Technical', 3, true where not exists (select 1 from public.skills where name = 'TypeScript' and category = 'Technical') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111505', 'Node.js', 'Technical', 4, true where not exists (select 1 from public.skills where name = 'Node.js' and category = 'Technical') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111506', 'Flutter', 'Technical', 5, true where not exists (select 1 from public.skills where name = 'Flutter' and category = 'Technical') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111507', 'HTML', 'Technical', 6, true where not exists (select 1 from public.skills where name = 'HTML' and category = 'Technical') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111508', 'CSS', 'Technical', 7, true where not exists (select 1 from public.skills where name = 'CSS' and category = 'Technical') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111509', 'SQL', 'Technical', 8, true where not exists (select 1 from public.skills where name = 'SQL' and category = 'Technical') on conflict do nothing;

insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111510', 'Project Management', 'Professional', 0, true where not exists (select 1 from public.skills where name = 'Project Management' and category = 'Professional') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111511', 'Documentation', 'Professional', 1, true where not exists (select 1 from public.skills where name = 'Documentation' and category = 'Professional') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111512', 'Analytical Thinking', 'Professional', 2, true where not exists (select 1 from public.skills where name = 'Analytical Thinking' and category = 'Professional') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111513', 'Problem Solving', 'Professional', 3, true where not exists (select 1 from public.skills where name = 'Problem Solving' and category = 'Professional') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111514', 'Team Coordination', 'Professional', 4, true where not exists (select 1 from public.skills where name = 'Team Coordination' and category = 'Professional') on conflict do nothing;

insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111515', 'Digital Marketing', 'Digital', 0, true where not exists (select 1 from public.skills where name = 'Digital Marketing' and category = 'Digital') on conflict do nothing;
insert into public.skills(id, name, category, display_order, is_published)
select '11111111-1111-4111-8111-111111111516', 'Search Engine Optimization (SEO)', 'Digital', 1, true where not exists (select 1 from public.skills where name = 'Search Engine Optimization (SEO)' and category = 'Digital') on conflict do nothing;

insert into public.site_settings(id, setting_key, setting_value)
select '11111111-1111-4111-8111-111111111601', 'career_interests', '["Technology", "Digital Solutions", "Data Management", "Professional Operations"]'::jsonb
where not exists (select 1 from public.site_settings where setting_key = 'career_interests')
on conflict do nothing;

-- No social links are seeded because no verified URLs were provided.
commit;
