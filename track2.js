
let table=document.getElementById('table')
console.log('table:',table)


function deleterow(row){


console.log('hi eleter the roe')
console.log(row)
row.remove()

}

function addrow(){

    let date=document.getElementsByClassName('dateinput')[0].value
    let amount=document.getElementsByClassName('amountinput')[0].value
    let transcation=document.getElementsByClassName('transactiontype')[0].value



let row=document.createElement('tr')
let amountcell=document.createElement('td')
amountcell.innerText=amount

let transcationcell=document.createElement('td')
transcationcell.innerText=transcation

let datecell=document.createElement('td')
datecell.innerText=date


let bincell=document.createElement('td')

let deletebutton=document.createElement('button')

let binimage=document.createElement('img')
binimage.src="image/recycle-bin.png"

binimage.width='35'
binimage.height='30'

deletebutton.appendChild(binimage)

deletebutton.classList.add('delete-button')
deletebutton.onclick=()=>deleterow(row)

bincell.appendChild(deletebutton)



row.appendChild(amountcell)
row.appendChild(transcationcell)
row.appendChild(datecell)

row.appendChild(bincell)

table.appendChild(row)

let totalincome=document.getElementById('totalincome').innerText
let totalexpense=document.getElementById('expense').innerText
let totalbalance=document.getElementById('balance').innerText


if(transcation=='income')
{
    if(totalincome=='0')
    {
        document.getElementById('totalincome').innerText=amount
    }
    else{
        document.getElementById('totalincome').innerText=parseInt(totalincome)+parseInt(amount)
    }
    if(balance=='0')
    {
        document.getElementById('balance').innerText=amount
    }
    else{
        document.getElementById('balance').innerText=parseInt(totalbalance)+parseInt(amount)
    }
}
else if(transcation=='expense')
{
    if(totalexpense=='0')
    {
        document.getElementById('expense').innerText=amount
    }
    else{
document.getElementById('expense').innerText=parseInt(totalexpense)+parseInt(amount)
    }
    

   if(balance=='0')
    {
        document.getElementById('balance').innerText=amount
    }
    else{
        document.getElementById('balance').innerText=parseInt(totalbalance)-parseInt(amount)
    }

}


console.log('like as',totalincome,totalexpense,totalbalance)


console.log('like 124', amountcell,transcationcell,datecell)
}