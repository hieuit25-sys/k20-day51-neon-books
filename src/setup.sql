drop table if exists books;

create table books (
    id serial primary key,
    title varchar(255) not null,
    author varchar(255) not null,
    pages integer not null check (pages > 0),
    created_at timestamp default current_timestamp
);

insert into books (title, author, pages)
values ('Tuổi trẻ đáng giá bao nhiêu ?', 'Rosie Nguyễn', 300),
       ('Đắc nhân tâm', 'Nguyễn Ngọc Thạch', 110),
       ('Learning SQL', 'Alan Beaulieu', 380);