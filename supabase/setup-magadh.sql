-- Adds Magadh Hospital to the clinic database. Run ONCE in Supabase → SQL Editor.
--
-- Before this:
--   • New Supabase project only: run migrations/20261217000000_multitenant_core.sql first.
--     (Skip that when the project already serves another clinic: the tables exist.)
--   • Authentication → Users → "Add user": the hospital admin's email + password.
--   • Put that email in the line marked  <<< EMAIL.

begin;

select create_tenant('magadh', 'Magadh Hospital', 'MH', 'hospital',
  'admin@example.com');  -- <<< EMAIL

update tenants set
  name_hi  = 'मगध हॉस्पिटल',
  tagline  = 'Laser & Laparoscopic Surgery · Jehanabad, Bihar',
  address  = 'A Salam Plaza, 2nd Floor, in front of Sadar Hospital, PG Road, Jehanabad, Bihar',
  phones   = array['9835800083', '9934226283', '9955550537'],
  whatsapp = '919835800083',
  email    = 'rajeevrkr1991@gmail.com',
  website  = 'https://magadhhospital.vercel.app'
where slug = 'magadh';

insert into doctors (tenant_id, name, degree, qualifications, department, sort_order)
select t.id, d.name, d.degree, d.qualifications, d.department, d.sort_order
  from tenants t
 cross join (values
   ('Dr. Rajeev Kumar Ranjan', 'M.B.B.S., M.S.', array['F.M.A.S. (AIIMS Patna)', 'F.I.S.C.P.'], 'Laser Surgery', 0),
   ('Dr. Vandana Kumari', 'M.B.B.S.', array['PMCH, Dhanbad'], 'Gynaecology', 1)
 ) as d(name, degree, qualifications, department, sort_order)
 where t.slug = 'magadh';

commit;

select t.name, t.code_prefix, count(d.id) as doctors
  from tenants t left join doctors d on d.tenant_id = t.id
 where t.slug = 'magadh' group by t.id;
