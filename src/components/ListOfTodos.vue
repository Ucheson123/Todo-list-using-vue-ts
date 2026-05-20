<script setup lang="ts">
import { ref, computed } from "vue";
import { RouterLink } from "vue-router";
import { useQuery } from "@tanstack/vue-query";

export interface Todo {
  id: string | number;
  name: string;
  status: "TODO" | "DONE";
  description?: string;
  createdAt?: string;
}

export interface PaginationMeta {
  totalPages: number;
  hasNextPage: boolean;
}

export interface PaginatedTodoResponse {
  data: Todo[];
  meta: PaginationMeta;
}

const fetchData = async (page: number): Promise<PaginatedTodoResponse> => {
  const token = localStorage.getItem("token");
  const response = await fetch(`https://api.oluwasetemi.dev/tasks?page=${page}&limit=10`, {
    headers: {
      "authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  });
  
  if (!response.ok) {
    throw new Error("Failed to fetch data");    
  }
  
  return response.json();
}

const currentPage = ref<number>(1);
const searchTerm = ref<string>('');

const { data, isLoading, error } = useQuery<PaginatedTodoResponse, Error>({
  // Wrapping queryKey in computed ensures it refetches when currentPage changes
  queryKey: computed(() => ["tasks", currentPage.value]),
  queryFn: () => fetchData(currentPage.value),
});

// Computed properties replace inline React variables so they update reactively
const tasksList = computed(() => data.value?.data || []);
const metaInfo = computed(() => data.value?.meta);

const filteredTasks = computed(() => {
  return tasksList.value.filter((task) => 
    task.name.toLowerCase().includes(searchTerm.value.toLowerCase())
  );
});

const prevPage = () => {
  currentPage.value = Math.max(currentPage.value - 1, 1);
};

const nextPage = () => {
  currentPage.value++;
};
</script>

<template>
  <p v-if="isLoading">Loading tasks...</p>
  <p v-else-if="error" class="error-text">Error: {{ error.message }}</p>

  <section v-else class="list-section">
    <header>
      <h2>My Tasks</h2>
    </header>
    
    <div class="form-group">
      <input 
        type="text"
        placeholder="Search for a task..."
        v-model="searchTerm"
        @input="currentPage = 1"
        aria-label="Search tasks"
      />
    </div>

    <div class="task-list">
      <article 
        v-for="task in filteredTasks" 
        :key="task.id" 
        :class="['task-item', task.status === 'DONE' ? 'completed' : '']"
      >
        <RouterLink :to="`/tasks/${task.id}`">
          <span :class="task.status === 'DONE' ? 'task-done-text' : 'task-pending-text'">
            {{ task.name }}
          </span>
        </RouterLink>
        <span :class="['task-status-badge', task.status === 'DONE' ? 'done' : '']">
          {{ task.status === 'DONE' ? 'Completed' : 'Pending' }}
        </span>
      </article>
      
      <p v-if="filteredTasks.length === 0">No tasks found.</p>
    </div>

    <nav class="pagination-controls" aria-label="Pagination Navigation">
      <button @click="prevPage" :disabled="currentPage === 1">
        Previous
      </button>
      <span> Page {{ currentPage }} of {{ metaInfo?.totalPages || 1 }} </span>
      <button @click="nextPage" :disabled="!metaInfo?.hasNextPage">
        Next
      </button>
    </nav>
  </section>
</template>