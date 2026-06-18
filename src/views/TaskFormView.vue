<script setup>
import { ref, computed } from "vue";
import { useTaskStore } from "../stores/taskStore";
import { useRouter, useRoute } from "vue-router";

const store = useTaskStore();
const router = useRouter();
const route = useRoute();

const isEdit = computed(() => route.params.id);

const task = isEdit.value
  ? store.tasks.find((t) => t.id == route.params.id)
  : null;

const title = ref(task?.title || "");
const description = ref(task?.description || "");
const category = ref(task?.category || "Навчання");
const priority = ref(task?.priority || "Середній");
const deadline = ref(task?.deadline || "");
const completed = ref(task?.completed || false);

function saveTask() {
  if (!title.value.trim()) {
    alert("Введіть назву задачі");
    return;
  }

  if (!deadline.value) {
    alert("Вкажіть дедлайн");
    return;
  }

  const today = new Date().toISOString().split("T")[0];

  if (!isEdit.value && deadline.value < today) {
    alert("Дедлайн не може бути у минулому");
    return;
  }

  if (isEdit.value) {
    store.updateTask({
      id: task.id,
      title: title.value,
      description: description.value,
      category: category.value,
      priority: priority.value,
      deadline: deadline.value,
      completed: completed.value,
    });
  } else {
    store.addTask({
      id: Date.now(),
      title: title.value,
      description: description.value,
      category: category.value,
      priority: priority.value,
      deadline: deadline.value,
      completed: completed.value,
    });
  }

  router.push("/");
}
</script>

<template>
  <div class="container">
    <h1>
      {{ isEdit ? "Редагування задачі" : "Нова задача" }}
    </h1>

    <input v-model="title" placeholder="Назва задачі" class="input" />

    <textarea
      v-model="description"
      placeholder="Опис задачі"
      class="textarea"
    ></textarea>

    <select v-model="category" class="input">
      <option>Навчання</option>
      <option>Робота</option>
      <option>Особисте</option>
    </select>

    <select v-model="priority" class="input">
      <option>Низький</option>
      <option>Середній</option>
      <option>Високий</option>
    </select>

    <input v-model="deadline" type="date" class="input" />

    <select v-model="completed" class="input">
      <option :value="false">Не виконано</option>
      <option :value="true">Виконано</option>
    </select>

    <button @click="saveTask" class="button">
      {{ isEdit ? "Зберегти зміни" : "Додати задачу" }}
    </button>
  </div>
</template>

<style scoped>
.container {
  max-width: 700px;
  margin: 40px auto;
}

.input,
.textarea {
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  font-size: 16px;
}

.textarea {
  min-height: 120px;
}

.button {
  padding: 12px 24px;
  cursor: pointer;
}
</style>
