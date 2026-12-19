<script lang="ts">
  import { timeAgo } from "../projects/time";
  import type { Project } from "../projects/projects";

  interface Props {
    project: Project;
    builtAt: Date;
  }

  const STARS = new Intl.NumberFormat("en", { notation: "compact" });

  const PRIMARY = "btn border-ink bg-ink text-white hover:bg-white hover:text-ink";
  const SECONDARY = "btn border-ink hover:bg-ink hover:text-white";

  const { project, builtAt }: Props = $props();
  const release = $derived(project.release);
  const version = $derived(release ? release.tag_name.replace(/^v?/, "v") : null);
  const status = $derived([version, project.archived && "archived"].filter(Boolean).join(" · "));
  const meta = $derived(
    [project.language, project.license, release && `released ${timeAgo(release.published_at, builtAt)}`].filter(Boolean).join(", "),
  );
</script>

<article class="flex flex-col" id="p-{project.name}">
  <div class="flex h-[150px] items-end justify-center" style:background={project.colour}>
    <div class="grid h-[118px] w-[140px] place-items-center rounded-t-[70px] pt-3" style:background={project.leaf}>
      {#if project.logo}
        <img class="block size-16" src={project.logo} alt="" />
      {:else}
        <b class="font-display text-[92px] leading-[.8] font-black uppercase" style:color={project.colour} aria-hidden="true">
          {project.label[0]}
        </b>
      {/if}
    </div>
  </div>
  <div class="flex flex-1 flex-col gap-2.5 pt-4">
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <h3 class="font-display text-[38px] leading-[.9] font-extrabold tracking-[.005em] uppercase">{project.label}</h3>
      {#if status}
        <span class="text-sm font-semibold whitespace-nowrap text-ink-soft">{status}</span>
      {/if}
    </div>
    <p class="text-[15.5px] text-pretty">{project.description}</p>
    <p class="text-sm text-ink-soft">
      {meta}{#if project.stars > 0}{meta ? " · " : ""}<span aria-hidden="true">★</span> {STARS.format(project.stars)}<span class="sr-only">{" stars"}</span>{/if}
    </p>
    <div class="mt-auto flex gap-2.5 pt-2">
      {#if project.homepage}
        <a class={PRIMARY} href={project.homepage}>{project.homepageLabel}<span class="sr-only"> of {project.label}</span></a>
      {/if}
      <a class={project.homepage ? SECONDARY : PRIMARY} href={project.url}>GitHub<span class="sr-only"> repository of {project.label}</span></a>
    </div>
  </div>
</article>
