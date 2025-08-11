<template>
  <div class="autocomplete">
    <input
      type="text"
      v-model="query"
      :placeholder="placeholder"
      @input="onInput"
      @focus="onFocus"
      @blur="onBlur"
    />
    <ul v-if="showDropdown && filteredResults.length" class="autocomplete-list">
      <li
        v-for="item in filteredResults"
        :key="itemKey(item)"
        @mousedown.prevent="selectItem(item)"
      >
        {{ displayLabel(item) }}
      </li>
    </ul>
    <div v-if="showDropdown && !filteredResults.length && query.length >= minLength" class="no-result">
      Không tìm thấy kết quả nào
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

interface Props<T> {
  items: T[];
  placeholder?: string;
  labelKey?: keyof T;
  idKey?: keyof T;
  minLength?: number;
  debounceMs?: number;
}

const props = defineProps<Props<any>>();
const emit = defineEmits<{
  (e: "select", item: any): void;
}>();

const query = ref("");
const showDropdown = ref(false);
let debounceTimeout: ReturnType<typeof setTimeout> | null = null;

const placeholder = props.placeholder || "Nhập để tìm kiếm";
const minLength = props.minLength ?? 1;
const debounceMs = props.debounceMs ?? 200;

const displayLabel = (item: any) =>
  props.labelKey ? item[props.labelKey] : item.title;

const itemKey = (item: any) =>
  props.idKey ? item[props.idKey] : item.id;

const filteredResults = computed(() => {
  if (query.value.trim().length < minLength) return [];
  const searchTerm = query.value.toLowerCase();
  return props.items.filter((item) =>
    displayLabel(item)?.toString().toLowerCase().includes(searchTerm)
  );
});

const onInput = () => {
  if (debounceTimeout) clearTimeout(debounceTimeout);
  debounceTimeout = setTimeout(() => {
    showDropdown.value = true;
  }, debounceMs);
};

const selectItem = (item: any) => {
  emit("select", item);
  query.value = displayLabel(item);
  showDropdown.value = false;
};

const onFocus = () => {
  if (filteredResults.value.length) showDropdown.value = true;
};

const onBlur = () => {
  setTimeout(() => {
    showDropdown.value = false;
  }, 200);
};
</script>

<style lang="scss" scoped>
.autocomplete {
  position: relative;
  width: 300px;

  input {
    width: 100%;
    padding: 8px 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
    outline: none;
    font-size: 14px;
  }

  .autocomplete-list {
    position: absolute;
    top: calc(100% + 2px);
    left: 0;
    width: 100%;
    background: #fff;
    border: 1px solid #ccc;
    border-radius: 6px;
    max-height: 200px;
    overflow-y: auto;
    z-index: 10;
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      padding: 8px 10px;
      cursor: pointer;

      &:hover {
        background: #f5f5f5;
      }
    }
  }

  .no-result {
    position: absolute;
    top: calc(100% + 2px);
    left: 0;
    width: 100%;
    background: #fff;
    border: 1px solid #ccc;
    border-radius: 6px;
    padding: 8px 10px;
    font-size: 14px;
    color: #888;
    z-index: 10;
  }
}
</style>
