<script>
  import CardContent from "./subcomponents/CardContent.svelte";
  // import {base} from '$app/paths'
  export let info;
  export let width;
  export let reverse;
</script>

<div
  class="flex flex-col md:flex-row"
  class:reverse
>
  <div class="w-full flex-1 md:w-1/2">
    <img
      src={width > 430 ? info.desktopImg : info.mobileImg ? info.mobileImg : info.desktopImg }
      alt={info.title}
      class="w-full h-full max-h-[800px] object-cover"
    />
  </div>
  <div class="gutter py-16 px-10 flex flex-col w-full justify-center items-center md:w-1/2">
    <div class="max-w-[400px]">
      <CardContent align={width > 768 ? 'left' : ''} title={info.title} content={info.content} theme={info.colorTheme} technologies={false}/>
    <div class="flex flex-col">
      <a
        href={info.link}
        data-sveltekit-reload
        target={info.link.startsWith('http') ? '_blank' : undefined}
        rel={info.link.startsWith('http') ? 'noreferrer' : undefined}
        class="fill-link self-center md:self-start mt-8 text-lg text-project-dark-blue font-fraunces font-black tracking-wider uppercase"
        >{info.linkText}</a
      >
    </div>
    </div>
  </div>
</div>

<style>
  div.reverse {
    flex-direction: column;
  }
  @media screen and (min-width: 768px) {
    div.reverse {
      flex-direction: row-reverse;
    }
  }
</style>
