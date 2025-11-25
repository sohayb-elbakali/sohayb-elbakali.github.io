const {
    SiNextdotjs, SiNodedotjs, SiTailwindcss, SiPostgresql,
    SiAmazonaws, SiGithubactions
} = require('react-icons/si');

const icons = {
    SiNextdotjs, SiNodedotjs, SiTailwindcss, SiPostgresql,
    SiAmazonaws, SiGithubactions
};

Object.entries(icons).forEach(([name, icon]) => {
    if (!icon) console.log(`Missing: ${name}`);
});
console.log('Check complete');
