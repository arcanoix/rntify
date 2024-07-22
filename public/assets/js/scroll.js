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

function callback(entries){
    console.log("llamando al callback")
}
const options ={

root:null,
rootmargin:'0px',
threshold:0.25//define el umbral que se ve del 0 al 1

}

const observer= new IntersectionObserver(callback, options);
const element = document.querySelector('.element');

observer.observe(element);