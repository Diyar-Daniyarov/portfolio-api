INSERT INTO profiles (name, email, professional_title, bio)
VALUES
    ('Mira Sokol', 'mira@example.com', 'Backend Developer', 'Builds APIs for small teams.'),
    ('Arman Reed', 'arman@example.com', 'Frontend Developer', 'Builds accessible web interfaces.'),
    ('Lena Park', 'lena@example.com', 'Data Analyst', 'Creates reports from data.')
ON CONFLICT (email) DO NOTHING;
