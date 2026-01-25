<script lang="ts">
  import { storage } from '#imports';
  import { onMount } from 'svelte';
  import Button from './Button.svelte';

  let server = $state('');
  let username = $state('');
  let apikey = $state('');

  onMount(async () => {
    server = await storage.getItem<string>('sync:server') ?? '';
    username = await storage.getItem<string>('sync:username') ?? '';
    apikey = await storage.getItem<string>('sync:apikey') ?? '';
  });

  async function onsubmit(e: SubmitEvent) {
    e.preventDefault();
    await storage.setItem("sync:server", server);
    await storage.setItem("sync:username", username);
    await storage.setItem("sync:apikey", apikey);
    alert('Settings saved!');
  }
</script>

<form {onsubmit} class="space-y-4">
  <div>
    <label for="server" class="block mb-1 text-sm font-medium dark:text-gray-200">Server Address</label>
    <input 
      type="text" 
      id="server" 
      bind:value={server}
      placeholder="arrow.mxrouting.net"
      class="w-full p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
  </div>

  <div>
    <label for="username" class="block mb-1 text-sm font-medium dark:text-gray-200">Username</label>
    <input 
      type="text" 
      id="username" 
      bind:value={username}
      placeholder="myuser"
      class="w-full p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
  </div>

  <div>
    <label for="apikey" class="block mb-1 text-sm font-medium dark:text-gray-200">API Key</label>
    <input 
      type="password"
      id="apikey" 
      placeholder="mykey"
      bind:value={apikey}
      class="w-full p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
  </div>

  <Button type="submit" class="w-full">
    Save Configuration
  </Button>
</form>
