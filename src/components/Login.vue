<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';

export interface LoginResponse {
  accessToken: string;
}

const email = ref<string>("");
const password = ref<string>("");
const error = ref<string>("");

const router = useRouter();

const handleLogin = async () => {
  error.value = "";

  try {
    const response = await fetch("https://api.oluwasetemi.dev/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.value, password: password.value }),
    });

    if (!response.ok) {
      throw new Error("Invalid email or password");
    }

    const data = (await response.json()) as LoginResponse;
    console.log("SERVER LOGIN DATA:", data);  
    
    localStorage.setItem("token", data.accessToken); 
    router.push("/"); 
    
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message;
    } else {
      error.value = "An unknown error occurred during login.";
    }
  }
};
</script>

<template>
  <main class="auth-container">
    <header>
      <h2>Login to your Account</h2>
    </header>
    
    <p v-if="error" class="error-text" role="alert">{{ error }}</p>
    
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label for="login-email">Email</label>
        <input 
          id="login-email"
          type="email" 
          required 
          v-model="email" 
        />
      </div>
      <div class="form-group">
        <label for="login-password">Password</label>
        <input 
          id="login-password"
          type="password" 
          required 
          v-model="password" 
        />
      </div>
      <button type="submit">Login</button>
    </form>
    
    <div class="form-group">
      <p>Don't have an account? <RouterLink to="/signup">Sign Up</RouterLink></p>
    </div>
  </main>
</template>