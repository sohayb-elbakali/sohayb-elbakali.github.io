const {
    SiJava, SiJavascript, SiTypescript, SiPython, SiPhp,
    SiReact, SiNextdotjs, SiAngular, SiTailwindcss, SiSass,
    SiSpringboot, SiNodedotjs, SiDjango, SiFastapi,
    SiAndroid, SiKotlin, SiFlutter,
    SiMongodb, SiMysql, SiPostgresql, SiFirebase, SiSupabase,
    SiAmazonaws, SiDocker, SiJenkins, SiGit, SiGithubactions, SiSonarqube,
    SiPytorch, SiTensorflow, SiPowerbi,
    SiJira, SiPostman, SiFigma, SiSwagger
} = require('react-icons/si');

const icons = {
    SiJava, SiJavascript, SiTypescript, SiPython, SiPhp,
    SiReact, SiNextdotjs, SiAngular, SiTailwindcss, SiSass,
    SiSpringboot, SiNodedotjs, SiDjango, SiFastapi,
    SiAndroid, SiKotlin, SiFlutter,
    SiMongodb, SiMysql, SiPostgresql, SiFirebase, SiSupabase,
    SiAmazonaws, SiDocker, SiJenkins, SiGit, SiGithubactions, SiSonarqube,
    SiPytorch, SiTensorflow, SiPowerbi,
    SiJira, SiPostman, SiFigma, SiSwagger
};

Object.entries(icons).forEach(([name, icon]) => {
    if (!icon) console.log(`Missing: ${name}`);
});
console.log('Check complete');
