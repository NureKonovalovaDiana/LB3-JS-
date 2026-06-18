<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTaskStore } from "../stores/taskStore";
const route = useRoute();
const router = useRouter();
const store = useTaskStore();

const task = computed(() => store.tasks.find((t) => t.id == route.params.id));

function deleteTask() {
  store.deleteTask(Number(route.params.id));
  router.push("/");
}
</script>

<template>
  <div v-if="task">
    <h1>Деталі задачі</h1>

    <h2>{{ task.title }}</h2>

    <p>{{ task.description }}</p>

    <p>
      <strong>Категорія:</strong>
      {{ task.category }}
    </p>

    <p>
      <strong>Пріоритет:</strong>
      {{ task.priority }}
    </p>

    <p>
      <strong>Дедлайн:</strong>
      {{ task.deadline }}
    </p>

    <p>
      <strong>Статус:</strong>
      {{ task.completed ? "Виконано" : "Не виконано" }}
    </p>

    <router-link :to="`/tasks/${task.id}/edit`">
      <button>Редагувати</button>
    </router-link>

    <button @click="deleteTask" style="margin-left: 10px">Видалити</button>

    <br /><br />

    <router-link to="/">
      <button>Назад до списку</button>
    </router-link>
  </div>

  <div v-else>
    <h2>Задачу не знайдено</h2>

    <router-link to="/">
      <button>Назад</button>
    </router-link>
  </div>
</template>
