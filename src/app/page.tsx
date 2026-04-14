"use client";

import { Button, Checkbox, Input, message, Spin, Empty } from "antd";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  getTodos,
  deleteTodo,
  changeStatus,
  createTodo,
  updateTodo,
  type Todo,
} from "@/api/todo";
import "./styles.css";

const urlImage = "http://157.180.29.248:8009/images";

export default function Page() {
  const queryClient = useQueryClient();
  const [newTodoName, setNewTodoName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [messageApi, contextHolder] = message.useMessage();

  // GET ALL TODOS
  const { data, isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
    staleTime: 30000,
  });

  // CREATE MUTATION
  const createMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setNewTodoName("");
      messageApi.success("Todo created successfully!");
    },
    onError: () => {
      messageApi.error("Failed to create todo");
    },
  });

  // UPDATE MUTATION
  const updateMutation = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) =>
      updateTodo(id, { name }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setEditingId(null);
      setEditingName("");
      messageApi.success("Todo updated successfully!");
    },
    onError: () => {
      messageApi.error("Failed to update todo");
    },
  });

  // DELETE MUTATION
  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      messageApi.success("Todo deleted successfully!");
    },
    onError: () => {
      messageApi.error("Failed to delete todo");
    },
  });

  // CHANGE STATUS MUTATION
  const statusMutation = useMutation({
    mutationFn: (id: number) =>
      updateTodo(id, { isCompleted: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      messageApi.success("Status updated!");
    },
    onError: () => {
      messageApi.error("Failed to update status");
    },
  });

  const handleCreateTodo = () => {
    if (!newTodoName.trim()) {
      messageApi.warning("Please enter a todo name");
      return;
    }
    createMutation.mutate({ name: newTodoName });
  };

  const handleUpdateTodo = (id: number) => {
    if (!editingName.trim()) {
      messageApi.warning("Please enter a todo name");
      return;
    }
    updateMutation.mutate({ id, name: editingName });
  };

  const handleStartEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingName(todo.name);
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <Spin size="large" tip="Loading todos..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <Empty description="Failed to load todos" />
      </div>
    );
  }

  return (
    <>
      {contextHolder}
      <div className="container">
        <h1 className="title">📝 Todo Management</h1>

        {/* CREATE FORM */}
        <div className="form-section">
          <h2>Add New Todo</h2>
          <div className="form-group">
            <Input
              placeholder="Enter new todo..."
              value={newTodoName}
              onChange={(e) => setNewTodoName(e.target.value)}
              onPressEnter={handleCreateTodo}
              size="large"
              disabled={createMutation.isPending}
            />
            <Button
              type="primary"
              size="large"
              onClick={handleCreateTodo}
              loading={createMutation.isPending}
            >
              Add Todo
            </Button>
          </div>
        </div>

        {/* TODOS LIST */}
        <div className="todos-section">
          <h2>Your Todos ({data?.length || 0})</h2>
          {!data || data.length === 0 ? (
            <Empty description="No todos yet. Create one!" />
          ) : (
            <div className="mainBox">
              {data.map((todo: Todo) => (
                <div key={todo.id} className="box">
                  {/* IMAGE */}
                  {todo.images && todo.images.length > 0 && (
                    <div className="images-container">
                      {todo.images.map((img) => (
                        <img
                          key={img.id}
                          src={`${urlImage}/${img.imageName}`}
                          alt={todo.name}
                          className="todo-image"
                        />
                      ))}
                    </div>
                  )}

                  {/* CONTENT */}
                  <div className="todo-content">
                    {/* EDIT MODE */}
                    {editingId === todo.id ? (
                      <div className="edit-form">
                        <Input
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          placeholder="Edit todo name..."
                          size="large"
                        />
                        <div className="edit-buttons">
                          <Button
                            type="primary"
                            onClick={() => handleUpdateTodo(todo.id)}
                            loading={updateMutation.isPending}
                          >
                            Save
                          </Button>
                          <Button onClick={() => setEditingId(null)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="todo-name">{todo.name}</h3>
                        <p
                          className={`status ${
                            todo.isCompleted ? "completed" : "pending"
                          }`}
                        >
                          {todo.isCompleted ? "✓ Completed" : "⏳ Pending"}
                        </p>
                      </>
                    )}
                  </div>

                  {/* ACTIONS */}
                  {editingId !== todo.id && (
                    <div className="actions">
                      <Button onClick={() => handleStartEdit(todo)}>
                        Edit
                      </Button>
                      <Button
                        danger
                        onClick={() => deleteMutation.mutate(todo.id)}
                        loading={deleteMutation.isPending}
                      >
                        Delete
                      </Button>
                      {!todo.isCompleted && (
                        <Button
                          type="dashed"
                          onClick={() => statusMutation.mutate(todo.id)}
                          loading={statusMutation.isPending}
                        >
                          Mark Done
                        </Button>
                      )}
                      <Checkbox
                        checked={todo.isCompleted}
                        disabled
                        style={{ marginLeft: "20px" }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
