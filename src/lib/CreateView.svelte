<script lang="ts">
  import { onMount } from 'svelte';
  import { randomAdjective, randomNoun } from '@intouchg/random-phrase';
  import { storage } from '#imports';
  import { getApiClient } from './api';
  import Button from './Button.svelte';

  let alias = $state(generate());
  let domains = $state<any[]>([]);
  let selectedDomain = $state('');
  let destination = $state('');
  let error = $state('');

  onMount(async () => {
    // Load cached domains immediately
    const cachedDomains = await storage.getItem<any[]>('local:domains') ?? [];
    if (cachedDomains.length > 0) {
      domains = cachedDomains;
    }

    // Load the last selected domain from local storage
    const lastDomain = await storage.getItem<string>('local:selectedDomain') ?? '';
    if (lastDomain && domains.includes(lastDomain)) {
      selectedDomain = lastDomain;
    }

    // Load the last destination email from local storage
    const lastDestination = await storage.getItem<string>('local:destination') ?? '';
    if (lastDestination) {
      destination = lastDestination;
    }

    // Fetch fresh domains in the background
    try {
      const api = await getApiClient();
      const freshDomains = await getDomains(api);
      domains = freshDomains;
      // Cache the fresh domains
      await storage.setItem('local:domains', freshDomains);
      error = '';
    } catch (err: any) {
      console.error('Error fetching domains:', err);
      if (!cachedDomains.length) {
        error = 'Failed to load domains. Please configure your API credentials in Settings.';
      }
    }
  });

  function regenerate() {
    alias = generate();
  }

  function generate() {
    return `${randomAdjective()}.${randomNoun()}`;
  }

  async function getDomains(api: any) {
    const response = await api.get('/domains');
    return response.data.data;
  }

  async function createForwarder() {
    if (!selectedDomain) {
      alert('Please select a domain');
      return;
    }
    if (!destination) {
      alert('Please enter a destination email address');
      return;
    }

    try {
      const api = await getApiClient();
      await api.post(`/domains/${selectedDomain}/forwarders`, {
        alias: alias,
        destinations: [destination]
      });
      
      // Copy the full email address to clipboard
      const fullEmail = `${alias}@${selectedDomain}`;
      await navigator.clipboard.writeText(fullEmail);
      
      alert(`Forwarder created successfully!\n${fullEmail} copied to clipboard.`);
      regenerate();
    } catch (error) {
      console.error('Error creating forwarder:', error);
      alert('Failed to create forwarder. Please check your settings and try again.');
    }
  }

  async function onchange(e: Event) {
    selectedDomain = (e.target as HTMLSelectElement).value;
    await storage.setItem('local:selectedDomain', selectedDomain);
  }

  async function onDestinationChange(e: Event) {
    destination = (e.target as HTMLInputElement).value;
    await storage.setItem('local:destination', destination);
  }
</script>

<div class="p-4 space-y-4">
  <div>
    <h3 class="text-lg font-semibold mb-2 dark:text-white">Create New Forwarder</h3>
  </div>
  
  {#if error}
    <div class="p-3 bg-red-100 border border-red-400 text-red-700 rounded dark:bg-red-900 dark:border-red-700 dark:text-red-200">
      {error}
    </div>
  {/if}
  
  <section>
    <label for="generated-alias" class="block mb-2 text-sm font-medium dark:text-gray-200">Alias:</label>
    <div class="flex items-center gap-2">
      <input 
        type="text" 
        id="generated-alias"
        bind:value={alias}
        class="flex-1 min-w-0 p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
      <span class="text-lg font-semibold shrink-0 dark:text-white">@</span>
      <select {onchange} id="domain" bind:value={selectedDomain} class="flex-1 min-w-0 p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
        <option value="">Choose a domain...</option>
        {#each domains as domain}
          <option value={domain}>{domain}</option>
        {/each}
      </select>
    </div>
  </section>

  <section>
    <Button onclick={regenerate}>
      Random
    </Button>
  </section>

  <section>
    <label for="destination" class="block mb-2 text-sm font-medium dark:text-gray-200">Destination Email:</label>
    <input 
      type="email" 
      id="destination"
      bind:value={destination}
      oninput={onDestinationChange}
      placeholder="user@example.com"
      class="w-full p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
  </section>

  <section>
    <Button onclick={createForwarder} class="w-full">
      Create Forwarder
    </Button>
  </section>
</div>
