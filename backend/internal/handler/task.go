package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"time"
	"todo-app/internal/dto"

	"github.com/google/uuid"
	"go.uber.org/zap"

	"todo-app/internal/repository"
)

type TaskHandler struct {
	TaskRepo *repository.TaskRepository
	Logger   *zap.Logger
}

func NewTaskHandler(taskRepo *repository.TaskRepository, logger *zap.Logger) *TaskHandler {
	return &TaskHandler{TaskRepo: taskRepo, Logger: logger}
}

func (h *TaskHandler) GetTasks(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	tasks, err := h.TaskRepo.FetchAll(ctx)
	if err != nil {
		h.Logger.Error("failed to fetch tasks", zap.Error(err))
		http.Error(w, http.StatusText(500), 500)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(tasks)
}

func (h *TaskHandler) CreateTask(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	var input struct {
		Title       string       `json:"title"`
		Description string       `json:"description"`
		DueAt       dto.JSONTime `json:"due"`
		Status      string       `json:"status"`
	}

	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		h.Logger.Warn("invalid JSON", zap.Error(err))
		http.Error(w, "invalid JSON", http.StatusBadRequest)
		return
	}

	if input.Title == "" {
		http.Error(w, "title is required", http.StatusBadRequest)
		return
	}

	id := uuid.NewString()
	task := &dto.Task{
		ID:          id,
		Title:       input.Title,
		Description: input.Description,
		CreatedAt:   dto.JSONTime(time.Now().UTC()),
		DueAt:       dto.JSONTime(input.DueAt),
		Status:      input.Status,
	}

	if task.Status == "" {
		task.Status = "Todo"
	}
	fmt.Println(task)
	if err := h.TaskRepo.Create(ctx, task); err != nil {
		h.Logger.Error("failed to create task", zap.Error(err))
		http.Error(w, "failed to create task", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(task)
}

func (h *TaskHandler) UpdateTask(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	var input dto.UpdateTaskRequest
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		h.Logger.Warn("invalid JSON", zap.Error(err))
		http.Error(w, "invalid JSON", http.StatusBadRequest)
		return
	}

	if input.Title == "" {
		http.Error(w, "title is required", http.StatusBadRequest)
		return
	}

	updatingTask := dto.Task{
		ID:          input.ID,
		Title:       input.Title,
		Description: input.Description,
		DueAt:       input.DueAt,
		Status:      input.Status,
	}
	err := h.TaskRepo.Update(ctx, &updatingTask)
	if err != nil {
		http.Error(w, "error while updating task", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(updatingTask)
}

func (h *TaskHandler) DeleteTask(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	var input struct {
		ID string `json:"task_id"`
	}

	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		h.Logger.Warn("invalid JSON", zap.Error(err))
		http.Error(w, "invalid JSON", http.StatusBadRequest)
		return
	}

	err := h.TaskRepo.Delete(ctx, input.ID)
	if err != nil {
		http.Error(w, "error while deleting task", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusNoContent)
}
