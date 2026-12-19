<script lang="ts">
  import AnclaveLogo from "./AnclaveLogo.svelte";
</script>

<footer class="overflow-hidden bg-ink pt-[clamp(40px,7cqw,88px)] text-white">
  <div class="wrap">
    <h2 class="caps max-w-[9em] text-[clamp(56px,12cqw,150px)] leading-[.82]">Found a bug? Have an idea?</h2>
    <div class="mt-[22px] flex flex-wrap items-end justify-between gap-x-10 gap-y-[18px]">
      <p class="max-w-[26em] text-[clamp(18px,2.6cqw,24px)]">Every project takes issues and pull requests on its own repository.</p>
      <a class="btn border-white bg-white px-5 py-3 text-[15px] text-ink hover:bg-transparent hover:text-white" href="https://github.com/anclavehq">Open GitHub</a>
    </div>
    <AnclaveLogo class="mt-[clamp(32px,6cqw,72px)] -mb-[11cqw] [&_svg]:h-auto [&_svg]:w-full" />
  </div>
</footer>
