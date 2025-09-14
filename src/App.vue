<script setup lang="ts"></script>

<template>
  <main class="main">
    <RouterView />
  </main>
</template>

<style scoped lang="scss">
.main {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100dvh;
  width: 100%;
  background-color: #e3edf9;
  overflow-y: auto;
}
</style>
