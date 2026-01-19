<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    children,
    variant = 'primary',
    type = 'button',
    onclick,
    class: className = '',
    ...rest
  }: {
    children?: Snippet;
    variant?: 'primary' | 'secondary';
    type?: 'button' | 'submit';
    onclick?: (e: MouseEvent) => void;
    class?: string;
    [key: string]: any;
  } = $props();

  const baseClasses = 'px-4 py-2 rounded font-medium transition-colors cursor-pointer';
  const variantClasses = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-500 text-white hover:bg-gray-600'
  };
</script>

<button 
  {type}
  {onclick}
  class="{baseClasses} {variantClasses[variant]} {className}"
  {...rest}>
  {#if children}
    {@render children()}
  {/if}
</button>
