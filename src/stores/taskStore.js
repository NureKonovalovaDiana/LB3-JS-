import { defineStore } from "pinia";

export const useTaskStore = defineStore("tasks", {
  state: () => ({
    tasks: JSON.parse(localStorage.getItem("tasks")) || [
      {
        id: 1,
        title: "Підготувати звіт",
        description: "Оформити лабораторну роботу",
        category: "Навчання",
        priority: "Високий",
        deadline: "2026-06-20",
        completed: false,
      },
      {
        id: 2,
        title: "Вивчити Vue Router",
        description: "Опрацювати маршрутизацію",
        category: "Навчання",
        priority: "Середній",
        deadline: "2026-06-25",
        completed: true,
      },
    ],
  }),

  getters: {
    totalTasks(state) {
      return state.tasks.length;
    },

    completedTasks(state) {
      return state.tasks.filter((task) => task.completed);
    },

    pendingTasks(state) {
      return state.tasks.filter((task) => !task.completed);
    },

    overdueTasks(state) {
      const today = new Date().toISOString().split("T")[0];

      return state.tasks.filter(
        (task) => !task.completed && task.deadline < today,
      );
    },

    upcomingTasks(state) {
      const today = new Date();

      const futureDate = new Date();
      futureDate.setDate(today.getDate() + 3);

      return state.tasks.filter((task) => {
        if (!task.deadline) return false;

        const deadline = new Date(task.deadline);

        return deadline >= today && deadline <= futureDate;
      });
    },

    categoryStats(state) {
      return {
        Навчання: state.tasks.filter((task) => task.category === "Навчання")
          .length,

        Робота: state.tasks.filter((task) => task.category === "Робота").length,

        Особисте: state.tasks.filter((task) => task.category === "Особисте")
          .length,
      };
    },
  },

  actions: {
    saveToLocalStorage() {
      localStorage.setItem("tasks", JSON.stringify(this.tasks));
    },

    addTask(task) {
      this.tasks.push(task);
      this.saveToLocalStorage();
    },

    updateTask(updatedTask) {
      const index = this.tasks.findIndex((task) => task.id === updatedTask.id);

      if (index !== -1) {
        this.tasks[index] = updatedTask;
        this.saveToLocalStorage();
      }
    },

    deleteTask(id) {
      this.tasks = this.tasks.filter((task) => task.id !== id);

      this.saveToLocalStorage();
    },

    toggleTask(id) {
      const task = this.tasks.find((task) => task.id === id);

      if (task) {
        task.completed = !task.completed;
        this.saveToLocalStorage();
      }
    },
  },
});
