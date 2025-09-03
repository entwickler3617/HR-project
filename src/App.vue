<template>
  <div id="app">
    <header>
      <h1>{{ appName }}</h1>
      <button @click="resetApp">Reset</button>
    </header>
    <main>
      <slot />
    </main>
    <footer>
      <p>© {{ currentYear }} {{ appName }}</p>
    </footer>
  </div>
</template>

<script>
import { ref, computed, provide, onMounted } from 'vue';

// Example composable for utilities
function useCommonUtils() {
  const appName = ref('Vue Best Practice App');
  const currentYear = computed(() => new Date().getFullYear());
  const resetApp = () => window.location.reload();
  const logEvent = (msg) => console.log('App Event:', msg);

  return {
    appName,
    currentYear,
    resetApp,
    logEvent
  };
}

export default {
  name: 'App',
  setup() {
    // Utilities and state
    const { appName, currentYear, resetApp, logEvent } = useCommonUtils();

    // Provide utility access for children (global context)
    provide('logEvent', logEvent);

    // Lifecycle demo: run something when app mounts
    onMounted(() => {
      logEvent('App mounted');
    });

    // Event bus pattern (basic)
    const eventBus = {
      events: {},
      emit(event, data) {
        (this.events[event] ||= []).forEach(cb => cb(data));
      },
      on(event, cb) {
        (this.events[event] ||= []).push(cb);
      },
      off(event, cb) {
        this.events[event] = (this.events[event] || []).filter(x => x !== cb);
      }
    };
    provide('eventBus', eventBus);

    return {
      appName,
      currentYear,
      resetApp
    };
  }
};
</script>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
header, footer {
  background: #42b983;
  color: #fff;
  padding: 1rem;
}
main {
  flex: 1;
  padding: 2rem;
}
</style>
