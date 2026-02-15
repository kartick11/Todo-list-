
let textinp=document.querySelector('#textinp');
let lstmain=document.querySelector('.lstmain');

textinp.addEventListener('keydown',function(event){
    if(textinp.value!=''){
        if(event.key==='Enter'){
            let inptext=document.createElement('div');
            inptext.style.height='100%';
            inptext.style.width='90%';
            // inptext.style.backgroundColor='red';
            inptext.innerText=textinp.value;
            inptext.style.fontSize='24px';
            let inputBox=document.createElement('div');
            inputBox.classList.add('inputbox');
            let btn=document.createElement('button');
            btn.innerText='X';
            btn.style.height='100%';
            btn.style.width='10%';
            btn.style.backgroundColor='green';
            btn.style.border='none';
            btn.style.color='white';
            btn.style.fontSize='24px';
            btn.style.borderRadius='10px';
            btn.addEventListener('click',function(){
                inputBox.remove();
            });
            inputBox.appendChild(inptext);
            inputBox.appendChild(btn);
            lstmain.appendChild(inputBox);
            textinp.value='';
        }
    }
});