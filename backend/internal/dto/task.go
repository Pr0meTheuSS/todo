package dto

import (
	"encoding/json"
	"fmt"
	"time"
)

type JSONTime time.Time

func (t *JSONTime) UnmarshalJSON(b []byte) error {
	var s string
	if err := json.Unmarshal(b, &s); err != nil {
		return err
	}

	if s == "" {
		*t = JSONTime(time.Time{})
		return nil
	}

	ts, err := time.Parse(time.RFC3339, s)
	if err != nil {
		ts, err2 := time.Parse("2006-01-02 15:04", s)
		if err2 != nil {
			return fmt.Errorf("invalid time format: %s", s)
		}
		*t = JSONTime(ts)
		return nil
	}

	*t = JSONTime(ts)
	return nil
}

func (t JSONTime) MarshalJSON() ([]byte, error) {
	layout := "2006-01-02 15:04"
	ts := time.Time(t).Format(layout)
	return []byte(`"` + ts + `"`), nil
}

type Task struct {
	ID          string   `json:"id"`
	Title       string   `json:"title"`
	Description string   `json:"description"`
	CreatedAt   JSONTime `json:"created_at"`
	DueAt       JSONTime `json:"due"`
	Status      string   `json:"status"`
}

type UpdateTaskRequest struct {
	ID          string   `json:"id"`
	Title       string   `json:"title"`
	Description string   `json:"description"`
	DueAt       JSONTime `json:"due"`
	Status      string   `json:"status"`
}
