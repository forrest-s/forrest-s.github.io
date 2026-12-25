<script>
  import { onMount } from "svelte";
  import { dev } from "$app/environment";
  import {base} from '$app/paths'

  import FallingLeaf from "$lib/components/FallingLeaf.svelte";
  import About from "$lib/components/About.svelte";
  import Knowledge from "$lib/components/Knowledge.svelte";
  import ProjectCard from "$lib/components/ProjectCard.svelte";

  export let data;

  let width;

  // Demos hosted on Render's free plan sleep when idle and are slow to start.
  // Contact them in the background so they are waking up while people read.
  onMount(() => {
    if (dev) return;
    data.projects
      .filter((project) => project.url?.includes(".onrender.com"))
      .forEach((project) => {
        fetch(project.url, { mode: "no-cors", credentials: "omit", priority: "low" }).catch(() => {});
      });
  });
</script>

<svelte:window bind:innerWidth={width} />

<!-- Header -->
<header id="top" class="relative min-h-[620px] md:min-h-screen w-full bg-contain bg-no-repeat z-40">
  <img
    src={data.hero.desktopImg}
    class="absolute -z-[100] object-cover w-full h-full"
    alt="trees background"
  />
  <div class="gutter flex flex-col justify-center items-center">
    <h1 class="z-20 mt-6 pt-20 lg:pt-44 pb-16 text-primaryColor text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-center uppercase font-fraunces tracking-[0.5rem] font-black">
      {data.hero.title}
      <hr class="border-primaryColor border-4" />
      {data.hero.subTitle}
    </h1>
    <p class="p-2 rounded bg-backgroundColor text-textColor text-xl md:text-xl lg:text-2xl xl:text-3xl text-center font-fraunces tracking-wide font-black">
      {data.hero.content}
    </p>
    <div class="z-30 mt-8 flex flex-wrap justify-center gap-4 text-lg font-medium">
      <a
        href="#section4"
        class="btn btn-dark rounded-full border-2 border-primaryColor bg-primaryColor py-3 px-7 text-accentColor"
      >
        View projects
      </a>
      <a
        href="{base}/resume.html"
        data-sveltekit-reload
        class="btn btn-light rounded-full border-2 border-primaryColor bg-backgroundColor py-3 px-7 text-textColor"
      >
        Resume
      </a>
    </div>
    <div class="z-30 mt-8 lg:mt-12">
      <a href="#section1" aria-label="Scroll down to About" class="icon-btn block">
        <FallingLeaf />
      </a>
    </div>
  </div>
</header>

<!-- About -->
{#each data.about as info (info.title)}
  <section id={"section" + info.id} class="max-w-[1960px] mx-auto">
    {#if data.about.indexOf(info) % 2 !== 0}
      <About {width} {info} reverse={false}/>
    {:else}
      <About {width} {info} reverse={true} />
    {/if}
  </section>
{/each}

<!-- Knowledge -->
<div id='section3' class="md:flex max-w-[1960px] mx-auto">
  {#each data.knowledges as knowledge (knowledge.id)}
  {#if data.knowledges.indexOf(knowledge) % 2 !== 0}
    <section id={"knowledge-section" + knowledge.id} class="flex-1">
      <Knowledge {knowledge} {width} reverse={true}/>
    </section>
  {:else}
    <section id={"knowledge-section" + knowledge.id} class="flex-1">
      <Knowledge {knowledge} {width} reverse={false}/>
    </section> 
  {/if}
  {/each}
</div>

<section id='section4'>
  <ProjectCard projects={data.projects} />
</section>

