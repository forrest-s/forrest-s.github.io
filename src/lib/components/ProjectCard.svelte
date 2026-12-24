<script>
  import ProjectContent from "./subcomponents/ProjectContent.svelte";
  export let projects;
</script>

<section class="gutter py-8 lg:py-12 xl:py-16">
  <h3
    class="text-center text-primaryColor text-2xl font-black font-fraunces uppercase tracking-[0.25rem] md:py-10 md:text-3xl underline"
  >
    Projects
  </h3>
  <hr class='border-primaryColor border-2'/>
  <section class="md:grid lg:grid-cols-2 gap-10 max-w-[1400px] mx-auto">
    {#each projects as project (project.id)}
      <div class="h-full">
        <ProjectContent {project} />
      </div>
    {/each}
  </section>
</section>
