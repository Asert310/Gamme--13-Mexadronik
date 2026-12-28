function changeColor(event){
  console.log(event.key)  
  
  if(event.key=="r"){
      document.body.style.backgroundColor="red"
  }
     
 if(event.key=="g"){
      document.body.style.backgroundColor="green"
  }

     if(event.key=="b"){
      document.body.style.backgroundColor="blue"
  }

     if(event.key=="y"){
      document.body.style.backgroundColor="yellow"
  }

     if(event.key=="p"){
      document.body.style.backgroundColor="pink"
  }
     if(event.key=="o"){

      document.body.style.backgroundColor="orange"

}

if(event.key=="+"){
 let r = Math.floor(Math.random()*256)
 let g = Math.floor(Math.random()*256)
 let b = Math.floor(Math.random()*256)
 document.body.style.backgroundColor ="rgb("+r+","+g+","+b+")"

}
console.log(1+5)

}