const $ = id => document.getElementById(id);

function l(lang) {
    if(lang=="JA"){
        $("lang-css").innerHTML =`
        [lang="JA"]{
            display: revert;
        }
        [lang="EN"]{
            display: none;
        }
        `
    }
    
    if(lang=="EN"){
        $("lang-css").innerHTML =`
        [lang="EN"]{
            display: revert;
        }
        [lang="JA"]{
            display: none;
        }
        `
    }
}