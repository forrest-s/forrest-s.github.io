<script>
  export let project;

  $: mainLink = project.url ?? project.source;
</script>

<section class="flex flex-col items-center mt-24 first-of-type:mt-16 gap-8 text-center">
  <a href={mainLink} target='_blank' rel="noreferrer" class="lift w-full max-w-md md:w-1/2 rounded">
    <img class='w-full aspect-video object-contain' loading='lazy' src={project.image} alt="{project.title} screenshot" />
  </a>
  <div class="-mt-3">
    <h4 class="text-xl font-fraunces font-black text-project-dark-blue">
      <a class="nav-link" href={mainLink} target='_blank' rel="noreferrer">{project.title}</a>
    </h4>
    <section class='flex flex-wrap gap-2 justify-center'>
      {#each project.technologies as tech}
        <p class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded text-textColor bg-secondaryColor last:mr-0 mr-1">{tech}</p>
      {/each}
    </section>
  </div>
  <p class="font-medium text-lg leading-8 text-project-darker-blue max-w-md">{project.content}</p>
  <p class="flex gap-6 justify-center font-medium text-project-dark-blue">
    {#if project.url}
      <a class="text-link" href={project.url} target='_blank' rel="noreferrer" aria-label="Live demo of {project.title}">Live demo</a>
    {/if}
    {#if project.source}
      <a class="text-link" href={project.source} target='_blank' rel="noreferrer" aria-label="Source code for {project.title}">Source code</a>
    {/if}
  </p>
  {#if project.note}
    <p class="-mt-6 text-sm text-project-darker-blue">{project.note}</p>
  {/if}
</section>
