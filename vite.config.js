import tailwind from 'tailwindcss'
export default {css:{postcss:{plugins:[tailwind({content:['./src/**/*.jsx'],corePlugins:{preflight:false}})]}}}
