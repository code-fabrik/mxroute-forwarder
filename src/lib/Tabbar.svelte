<script lang="ts">
  import Icon from "@iconify/svelte";

  type TabType = 'create' | 'list' | 'settings';
  
  let { activeTab = $bindable('create') }: { activeTab: TabType } = $props();

  function setTab(tab: TabType) {
    activeTab = tab;
  }
</script>

<nav class="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
  <div class="flex justify-around">
    <button
      onclick={() => setTab('create')}
      class="flex-1 flex flex-col items-center py-3 px-2 text-center transition-colors cursor-pointer {activeTab === 'create' ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}">
      <Icon icon="solar:add-circle-line-duotone" height="24" />
      <span class="text-xs">Create</span>
    </button>
    
    <button
      onclick={() => setTab('list')}
      class="flex-1 flex flex-col items-center py-3 px-2 text-center transition-colors cursor-pointer {activeTab === 'list' ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}">
      <Icon icon="solar:list-line-duotone" height="24" />
      <span class="text-xs">List</span>
    </button>
    
    <button
      onclick={() => setTab('settings')}
      class="flex-1 flex flex-col items-center py-3 px-2 text-center transition-colors cursor-pointer {activeTab === 'settings' ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}">
      <Icon icon="solar:settings-line-duotone" height="24" />
      <span class="text-xs">Settings</span>
    </button>
  </div>
</nav>
