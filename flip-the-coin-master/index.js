"use strict"
const btn=document.querySelector('a')
const img=document.querySelector('img')
const p=document.querySelector('p')

btn.addEventListener('click',(e)=> {
  e.preventDefault()
  const val=Math.round(Math.random());
  console.log(val)
  if(val==1)
  {
    p.textContent="Heads"
    img.src="./resources/heads.svg"
  }
  else 
  {
    p.textContent="Tails"
    img.src="./resources/tails.svg"
  }
})
