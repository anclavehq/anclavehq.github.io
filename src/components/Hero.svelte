<script lang="ts">
  import { HERO_MAX } from "../projects/config";
  import type { Project } from "../projects/projects";

  interface Props {
    projects: Project[];
  }

  const { projects }: Props = $props();
  const named = $derived(projects.slice(0, HERO_MAX));
  const others = $derived(projects.length - named.length);
  const separator = (index: number): { glued: string; after: string } => {
    const isLast = index === named.length - 1;
    if (isLast) return others ? { glued: "", after: " " } : { glued: ".", after: "" };
    const isBeforeLast = index === named.length - 2;
    return isBeforeLast && !others ? { glued: "", after: " and " } : { glued: ",", after: " " };
  };
</script>

<section class="wrap @container" aria-labelledby="hero-title">
  <h1 id="hero-title" class="caps mt-[clamp(28px,6cqw,80px)] text-[clamp(46px,9cqw,116px)] leading-[1.14] text-balance">
    Anclave publishes
    {#each named as project, index (project.name)}
      {@const { glued, after } = separator(index)}
      <span class="whitespace-nowrap"
        ><a
          class={[
            "inline-block px-[.14em] pt-[.07em] pb-[.01em] leading-[.86] no-underline transition-[rotate,translate] duration-200 hover:-translate-y-1 hover:rotate-0",
            index % 2 ? "rotate-[1.6deg]" : "-rotate-2",
          ]}
          style:background={project.colour}
          style:color={project.on}
          href="#p-{project.name}">{project.label}</a
        >{glued}</span
      >{after}
    {/each}
    {#if others > 0}
      and <span class="whitespace-nowrap"
        ><a class="underline decoration-[.06em] underline-offset-[.1em]" href="#projects">{others} more</a>.</span
      >
    {/if}
  </h1>
  <p class="mt-[clamp(16px,2.2cqw,24px)] mb-[clamp(40px,8cqw,96px)] max-w-[28em] text-[clamp(18px,2.2cqw,22px)] leading-[1.45] text-pretty">
    An open-source collective from France. Every project is free and keeps its own name, its own colour and its own repository.
  </p>
</section>
