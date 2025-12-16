package repository

import (
	"context"
	"fmt"
	"time"
	"todo-app/internal/dto"

	"github.com/jackc/pgx/v5/pgxpool"
)

type TaskRepository struct {
	db *pgxpool.Pool
}

func NewTaskRepository(db *pgxpool.Pool) *TaskRepository {
	return &TaskRepository{db: db}
}

func (tr *TaskRepository) FetchAll(ctx context.Context) ([]*dto.Task, error) {
	rows, err := tr.db.Query(ctx, `
        SELECT id, title, description, created_at, due_to, status
        FROM tasks
        ORDER BY created_at DESC
    `)
	if err != nil {
		fmt.Println(fmt.Errorf("error: %w", err))
		return nil, err
	}
	defer rows.Close()

	var tasks []*dto.Task

	for rows.Next() {
		var t dto.Task
		var createdAt, dueAt time.Time

		err := rows.Scan(
			&t.ID,
			&t.Title,
			&t.Description,
			&createdAt,
			&dueAt,
			&t.Status,
		)
		if err != nil {
			fmt.Println(fmt.Errorf("error: %w", err))
			return nil, err
		}

		t.CreatedAt = dto.JSONTime(createdAt)
		t.DueAt = dto.JSONTime(dueAt)

		tasks = append(tasks, &t)
	}

	return tasks, nil
}

func (tr *TaskRepository) Create(ctx context.Context, t *dto.Task) error {
	_, err := tr.db.Exec(ctx, `
        INSERT INTO tasks (id, title, description, created_at, due_to, status)
        VALUES ($1, $2, $3, $4, $5, $6)
    `,
		t.ID,
		t.Title,
		t.Description,
		time.Time(t.CreatedAt),
		time.Time(t.DueAt),
		t.Status,
	)

	return err
}

func (tr *TaskRepository) Update(ctx context.Context, t *dto.Task) error {
	_, err := tr.db.Exec(ctx, `
        UPDATE tasks
        SET title = $1,
            description = $2,
            created_at = $3,
            due_to = $4,
            status = $5
        WHERE id = $6
    `,
		t.Title,
		t.Description,
		time.Time(t.CreatedAt),
		time.Time(t.DueAt),
		t.Status,
		t.ID,
	)

	return err
}

func (tr *TaskRepository) Delete(ctx context.Context, id string) error {
	_, err := tr.db.Exec(ctx, `
        DELETE FROM tasks WHERE id = $1
    `, id)

	return err
}
