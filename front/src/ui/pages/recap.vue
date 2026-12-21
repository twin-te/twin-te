<template>
  <div class="recap">
    <header class="recap__header">
      <IconButton
        size="large"
        color="normal"
        icon-name="close"
        @click="close"
      ></IconButton>
    </header>
    <main class="recap__main">
      <h1 class="recap__title">Recap</h1>
      <!-- Recap の内容はここに置く -->
    </main>
  </div>
</template>

<script setup lang="ts">
import { useHead } from "@vueuse/head";
import { useRouter } from "vue-router";
import IconButton from "~/ui/components/IconButton.vue";

// データ取得をトップレベルで await しないこと。
// await すると取得が終わるまで画面に何も出ず、スライドインもその後になる。
// ローディング表示を出しつつ、取得はこのコンポーネントの中で行う。

useHead({
  title: "Twin:te | Recap",
});

const router = useRouter();

const close = () => {
  // URL を直接開いた場合など、戻る先の履歴がないときはホームへ
  if (window.history.state?.back) router.back();
  else router.replace("/");
};
</script>

<style lang="scss" scoped>
@import "~/ui/styles";

.recap {
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  // サイドバー（13）より上、Modal（99, 100）とトースト（1000）より下
  z-index: 20;
  padding: $safe-area-top $spacing-4 $safe-area-bottom;
  background: var(--base-liner);
  overflow-y: auto;

  &__header {
    display: flex;
    justify-content: flex-end;
    padding-top: $spacing-4;
  }

  &__main {
    flex: 1;
    @include max-width;
  }

  &__title {
    font-size: $font-large;
    font-weight: 500;
  }
}
</style>
