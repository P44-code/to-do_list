const form=document.querySelector('form');
const input=document.querySelector('input');
const alltask=document.querySelector('#alltask')

form.addEventListener('submit',(e)=>{
    e.preventDefault()

    const text=input.value.trim()

    if(text==''){
        return
    }

    const li=document.createElement('li')
    li.className='li-text'
    

    const task=document.createElement('span')
    task.textContent=text
    task.className='span-text'


    const dnbutton=document.createElement('button')
    dnbutton.textContent='done'
    dnbutton.className='dn'

    const dlbutton=document.createElement('button')
    dlbutton.textContent='delete'
    dlbutton.className='dl'

    li.append(task,dnbutton,dlbutton)
    alltask.append(li)

    dnbutton.addEventListener('click',()=>{
        task.style.color='grey'
        task.style.textDecoration='line-through'
    })

    dlbutton.addEventListener('click',()=>{
        li.remove()
    })
    
    form.reset()
})
