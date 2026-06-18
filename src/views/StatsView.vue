<script setup>
import { computed } from "vue";
import { useTaskStore } from "../stores/taskStore";

const taskStore = useTaskStore();

const progress = computed(() => {
  if (taskStore.totalTasks === 0) return 0;

  return Math.round(
    (taskStore.completedTasks.length / taskStore.totalTasks) * 100,
  );
});
</script>

<template>
  <div class="container">
    <h1>Статистика</h1>

    <p><strong>Всього задач:</strong> {{ taskStore.totalTasks }}</p>

    <p><strong>Виконано:</strong> {{ taskStore.completedTasks.length }}</p>

    <p><strong>Невиконано:</strong> {{ taskStore.pendingTasks.length }}</p>

    <p><strong>Прострочено:</strong> {{ taskStore.overdueTasks.length }}</p>

    <h2>Задачі по категоріях</h2>

    <p>Навчання: {{ taskStore.categoryStats.Навчання }}</p>

    <p>Робота: {{ taskStore.categoryStats.Робота }}</p>

    <p>Особисте: {{ taskStore.categoryStats.Особисте }}</p>

    <h2>Прогрес виконання</h2>

    <div class="progress-bar">
      <div class="progress-fill" :style="{ width: progress + '%' }"></div>
    </div>

    <p>{{ progress }}%</p>

    <h2>Найближчі дедлайни (3 дні)</h2>

    <div
      v-for="task in taskStore.upcomingTasks"
      :key="task.id"
      class="task-card"
    >
      <h3>{{ task.title }}</h3>

      <p>Дедлайн: {{ task.deadline }}</p>
    </div>

    <p v-if="taskStore.upcomingTasks.length === 0">
      Немає задач із найближчим дедлайном.
    </p>
  </div>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 40px auto;
}

.task-card {
  border: 1px solid #ccc;
  border-radius: 10px;
  padding: 15px;
  margin-top: 15px;
}

.progress-bar {
  width: 100%;
  height: 30px;
  background: #ddd;
  border-radius: 20px;
  overflow: hidden;
  margin: 15px 0;
}

.progress-fill {
  height: 100%;
  background: #4caf50;
  transition: 0.3s;
}
</style>
