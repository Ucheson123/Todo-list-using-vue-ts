<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';

export interface ApiErrorResponse {
  message?: string;
  error?: string;
}

const name = ref<string>("");
const email = ref<string>("");
const password = ref<string>("");
const error = ref<string>("");

const router = useRouter();

const handleSignup = async () => {
  error.value = "";

  try {
    const response = await fetch("https://api.oluwasetemi.dev/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        name: name.value, 
        email: email.value, 
        password: password.value 
      }),
    });
    
    if (!response.ok) {
      const errorData = (await response.json()) as ApiErrorResponse;
      throw new Error(errorData.message || errorData.error || "Attempt to create an account failed.");
    }
    
    router.push("/login");
    
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message;
    } else {
      error.value = "An unknown error occurred during registration.";
    }
  }
}
</script>

<template>
  <main class="auth-container">
    <header>
      <h2>Create an Account</h2>
    </header>

    <p v-if="error" class="error-text" role="alert">{{ error }}</p>
    
    <form @submit.prevent="handleSignup">
      <div class="form-group">
        <label for="signup-name">Name</label>
        <input
          id="signup-name"
          type="text"
          required
          v-model="name"
        />
      </div>
      <div class="form-group">
        <label for="signup-email">Email</label>
        <input
          id="signup-email"
          type="email"
          required
          v-model="email"
        />
      </div>
      <div class="form-group">
        <label for="signup-password">Password</label>
        <input
          id="signup-password"
          type="password"
          required
          v-model="password"
        />
      </div>
      <button type="submit">Sign Up</button>
    </form>
    
    <div class="form-group">
      <p>Already have an account? <RouterLink to="/login">Login</RouterLink></p>
    </div>
  </main>
</template>