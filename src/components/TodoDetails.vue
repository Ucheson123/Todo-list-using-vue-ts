<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';
import { useQuery } from '@tanstack/vue-query';

export interface Todo {
  id: string | number;
  name: string;
  status: "TODO" | "DONE";
  description?: string;
  createdAt?: string;
}

const fetchTodo = async (id: string): Promise<Todo> => {
  const token = localStorage.getItem("token");
  const response = await fetch(`https://api.oluwasetemi.dev/tasks/${id}`, {
    headers: {
      "authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  });
  if (!response.ok) throw new Error("Could not find that task");
  return response.json();
};

const route = useRoute();
const router = useRouter();

const id = route.params.id as string;

const { data, isLoading, error, refetch } = useQuery<Todo, Error>({
  queryKey: ["task", id],
  queryFn: () => fetchTodo(id),
  enabled: !!id,
});

const isEditing = ref(false);
const editName = ref("");
const editStatus = ref<"TODO" | "DONE">("TODO");
const actionError = ref("");

const handleDelete = async () => {
  const confirmDelete = window.confirm("Are you sure you want to delete this task?");
  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`https://api.oluwasetemi.dev/tasks/${id}`, {
      method: "DELETE",
      headers: {
        "authorization": `Bearer ${token}`,
      }
    });
    
    if (!response.ok) throw new Error("Failed to delete task");
    
    router.push("/"); 
  } catch (err) {
    if (err instanceof Error) {
      actionError.value = err.message;
    } else {
      actionError.value = "An unknown error occurred";
    }
  }
};

const handleEditClick = () => {
  if (data.value) {
    editName.value = data.value.name;
    editStatus.value = data.value.status;
    isEditing.value = true; 
  }
};

const handleUpdate = async () => {
  actionError.value = "";

  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`https://api.oluwasetemi.dev/tasks/${id}`, {
      method: "PATCH", 
      headers: {
        "authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: editName.value, status: editStatus.value }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || errorData.error || "Failed to update task");
    }

    isEditing.value = false;
    refetch(); 
  } catch (err) {
    if (err instanceof Error) {
      actionError.value = err.message;
    }
  }
};
</script>

<template>
  <p v-if="isLoading">Loading details...</p>
  <p v-else-if="error" class="error-text">Error: {{ error.message }}</p>

  <main v-else class="app-container">
    <nav aria-label="Breadcrumb">
      <RouterLink to="/">&larr; Back to Task List</RouterLink>
    </nav>

    <div class="details-card">
      <p v-if="actionError" class="error-text">{{ actionError }}</p>

      <form v-if="isEditing" @submit.prevent="handleUpdate">
        <div class="form-group">
          <label for="edit-name">Task Name</label>
          <input 
            id="edit-name"
            type="text" 
            v-model="editName" 
            required 
          />
        </div>
        
        <div class="form-group">
          <label for="edit-status">Status</label>
          <select 
            id="edit-status"
            v-model="editStatus"
          >
            <option value="TODO">Pending</option>
            <option value="DONE">Completed</option>
          </select>
        </div>

        <div class="action-buttons">
          <button type="submit">Save Changes</button>
          <button type="button" @click="isEditing = false">Cancel</button>
        </div>
      </form>

      <template v-else>
        <h1 :class="data?.status === 'DONE' ? 'task-done-text' : 'task-pending-text'">
          {{ data?.name }}
        </h1>

        <div class="task-meta">
          <p>
            <strong>Status:</strong> 
            <span :class="['task-status-badge', data?.status === 'DONE' ? 'done' : '']">
                {{ data?.status === "DONE" ? "Completed" : "Pending" }}
            </span>
          </p>
          <p><strong>Task ID:</strong> <code>{{ data?.id }}</code></p>
          
          <p><strong>Description:</strong></p>
          <p class="description-text">
            {{ data?.description ? data.description : "No description provided." }}
          </p>

          <p v-if="data?.createdAt">
            <small>Created: {{ new Date(data.createdAt).toLocaleDateString() }}</small>
          </p>
        </div>

        <div class="action-buttons">
          <button @click="handleEditClick" aria-label="Edit Task">Edit Task</button>
          <button @click="handleDelete" aria-label="Delete Task">Delete Task</button>
        </div>
      </template>
    </div>
  </main>
</template>