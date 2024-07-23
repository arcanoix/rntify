window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        document.querySelector('header').style.backgroundColor = '#041F1E';
    } else {
        document.querySelector('header').style.backgroundColor = '#95BEBA';
    }
}

//INICIO DEL SCROLL DE SERVICIOS
const element = document.querySelectorAll('.hero_figure');
const textElement = document.querySelectorAll('.hero_texts');

function triggerAnimation(entries){
    entries.forEach(entry=>{
        const image =entry.target.querySelector('img');

        image.classList.toggle('unset', entry.isIntersecting)

    })
}
const options ={

root:null,
rootmargin:'0px',
threshold:1//define el umbral que se ve del 0 al 1

}

const observer= new IntersectionObserver(triggerAnimation, options);


element.forEach(image=>{
   
    observer.observe(image);

})


