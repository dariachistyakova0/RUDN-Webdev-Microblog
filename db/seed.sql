INSERT INTO users (email, display_name) VALUES
    ('anna@example.com', 'Анна'),
    ('boris@example.com', 'Борис'),
    ('vera@example.com', 'Вера');

INSERT INTO posts (title, body, author_id) VALUES
    ('Первый пост', 'Привет, микроблог!', 1),
    ('Express и TypeScript', 'Как подружить Express с TypeScript', 1),
    ('Про PostgreSQL', 'Полезные советы по работе с pg', 2),
    ('Слои в приложении', 'Зачем нужны репозитории и сервисы', 3),
    ('Валидация', 'Ручная валидация входных данных', 2);

INSERT INTO comments (post_id, body, author_id) VALUES
    (1, 'Отличный пост!', 2),
    (1, 'Согласна!', 3),
    (2, 'Полезно, спасибо!', 2),
    (3, 'А что насчёт ORM?', 1),
    (4, 'Спасибо за объяснение!', 1);