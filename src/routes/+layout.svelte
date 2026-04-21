<script lang="ts">
	import '../app.css';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<title>Equipe Fênix - Transforme curiosidade em domínio</title>
</svelte:head>

{@render children()}
<Footer />