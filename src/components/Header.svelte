<script lang="ts">
  import AnclaveLogo from "./AnclaveLogo.svelte";
  import { sitePath } from "../site";
</script>

<header class="wrap">
  <nav class="flex items-center gap-[clamp(14px,3cqw,30px)] py-[22px] text-[15px] font-semibold" aria-label="Main">
    <a class="mr-auto" href={sitePath("")} aria-label="Anclave, home"><AnclaveLogo class="h-9 [&_svg]:h-full [&_svg]:w-auto" /></a>
    <a class="hidden no-underline hover:underline hover:underline-offset-[5px] @min-[461px]:inline" href="#projects">Projects</a>
    <a class="hidden no-underline hover:underline hover:underline-offset-[5px] @min-[461px]:inline" href="#questions">Questions</a>
    <a class="no-underline hover:underline hover:underline-offset-[5px]" href="https://github.com/anclavehq">GitHub</a>
  </nav>
</header>
