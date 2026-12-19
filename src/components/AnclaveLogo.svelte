<script lang="ts">
  import source from "../assets/anclave-logo.svg?raw";

  interface Props {
    class?: string;
  }

  const OPACITY_STEPS = ["1", ".86", ".72", ".58", ".46"];

  const steps = OPACITY_STEPS.values();
  const svg = source
    .replace(/<title>.*?<\/title>/s, "")
    .replace(/ role="img" aria-label="Anclave"/, ' aria-hidden="true" focusable="false"')
    .replace(/fill="#[0-9a-f]{6}"/g, () => `fill="currentColor" fill-opacity="${steps.next().value ?? "1"}"`);

  const { class: className }: Props = $props();
</script>

<span class={["block", className]}>{@html svg}</span>
