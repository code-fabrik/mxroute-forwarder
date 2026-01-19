<script lang="ts">
  import Tabbar from '../../lib/Tabbar.svelte';
  import CreateView from '../../lib/CreateView.svelte';
  import ListView from '../../lib/ListView.svelte';
  import SettingsView from '../../lib/SettingsView.svelte';

  type TabType = 'create' | 'list' | 'settings';
  let activeTab = $state<TabType>('create');
</script>

<main class="bg-gray-50 dark:bg-gray-900 min-h-125 w-100 pb-16">
  <header class="bg-blue-500">
    <h2 class="text-white p-4 text-center text-2xl font-semibold">MXroute Forwarder</h2>
  </header>
  
  <div class="overflow-y-auto" style="max-height: calc(500px - 120px);">
    {#if activeTab === 'create'}
      <CreateView />
    {:else if activeTab === 'list'}
      <ListView />
    {:else if activeTab === 'settings'}
      <SettingsView />
    {/if}
  </div>
  
  <Tabbar bind:activeTab />
</main>

<style>
</style>
