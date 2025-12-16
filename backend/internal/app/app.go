package app

import (
	"net/http"
	"todo-app/internal/db"
	handlers "todo-app/internal/handler"
	"todo-app/internal/middleware"
	"todo-app/internal/repository"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/cors"
	"go.uber.org/zap"
)

type App struct {
	router         chi.Router
	taskRepository *repository.TaskRepository
}

func NewApp() *App {
	r := chi.NewRouter()

	db, err := db.ConnectDB("postgres://postgres_user:postgres_password@localhost:5430/todo?sslmode=disable")
	if err != nil {
		return nil
	}
	taskRepo := repository.NewTaskRepository(db)

	logger, _ := zap.NewProduction()
	defer logger.Sync()

	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"*"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type"},
		ExposedHeaders:   []string{"Link"},
		AllowCredentials: false,
		MaxAge:           300,
	}))
	r.Use(middleware.ZapLogger(logger))

	// handlers
	taskHandler := handlers.NewTaskHandler(taskRepo, logger)

	r.Get("/api/v1/tasks", taskHandler.GetTasks)
	r.Post("/api/v1/tasks", taskHandler.CreateTask)
	r.Put("/api/v1/tasks", taskHandler.UpdateTask)
	r.Delete("/api/v1/tasks", taskHandler.DeleteTask)

	return &App{
		router:         r,
		taskRepository: taskRepo,
	}
}

func (a *App) Run() error {
	return http.ListenAndServe("localhost:9090", a.router)
}
