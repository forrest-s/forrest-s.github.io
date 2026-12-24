<script>
  import ProjectContent from "./subcomponents/ProjectContent.svelte";
  export let projects;

  $: featured = projects.filter((project) => project.featured);
  $: others = projects.filter((project) => !project.featured);
</script>

<section class="gutter py-8 lg:py-12 xl:py-16">
  <h3
    class="text-center text-primaryColor text-2xl font-black font-fraunces uppercase tracking-[0.25rem] md:py-10 md:text-3xl underline"
  >
    Projects
  </h3>
  <hr class='border-primaryColor border-2'/>
  <section class="md:grid lg:grid-cols-2 gap-10 max-w-[1400px] mx-auto">
    {#each featured as project (project.id)}
      <div class="h-full">
        <ProjectContent {project} />
      </div>
    {/each}
  </section>
  <details class="mt-16">
    <summary class="block w-max mx-auto cursor-pointer rounded-full">
      <span class="btn btn-dark bg-primaryColor text-accentColor py-3 px-7 rounded-full font-medium">
        <span class="when-closed">See more projects</span>
        <span class="when-open">Show fewer projects</span>
      </span>
    </summary>
    <section class="md:grid lg:grid-cols-2 gap-10 max-w-[1400px] mx-auto">
    {#each others as project (project.id)}
      <div class="h-full">
        <ProjectContent {project} />
      </div>
    {/each}
    </section>
  </details>
</section>

<style>
  summary::-webkit-details-marker {
    display: none;
  }
  details[open] .when-closed,
  details:not([open]) .when-open {
    display: none;
  }
</style>
