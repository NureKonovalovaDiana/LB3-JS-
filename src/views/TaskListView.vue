<script setup>
import { ref, computed } from "vue";
import { useTaskStore } from "../stores/taskStore";
import { RouterLink } from "vue-router";

const taskStore = useTaskStore();

const search = ref("");
const categoryFilter = ref("");
const priorityFilter = ref("");
const sortBy = ref("");

function isOverdue(task) {
  if (task.completed || !task.deadline) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return new Date(task.deadline) < today;
}

const filteredTasks = computed(() => {
  let tasks = [...taskStore.tasks];

  tasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.value.toLowerCase());

    const matchesCategory =
      !categoryFilter.value || task.category === categoryFilter.value;

    const matchesPriority =
      !priorityFilter.value || task.priority === priorityFilter.value;

    return matchesSearch && matchesCategory && matchesPriority;
  });

  if (sortBy.value === "deadline") {
    tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  }

  if (sortBy.value === "priority") {
    const priorityOrder = {
      Високий: 1,
      Середній: 2,
      Низький: 3,
    };

    tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  }

  return tasks;
});
</script>

<template>
  <div>
    <h1>Список задач</h1>

    <RouterLink to="/tasks/new">
      <button class="add-btn">Нова задача</button>
    </RouterLink>

    <div class="filters">
      <input v-model="search" placeholder="Пошук задачі" class="filter-input" />

      <select v-model="categoryFilter" class="filter-input">
        <option value="">Усі категорії</option>
        <option>Навчання</option>
        <option>Робота</option>
        <option>Особисте</option>
      </select>

      <select v-model="priorityFilter" class="filter-input">
        <option value="">Усі пріоритети</option>
        <option>Низький</option>
        <option>Середній</option>
        <option>Високий</option>
      </select>

      <select v-model="sortBy" class="filter-input">
        <option value="">Без сортування</option>
        <option value="deadline">За дедлайном</option>
        <option value="priority">За пріоритетом</option>
      </select>
    </div>

    <div
      v-for="task in filteredTasks"
      :key="task.id"
      class="task-card"
      :class="{ overdue: isOverdue(task) }"
    >
      <RouterLink :to="`/tasks/${task.id}`">
        <h3>{{ task.title }}</h3>
      </RouterLink>

      <p>{{ task.description }}</p>

      <p><strong>Категорія:</strong> {{ task.category }}</p>

      <p><strong>Пріоритет:</strong> {{ task.priority }}</p>

      <p><strong>Дедлайн:</strong> {{ task.deadline }}</p>

      <p v-if="isOverdue(task)" class="overdue-text">⚠ Прострочено</p>

      <p>
        Статус:
        <strong>
          {{ task.completed ? "Виконано" : "Не виконано" }}
        </strong>
      </p>

      <button @click="taskStore.toggleTask(task.id)" class="task-btn">
        Змінити статус
      </button>
    </div>
  </div>
</template>

<style scoped>
.add-btn {
  margin-bottom: 20px;
  padding: 10px 20px;
  cursor: pointer;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.filter-input {
  padding: 10px;
}

.task-card {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 10px;
}

.task-btn {
  margin-top: 10px;
  padding: 8px 16px;
  cursor: pointer;
}

.overdue {
  border: 2px solid red;
  background-color: #ffe5e5;
}

.overdue-text {
  color: red;
  font-weight: bold;
}
</style>
