<script lang="ts">
  import ProjectCard from "./ProjectCard.svelte";
  import { GRID_MAX } from "../projects/config";
  import type { Project } from "../projects/projects";

  interface Props {
    projects: Project[];
    builtAt: Date;
  }

  const { projects, builtAt }: Props = $props();
  const shown = $derived(projects.slice(0, GRID_MAX));
  const rest = $derived(projects.slice(GRID_MAX).sort((a, b) => a.label.localeCompare(b.label)));
</script>

<section class="wrap py-[clamp(44px,7cqw,88px)]" id="projects">
  <h2 class="caps mb-7 border-b-2 border-ink pb-3.5 text-[clamp(44px,7.5cqw,72px)] leading-[.88]">Projects</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-x-6 gap-y-9">
    {#each shown as project (project.name)}
      <ProjectCard {project} {builtAt} />
    {/each}
  </div>
  {#if rest.length > 0}
    <h3 class="caps mt-[clamp(40px,6cqw,64px)] mb-4 text-[clamp(30px,4.6cqw,44px)]">And {rest.length} more</h3>
    <ul class="columns-[2_300px] gap-x-8">
      {#each rest as project (project.name)}
        <li class="break-inside-avoid border-t-2 border-ink pt-2.5 pb-3" id="p-{project.name}">
          <a class="font-bold underline-offset-4" href={project.homepage ?? project.url}>{project.label}</a>
          {#if project.archived}<span class="text-sm font-semibold text-ink-soft">archived</span>{/if}
          <span class="block text-[14.5px] text-ink-soft">{project.description}</span>
        </li>
      {/each}
    </ul>
  {/if}
</section>
