let arr=[
    {dp:"https://images.unsplash.com/photo-1516726817505-f5ed825624d8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",story:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"},
    {dp:"https://plus.unsplash.com/premium_photo-1760390057966-0f5d27d505cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQ0fEpwZzZLaWRsLUhrfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",story:"https://images.unsplash.com/photo-1760659391917-0f4738b9c62b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQ0fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600"},
       {dp:"https://images.unsplash.com/photo-1760994031808-08d199c9b68f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE3fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",story:"https://images.unsplash.com/photo-1761405378542-d0d77b54881b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzOXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600"},
       {dp:"https://images.unsplash.com/photo-1751489094075-15cb9644c894?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIwfDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",story:"https://plus.unsplash.com/premium_photo-1760390399054-2626c4201faf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1fEpwZzZLaWRsLUhrfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600"},
]
let clutter=""
arr.forEach(function(elem,idx) {
    clutter+=`<div class="story">
               <img id="${idx}" src="${elem.dp}" alt="">
            </div>`
})
document.querySelector("#instastory").innerHTML=clutter
document.querySelector("#instastory").addEventListener("click",function(dets){
        document.querySelector("#full-screen").style.display="block"
        document.querySelector("#full-screen").style.backgroundImage= `url(${arr[dets.target.id].story})`
        setTimeout(function(){
            document.querySelector("#full-screen").style.display="none"
        },3000)
   
});