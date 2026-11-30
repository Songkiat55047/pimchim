-- Sample assignment rows for testing class scoping + points.
-- Run this AFTER the schema change is applied to the database
-- (npx prisma db push --schema backend/prisma/schema.prisma), since the
-- "class" and "points" columns don't exist yet otherwise.

INSERT INTO "Assignment" (id, title, description, "dueDate", class, points, "createdBy")
VALUES
  ('assign_seed_001', 'แบบฝึกหัดบทที่ 1', 'ทำแบบฝึกหัดหน้า 10-15', NOW() + INTERVAL '7 days', 'ม.5/1', 20, 'อาจารย์สมศรี ใจดี'),
  ('assign_seed_002', 'รายงานกลุ่ม', 'ส่งเป็นไฟล์ PDF', NOW() + INTERVAL '14 days', 'ม.5/2', 50, 'อาจารย์สมศรี ใจดี'),
  ('assign_seed_003', 'แบบทดสอบท้ายเทอม', NULL, NOW() + INTERVAL '30 days', NULL, 100, 'อาจารย์สมศรี ใจดี'),
  ('assign_seed_004', 'งานที่เลยกำหนดส่งแล้ว', 'ตัวอย่างงานเลยกำหนด', NOW() - INTERVAL '2 days', 'ม.5/1', 10, 'อาจารย์สมศรี ใจดี')
ON CONFLICT (id) DO NOTHING;
