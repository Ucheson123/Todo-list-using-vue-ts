<script setup lang="ts">
import { useRouter, RouterLink } from "vue-router";
import { useQuery } from "@tanstack/vue-query";

export interface UserProfile {
  name: string;
  email: string;
}

export interface ApiErrorResponse {
  message?: string;
  error?: string;
}

const fetchProfile = async (): Promise<UserProfile> => {
  const token = localStorage.getItem("token");
  
  const response = await fetch("https://api.oluwasetemi.dev/auth/me", {
    headers: { 
        "Authorization": `Bearer ${token}`, 
        "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as ApiErrorResponse; 
    throw new Error(errorData.message || errorData.error || `Failed to load profile (Status: ${response.status})`);
  }
  
  return response.json();
};

const router = useRouter();

const { data, isLoading, error } = useQuery<UserProfile, Error>({
  queryKey: ["profile"],
  queryFn: fetchProfile
});

const handleLogout = (): void => {
  localStorage.removeItem("token");
  router.push("/login");
};
</script>

<template>
  <main v-if="isLoading" class="app-container">
    <p>Loading profile...</p>
  </main>
  
  <main v-else-if="error" class="app-container">
    <div class="details-card">
      <p class="error-text">{{ error.message }} - Please log in again.</p>
      <div class="action-buttons">
        <button @click="handleLogout">Log Out</button>
      </div>
    </div>
  </main>

  <main v-else class="app-container">
    <nav aria-label="Breadcrumb">
      <RouterLink to="/">&larr; Back to Home</RouterLink>
    </nav>
    
    <div class="details-card">
      <h2>My Profile</h2>
      <p><strong>Name:</strong> {{ data?.name }}</p>
      <p><strong>Email:</strong> {{ data?.email }}</p>
      
      <div class="action-buttons">
          <button @click="handleLogout">Log Out</button>
      </div>
    </div>
  </main>
</template>