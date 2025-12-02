import { createRouter, createWebHistory } from "vue-router";
import Chatbot from "../pages/Chatbot.vue";
import ExerciseList from "../pages/ExerciseList.vue";
import Stretching from "../pages/Stretching.vue";
import Records from "../pages/Records.vue";
import Stats from "../pages/Stats.vue";
import Profile from "../pages/Profile.vue";

const routes = [
  { path: "/", name: "Chatbot", component: Chatbot },
  { path: "/exercise", name: "ExerciseList", component: ExerciseList },
  { path: "/stretch", name: "Stretching", component: Stretching },
  { path: "/records", name: "Records", component: Records },
  { path: "/stats", name: "Stats", component: Stats },
  { path: "/profile", name: "Profile", component: Profile }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
