//  se criou uma variavel btnnext o diz que vá ate o html e pegue umm elemento con a classe next
 let btnNext=document.querySelector('.next') 
 let btnBack=document.querySelector('.back')

 let container=document.querySelector('.container') // Corrigido aqui
 // Isso pega o primeiro elemento com a classe 'list' dentro de '.container'
 let list=document.querySelector('.container .list')
 let thumb=document.querySelector('.container .thumb')

 //toda vez que clicar chama a funcao moveitemonclick 
 //tpda vez qie voce clicar no borão com a clase next a funcao sera chamada
 btnNext.onclick=() => moveItemsOnClick('next')
 btnBack.onclick=() => moveItemsOnClick('back')

 function moveItemsOnClick(type){
    //pega tudo que tem no list-item que esteja dentro do list
    listItems=document.querySelectorAll('.list .list-item')
    thumbItems=document.querySelectorAll('.thumb .thumb-item')

    console.log(listItems)
    console.log(thumbItems)

    if(type==='next'){
        list.appendChild(listItems[0])  // chama append e coloca no inicio da lista
        thumb.appendChild(thumbItems[0])

        container.classList.add('next')   //adicionando classe no Css

    }else{
       //colcoa no final da lista

       list.prepend(listItems[listItems.length-1])// pega tamanho dos itens
       thumb.prepend(thumbItems[thumbItems.length-1])

       
        container.classList.add('back') //adicionado classe no css
    }

    //colocando temporizador que depoes de um tempo vai tirar a animação
    setTimeout(() =>{
        container.classList.remove('next')
        container.classList.remove('back')

    },3000)// eles vai executar isso depois de 3 segundos
 }