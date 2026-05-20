<script setup lang="ts">
import { ref } from 'vue';

// We just track the input value and the loading state directly
const name = ref<string>("");
const isSubmitting = ref<boolean>(false);
const errorMessage = ref<string>("");

const handleSubmit = async () => {
  // Manual validation fallback (though the HTML 'required' attribute handles most of this)
  if (!name.value) {
    errorMessage.value = "A task name is required";
    return;
  }

  isSubmitting.value = true;
  errorMessage.value = "";

  try {
    const token = localStorage.getItem("token");
    const response = await fetch("https://api.oluwasetemi.dev/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "authorization": `Bearer ${token}`,
      },
      // We hardcode the status to "TODO" just like the React defaultValues
      body: JSON.stringify({ name: name.value, status: "TODO" }),
    });
    
    if (response.ok) {
      name.value = ""; // This instantly clears the input field in the UI
    } else {
      console.error("Server responded with an error status:", response.status);
      errorMessage.value = "Failed to add task.";
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error("Failed to submit:", error.message);
      errorMessage.value = error.message;
    } else {
      console.error("An unknown error occurred during submission.");
      errorMessage.value = "An unknown error occurred.";
    }
  } finally {
    // This block always runs at the end, whether the request succeeded or failed
    isSubmitting.value = false; 
  }
};
</script>

<template>
  <section class="upload-section">
    <header>
      <h2>Add a new task</h2>
    </header>
    
    <form class="inline-form" @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="task-name">Task Description</label>
        
        <input
          id="task-name"
          type="text"
          v-model="name"
          placeholder="E.g., Finish React Exam"
          required 
        />
        
        <em v-if="errorMessage" class="error-text" role="alert">
          {{ errorMessage }}
        </em>
      </div>
      
      <button type="submit" :disabled="isSubmitting || !name">
        {{ isSubmitting ? "Adding..." : "Add Task" }}
      </button>
    </form>
  </section>
</template>