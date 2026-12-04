<script lang="ts">
  import ControlIcon from "../../../ui/ControlIcon.svelte";
  let {
    active = false,
    sortDesc = false,
  }: {
    active: boolean;
    sortDesc: boolean;
  } = $props();
</script>

{#if active}
  <ControlIcon name={sortDesc ? "sortDown" : "sortUp"} />
{/if}
