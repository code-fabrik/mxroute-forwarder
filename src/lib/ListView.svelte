<script lang="ts">
  import { onMount } from 'svelte';
  import { storage } from '#imports';
  import { getApiClient } from './api';

  let forwarders = $state<any[]>([]);
  let selectedDomain = $state('');
  let domains = $state<any[]>([]);
  let error = $state('');

  onMount(async () => {
    // Load cached domains immediately
    const cachedDomains = await storage.getItem<any[]>('local:domains') ?? [];
    if (cachedDomains.length > 0) {
      domains = cachedDomains;
    }

    // Load the last selected domain
    const lastDomain = await storage.getItem<string>('local:selectedDomain') ?? '';
    if (lastDomain) {
      selectedDomain = lastDomain;
    }

    // Load cached forwarders immediately for the selected domain
    if (selectedDomain) {
      const cachedForwarders = await storage.getItem<any[]>(`local:forwarders:${selectedDomain}`) ?? [];
      if (cachedForwarders.length > 0) {
        forwarders = cachedForwarders;
      }
    }

    // Fetch fresh data in the background
    try {
      const api = await getApiClient();
      
      // Fetch fresh domains
      const domainsResponse = await api.get('/domains');
      const freshDomains = domainsResponse.data.data;
      domains = freshDomains;
      await storage.setItem('local:domains', freshDomains);

      // Fetch fresh forwarders if we have a selected domain
      if (selectedDomain) {
        const forwardersResponse = await api.get(`/domains/${selectedDomain}/forwarders`);
        const freshForwarders = forwardersResponse.data.data;
        forwarders = freshForwarders;
        await storage.setItem(`local:forwarders:${selectedDomain}`, freshForwarders);
      }
      error = '';
    } catch (err: any) {
      console.error('Error fetching data:', err);
      if (!cachedDomains.length) {
        error = 'Failed to load domains. Please configure your API credentials in Settings.';
      }
    }
  });

  async function onDomainChange(e: Event) {
    selectedDomain = (e.target as HTMLSelectElement).value;
    await storage.setItem('local:selectedDomain', selectedDomain);

    if (!selectedDomain) {
      forwarders = [];
      return;
    }

    // Load cached forwarders immediately
    const cachedForwarders = await storage.getItem<any[]>(`local:forwarders:${selectedDomain}`) ?? [];
    if (cachedForwarders.length > 0) {
      forwarders = cachedForwarders;
    }

    // Fetch fresh forwarders in the background
    try {
      const api = await getApiClient();
      const response = await api.get(`/domains/${selectedDomain}/forwarders`);
      const freshForwarders = response.data.data;
      forwarders = freshForwarders;
      await storage.setItem(`local:forwarders:${selectedDomain}`, freshForwarders);
    } catch (error) {
      console.error('Error fetching forwarders:', error);
      // Keep using cached forwarders if API call fails
    }
  }
</script>

<div class="p-4 space-y-4">
  <div>
    <h3 class="text-lg font-semibold mb-2 dark:text-white">Existing Forwarders</h3>
  </div>

  {#if error}
    <div class="p-3 bg-red-100 border border-red-400 text-red-700 rounded dark:bg-red-900 dark:border-red-700 dark:text-red-200">
      {error}
    </div>
  {/if}

  <section>
    <label for="domain-select" class="block mb-2 text-sm font-medium dark:text-gray-200">Select Domain:</label>
    <select 
      id="domain-select" 
      bind:value={selectedDomain}
      onchange={onDomainChange}
      class="w-full p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
      <option value="">Choose a domain...</option>
      {#each domains as domain}
        <option value={domain}>{domain}</option>
      {/each}
    </select>
  </section>
  
  {#if !selectedDomain}
    <p class="text-gray-500 dark:text-gray-400 text-center py-4">Please select a domain to view forwarders</p>
  {:else if forwarders.length === 0}
    <p class="text-gray-500 dark:text-gray-400 text-center py-4">No forwarders found for this domain</p>
  {:else}
    <div class="space-y-1">
      {#each forwarders as forwarder}
        <div class="p-2 border border-gray-200 rounded dark:border-gray-700">
          <p class="font-medium text-sm dark:text-gray-200">{forwarder.alias}@{selectedDomain}</p>
          <p class="text-xs text-gray-600 dark:text-gray-400">{forwarder.destinations.join(', ')}</p>
        </div>
      {/each}
    </div>
  {/if}
</div>
