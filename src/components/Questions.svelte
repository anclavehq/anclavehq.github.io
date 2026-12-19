<script lang="ts">
  import type { Project } from "../projects/projects";

  interface Props {
    projects: Project[];
  }

  const { projects }: Props = $props();
  const licences = $derived([...new Set(projects.flatMap((project) => (project.license ? [project.license] : [])))].sort());
  const licenceList = $derived(new Intl.ListFormat("en", { type: "disjunction" }).format(licences));

  const questions = $derived([
    {
      question: "Is everything free?",
      answer: `Yes. Every project is open source and free to use. Each one states its licence on its card: ${licenceList}.`,
    },
    {
      question: "Can I use it at work?",
      answer:
        "Yes. Running any project unmodified, at home or in a company, asks nothing of you. Projects under the AGPL-3.0 add one condition: if you change one and offer it to others as a service, you publish your changes under the same licence.",
    },
    {
      question: "Why the French names?",
      answer: "They are plain French words. A hangar is a shed, a sas is an airlock, a zeste is a strip of citrus peel.",
    },
  ]);
</script>

<section class="wrap py-[clamp(44px,7cqw,88px)]" id="questions">
  <h2 class="caps mb-[clamp(22px,4cqw,40px)] text-[clamp(64px,15cqw,176px)] leading-[.8]">Questions</h2>
  <dl class="grid gap-x-[clamp(24px,4cqw,48px)] gap-y-[clamp(28px,5cqw,56px)] @min-[620px]:auto-cols-fr @min-[620px]:grid-flow-col">
    {#each questions as { question, answer } (question)}
      <div>
        <dt class="caps mb-3 border-t-[6px] border-ink pt-3.5 text-[clamp(34px,5.4cqw,56px)] leading-[.88] text-balance">{question}</dt>
        <dd class="max-w-[34em] text-[16.5px] text-pretty">{answer}</dd>
      </div>
    {/each}
  </dl>
</section>
